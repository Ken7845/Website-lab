"""Exercise Git spellings independently of the host filesystem's case handling."""

import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

from test_visual_contracts import MODULE, VALIDATOR_PATH


SPEC = importlib.util.spec_from_file_location("Portability", VALIDATOR_PATH.with_name("Portability.py"))
PORTABILITY = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PORTABILITY)


class PortabilityTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.config = {"local_only_path_globs": ["Content_Library/*/**"]}
        self.git("init", "-q")

    def git(self, *args):
        subprocess.run(["git", *args], cwd=self.root, check=True, capture_output=True)

    def write(self, name, text="", tracked=False):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        if tracked:
            self.git("add", "--", name)

    def audit(self):
        validator = MODULE.Validator(self.root, self.config, True)
        counts = PORTABILITY.check_portability(validator)
        return counts, validator.findings

    def test_index_parent_controls_relative_paths_and_current_text(self):
        self.write("area/Guide.md", tracked=True)
        self.write("Area/Part/Notes.md")
        # Spell the second parent explicitly in the index on either kind of volume.
        self.git("-c", "core.ignorecase=false", "add", "--", "Area/Part/Notes.md")
        self.write("Area/Part/Notes.md", "# Notes\n[guide](../Guide.md#scope)\n")
        counts, findings = self.audit()
        self.assertEqual(counts["case_conflicts"], 1)
        self.assertEqual(counts["links_mismatches"], 1)
        issue, = [f for f in findings if f.code == "portability.links"]
        self.assertEqual(issue.path, "Area/Part/Notes.md:2")
        self.assertIn("area/Guide.md", issue.message)

    def test_untracked_sources_and_destinations_and_repeated_occurrences(self):
        self.write("Art/Two Words.png")
        self.write("README.md", "![a](art/Two%20Words.png?size=2) [b](<Art/two Words.png>)\n"
                   "[image]: <ART/Two Words.png> \"title\"\n[ok](Art/Two%20Words.png)\n")
        counts, findings = self.audit()
        self.assertEqual(counts["untracked_files"], 2)
        self.assertEqual(counts["links_checked"], 4)
        self.assertEqual([f.path for f in findings], ["README.md:1", "README.md:1", "README.md:2"])
        self.write("README.md", "[ok](Art/Two%20Words.png)\n")
        self.assertEqual(self.audit()[1], [])

    def test_examples_external_private_and_ignored_files_do_not_leak(self):
        self.write("Guide.md", tracked=True)
        self.write(".gitignore", "Local/\n")
        self.write("Local/Other.md", "[hidden](../guide.md)")
        self.write("Content_Library/Owner/Private.md", "[hidden](../../guide.md)", tracked=True)
        self.write("README.md",
                   "~~~\n[example](guide.md)\n~~~\n<!--\n[hidden](guide.md)\n-->\n"
                   "`[example](guide.md)` [web](https://example.org/guide.md) [anchor](#guide)\n"
                   "[local](Local/other.md) [workspace](Content_Library/Owner/private.md)\n")
        counts, findings = self.audit()
        self.assertEqual(counts["markdown_files"], 2)
        self.assertEqual(counts["links_checked"], 0)
        self.assertEqual(findings, [])

    def test_policy_locations_include_owners_and_targets_without_retired_sources(self):
        self.write("Guide.md")
        self.config.update({
            "stale_active_terms": ["guide.md"],
            "required_path_terms": {"guide.md": ["Heading"]},
            "immutable_archives": {"guide.md": "hash"},
            "required_routes": {"guide.md": ["guide.md#title"]},
            "semantic_markdown_migrations": {"guide.md": {"destination": "guide.md"}},
        })
        text = json.dumps(self.config, indent=2)
        self.write(".knowledge-validation.json", text)
        counts, findings = self.audit()
        self.assertEqual(counts["policy_mismatches"], 5)
        self.assertEqual([f.path for f in findings],
                         [f".knowledge-validation.json:{line}" for line in (9, 14, 17, 18, 23)])

    def test_inline_and_validator_paths_are_active_and_concrete(self):
        self.config["inactive_text_globs"] = ["History/**"]
        self.write("Area/Rules.md")
        self.write("history/Archive.md", "Read `area/Rules.md`")
        self.write("history/workflow-observations/README.md", "Read `area/Rules.md`")
        self.write("Docs/Home.md", "[`area/Rules.md`](../Area/Rules.md)\nRead `area/Rules.md#scope`")
        self.write(".agents/skills/knowledge-maintenance/scripts/lookup.py",
                   "# area/Rules.md\nfile = self.root / 'area' / 'Rules.md'\nroute = 'Area/rules.md'\n"
                   "active = item.casefold() == 'area/rules.md'\n")
        counts, findings = self.audit()
        self.assertEqual(counts["inline_mismatches"], 2)
        self.assertEqual(counts["code_mismatches"], 2)
        self.assertIn("Docs/Home.md:2", [f.path for f in findings])
        self.assertIn("history/workflow-observations/README.md:1", [f.path for f in findings])

    def test_git_failure_cannot_be_a_portability_pass(self):
        (self.root / ".git").rename(self.root / "disconnected")
        _, findings = self.audit()
        self.assertEqual([f.code for f in findings], ["portability.git"])
