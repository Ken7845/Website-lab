"""Behavioral tests for explicit, read-only local project validation."""

import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from test_visual_contracts import MODULE, VALIDATOR_PATH


SPEC = importlib.util.spec_from_file_location("project_checks", VALIDATOR_PATH.with_name("Project_Checks.py"))
PROJECTS = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PROJECTS)


INLINE = """# Fixture
- State schema: 1
- Current status owner: [Current](#status)
- Recovery owner: [Resume](#recovery)

## Status
- State revision: 2026-10-03
- Active request: None — awaiting scope.

## Recovery
- State revision: 2026-10-03
- Active request: None — awaiting scope.
- State reference: [Current](#status)
"""


class ProjectChecks(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name).resolve() / "repo"
        self.root.mkdir()
        self.config = {"local_only_path_globs": ["Content_Library/*/**", "content-library/*/**"]}

    def write(self, name, text=INLINE):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def check(self, selector="all"):
        self.validator = MODULE.Validator(self.root, self.config, True)
        counts = PROJECTS.check_projects(self.validator, selector)
        self.codes = [f.code for f in self.validator.findings]
        return counts

    def test_nested_manifest_selectors_and_separate_shared_scope(self):
        path = "Content_Library/Templates/Site/Work_Document/PROJECT.md"
        self.write(path)
        self.write("Content_Library/Other/PROJECT.md", "# No state")
        for name in ("Site", "Templates/Site", "Content_Library/Templates/Site",
                     "Templates/Site/Work_Document", path):
            with self.subTest(selector=name):
                counts = self.check(name)
                self.assertEqual(self.codes, [])
                self.assertEqual(counts["projects_checked"], 1)
                self.assertEqual(counts["projects_skipped"], 1)
                self.assertEqual(counts["local_documents"], 1)
                self.assertEqual(self.validator.markdown_files(), [])
        self.assertEqual(self.check()["projects_checked"], 2)
        self.assertIn("state.schema_missing", self.codes)
        self.assertEqual({item["scope"] for item in self.validator.result()["findings"]}, {"local"})

    def test_split_owners_are_relative_to_the_manifest_and_each_owner(self):
        folder = "content-library/Studio/Work_Document/"
        self.write(folder + "PROJECT.md", """State schema: 1
Current status owner: [Status](../state/STATUS.md)
Recovery owner: [Resume](RECOVERY.md)
""")
        self.write(folder + "RECOVERY.md", """State revision: 2026-10-03
Active request: [Request](../checklist/task.md)
State reference: [Current](../state/STATUS.md)
""")
        self.write("content-library/Studio/state/STATUS.md", """State revision: 2026-10-03
Active request: [Request](../checklist/task.md)
""")
        self.write("content-library/Studio/checklist/task.md", "# Request")
        counts = self.check("Studio")
        self.assertEqual(self.codes, [])
        self.assertEqual(counts["checklists_checked"], 1)
        self.assertEqual(counts["local_documents"], 4)

    def test_excludes_archives_backups_history_and_shared_descriptions(self):
        for name in ("Website_Materials/Copy", "Project_Information", "Backups/One", "Site_Backup",
                     "Site/Archives/Old", "Site/history/closed"):
            self.write(f"Content_Library/{name}/PROJECT.md", "[broken](missing)")
        self.write("Content_Library/Site/PROJECT.md")
        self.write("Content_Library/Site/HISTORY.md", "[old](broken)")
        counts = self.check()
        self.assertEqual(self.codes, [])
        self.assertEqual(counts["projects_checked"], 1)
        self.assertEqual(counts["local_documents"], 1)
        self.assertGreaterEqual(counts["paths_skipped"], 7)

    def test_unknown_ambiguous_or_missing_owners_never_silently_pass(self):
        self.assertEqual(self.check()["projects_checked"], 0)
        self.assertIn("project.not_found", self.codes)
        self.write("Content_Library/Templates/Same/PROJECT.md")
        self.write("Content_Library/Redesign/Same/PROJECT.md")
        self.assertEqual(self.check("Same")["projects_unresolved"], 2)
        self.assertIn("project.ambiguous", self.codes)
        self.write("Content_Library/Redesign/Same/Work_Document/PROJECT.md")
        self.write("Content_Library/Templates/Missing/STATUS.md", "# No manifest")
        counts = self.check()
        self.assertEqual(counts["projects_checked"], 1)
        self.assertEqual(counts["projects_unresolved"], 2)
        self.assertIn("project.ambiguous", self.codes)
        self.assertIn("project.manifest_missing", self.codes)

    def test_current_sections_do_not_accept_duplicate_state_fields(self):
        name = "Content_Library/Site/PROJECT.md"
        repeated = "### Prior context\n- State revision: 2025-10-03\n- Active request: None — context.\n"
        self.write(name, INLINE + "```md\n" + repeated + "```\n")
        self.check()
        self.assertEqual(self.codes, [])
        self.write(name, INLINE + repeated)
        self.check()
        self.assertEqual(self.codes.count("state.duplicate_field"), 2)
        self.write(name, INLINE.replace("#recovery", "#status"))
        self.check()
        self.assertIn("state.ambiguous_owner", self.codes)

    def test_identical_missing_active_request_links_are_invalid(self):
        self.write("Content_Library/Site/PROJECT.md",
                   INLINE.replace("None — awaiting scope.", "[Request](task.md#work)"))
        counts = self.check()
        self.assertIn("state.active_request_missing", self.codes)
        self.assertEqual(counts["links_unresolved"], 2)

    def test_two_active_links_in_one_field_are_ambiguous(self):
        self.write("Content_Library/Site/PROJECT.md",
                   INLINE.replace("None — awaiting scope.", "[One](one.md) or [Two](two.md)"))
        self.write("Content_Library/Site/one.md", "# One")
        self.write("Content_Library/Site/two.md", "# Two")
        self.check()
        self.assertIn("state.ambiguous_pointer", self.codes)

    def test_linked_description_belongs_to_the_project_folder(self):
        name = "Content_Library/Templates/Site/Work_Document/PROJECT.md"
        link = "[Description](../../../Project_Information/Site.md#overview)"
        self.write(name, INLINE + link)
        self.write("Content_Library/Project_Information/Site.md", "# Overview")
        self.assertEqual(self.check("Site")["local_documents"], 1)
        self.assertEqual(self.codes, [])
        self.write(name, INLINE + link.replace("#overview", "#missing"))
        self.check("Site")
        self.assertIn("markdown.broken_anchor", self.codes)

    def test_assets_encoded_paths_and_heading_links(self):
        self.write("Content_Library/Site/PROJECT.md", INLINE + """
![Image](<Photo (1).png>)
[Read](guide%20one.md#part)
![Lost](missing.png)
[Broken](guide%20one.md#gone)
[External](https://example.com)
```
[Example](missing.md)
```
""")
        self.write("Content_Library/Site/Photo (1).png", "")
        self.write("Content_Library/Site/guide one.md", "# Part")
        self.assertEqual(self.check()["links_unresolved"], 2)
        self.assertCountEqual(self.codes, ["markdown.broken_link", "markdown.broken_anchor"])

    def test_checklist_contract_rules_and_redacted_findings(self):
        self.write("Content_Library/Site/PROJECT.md")
        self.write("Content_Library/Site/checklist/task.md", """Contract schema: 1
Component contract: Required
Visual contract: Required
[Private](missing.md?secret=PRIVATE_VALUE)
""")
        self.assertEqual(self.check()["checklists_checked"], 1)
        self.assertIn("component_contract.required_missing", self.codes)
        self.assertIn("visual_contract.required_missing", self.codes)
        self.assertNotIn("PRIVATE_VALUE", str(self.validator.findings))
        self.assertNotIn(str(self.root), str(self.validator.findings))

    def test_project_links_and_selectors_never_follow_symlinks_or_escape(self):
        outside = self.write("../private/PROJECT.md", "# Sensitive")
        peer = self.write("Content_Library/Other/PROJECT.md")
        project = self.write("Content_Library/Site/PROJECT.md", INLINE + """
[External](../../../private/PROJECT.md#sensitive)
[Symlink](link/PROJECT.md#sensitive)
[Escaped](link/../PROJECT.md)
[Private](../Other/PROJECT.md#status)
""")
        (project.parent / "link").symlink_to(outside.parent, target_is_directory=True)
        (project.parent.parent / "Fake").symlink_to(outside.parent, target_is_directory=True)
        real_read = Path.read_text

        def guarded_read(path, *args, **kwargs):
            self.assertNotIn(path.resolve(), (outside, peer))
            return real_read(path, *args, **kwargs)

        with patch.object(Path, "read_text", guarded_read):
            for selector in ("Fake", "../private", str(outside), "Content_Library/Site/../Other"):
                self.assertEqual(self.check(selector)["projects_checked"], 0)
                self.assertIn("project.not_found", self.codes)
            self.assertEqual(self.check("Site")["links_unresolved"], 4)
            self.assertEqual(self.codes.count("project.unsafe_link"), 3)

    def test_language_counts_keep_prose_separate_from_examples_and_urls(self):
        self.write("Content_Library/Site/PROJECT.md", INLINE + "\n[Link](https://example.com/路径)\n`示例`\n")
        self.write("Content_Library/Site/NOTE.md", "# 记录\n")
        counts = self.check()
        self.assertEqual(counts["local_documents_with_han"], 2)
        self.assertEqual(counts["local_documents_with_han_prose"], 1)
