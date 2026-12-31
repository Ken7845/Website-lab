"""Exercise revisions in a disposable Git tree, including two revisions before commit."""
from pathlib import Path
import subprocess
import tempfile
import unittest

from test_visual_contracts import MODULE


class Revisions(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name).resolve()
        self.git("init", "-q")
        self.config = {"local_only_path_globs": ["Content_Library/*/**"]}
        self.write(".gitignore", "/Content_Library/*\n")
        self.write("History/repository/2026-12-15_Knowledge_Base_V2.3.0.md", "# Prior\n")
        self.write("README.md", "- Current release: `V2.3.0`\n")
        self.commit()
        self.release("V2.4.0", "V2.3.0")

    def git(self, *args):
        subprocess.run(["git", *args], check=True, cwd=self.root, capture_output=True)

    def commit(self):
        self.git("add", ".")
        self.git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
                 "-c", "commit.gpgSign=false", "commit", "-qm", "Fixture")

    def write(self, rel, text):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def release(self, current, previous):
        rel = f"History/repository/2026-12-31_Knowledge_Base_{current}.md"
        self.readme = self.write("README.md", f"""## Knowledge Base Version
- Repository version: `Website_Lab_{current}`
- Current release: `{current}`
- Previous release: `{previous}`
- Released: 2026-12-31
- Updated: 2026-12-31
- Release notes: [Website_Lab {current}]({rel})
""")
        self.note = self.write(rel, f"""# Website_Lab {current}
- Version: `Website_Lab_{current}`
- Previous release: `{previous}`
- Release date: 2026-12-31
- Revision digest: `pending`
""")

    def check(self, prepare=False):
        v = MODULE.Validator(self.root, self.config, True)
        self.digest = MODULE.check_revision(v, prepare=prepare)
        return [f.code for f in v.findings]

    def finish(self):
        self.assertEqual(self.check(True), [])
        self.assertEqual(len(self.digest), 64)
        self.note.write_text(self.note.read_text().replace("pending", self.digest))
        self.assertEqual(self.check(), [])

    def test_another_revision_before_commit_needs_a_new_version(self):
        self.assertIn("revision.changed", self.check())
        self.finish()
        self.write("Guide.md", "# First edit")
        self.assertIn("revision.changed", self.check())
        self.assertIn("revision.reused", self.check(True))
        self.release("V2.4.1", "V2.4.0")
        self.finish()
        self.git("add", ".")
        self.assertEqual(self.check(), [])
        self.write("Guide.md", "# Another edit")
        self.assertIn("revision.changed", self.check())

    def test_prior_version_cannot_be_skipped_or_reused(self):
        self.finish()
        self.release("V2.4.1", "V2.3.0")
        self.assertIn("revision.metadata", self.check(True))
        self.release("V2.4.0", "V2.3.0")
        self.assertIn("revision.metadata", self.check(True))

    def test_committed_digest_cannot_be_replaced(self):
        self.finish()
        self.commit()
        self.assertEqual(self.check(), [])
        self.note.write_text(self.note.read_text().replace(self.digest, "pending"))
        self.assertIn("revision.reused", self.check(True))

    def test_cannot_skip_an_unfinished_release(self):
        self.release("V2.4.1", "V2.4.0")
        self.assertIn("revision.metadata", self.check(True))

    def test_ignored_release_note_cannot_be_signed(self):
        self.write(".gitignore", "/History/\n")
        self.assertIn("revision.note_excluded", self.check(True))

    def test_snapshot_protects_release_summary_and_shared_tools(self):
        tool = self.write(".agents/skills/example/scripts/Check.py", "pass\n")
        self.finish()
        self.git("add", ".")
        tool.unlink()
        self.assertIn("revision.changed", self.check())
        tool.write_text("pass\n")
        self.note.write_text(self.note.read_text() + "\nDifferent summary\n")
        self.assertIn("revision.changed", self.check())

    def test_private_edits_and_observation_logs_are_independent(self):
        self.finish()
        self.write("Content_Library/Mine/PROJECT.md", "# Local\n")
        self.write("history/workflow-observations/mine.md", "# Observation\n")
        self.write("scripts/__pycache__/fixture.pyc", "generated")
        self.assertEqual(self.check(), [])
        self.write("history/workflow-observations/README.md", "# New policy\n")
        self.assertIn("revision.changed", self.check())

    def test_readme_or_note_drift_fails_before_preparation(self):
        for path, before, after in (
            (self.readme, "Website_Lab_V2.4.0", "Website_Lab_V2.5.0"),
            (self.readme, "Updated: 2026-12-31", "Updated: 2026-12-32"),
            (self.readme, "History/repository/", "Wrong/"),
            (self.note, "Release date: 2026-12-31", "Release date: 2026-12-30"),
            (self.note, "Website_Lab_V2.4.0", "Website_Lab_V3.0.0"),
            (self.note, "pending", "bad-digest"),
        ):
            with self.subTest(key=before):
                original = path.read_text()
                path.write_text(original.replace(before, after))
                self.assertIn("revision.metadata", self.check(True))
                path.write_text(original)
