"""Behavioral regressions for routing, state ownership and completion evidence."""
from pathlib import Path
import hashlib
import tempfile
import unittest
from test_visual_contracts import MODULE

class KnowledgeRegressionTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name).resolve()
        self.config = {"inactive_text_globs": []}

    def write(self, name, text):
        p = self.root / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        return p

    def check(self, *methods):
        v = MODULE.Validator(self.root, self.config, True)
        for name in methods:
            getattr(v, name)()
        return [x.code for x in v.findings]

    def contract(self, kind="Component", status="Pass", proof="Pass — observed; [record](#evidence)", level="##", implementation="Implemented"):
        headers = getattr(MODULE, kind.upper()+"_CONTRACT_HEADERS")
        concerns = getattr(MODULE, kind.upper()+"_CONTRACT_CONCERNS")
        title = "Component Requirement Contract" if kind == "Component" else "Visual Direction Contract"
        rows = ["| " + " | ".join([c, "Scoped decision", "Definition", "rules.md#ownership", proof, proof]) + " |" for c in concerns]
        text = "# Request\n- Contract schema: 1\n- Component contract: " + ("Required" if kind == "Component" else "N/A — visual-only work.") + "\n- Visual contract: " + ("Required" if kind == "Visual" else "N/A — ownership-only work.") + "\n\n" + level + " " + title + "\nContract status: " + status + "\nImplementation status: " + implementation + "\nVerification status: " + ("Not run" if status == "Ready" else status) + "\n| " + " | ".join(headers) + " |\n|---|---|---|---|---|---|\n" + "\n".join(rows) + "\n\n## Evidence\nRecorded 2026-10-03 targeted readback of fixture ownership, all scoped states observed.\n"
        self.write("content-library/fixture/checklist/rules.md", "# Rules\n## Ownership\n")
        return text

    def request(self, text):
        return self.write("content-library/fixture/checklist/request.md", text)

    def test_live_gate_requires_active_ordered_checks_before_receipt(self):
        source = (Path(__file__).resolve().parents[4] / "AGENTS.md").read_text(encoding="utf-8")
        self.write("AGENTS.md", source)
        self.assertEqual(self.check("check_framer_gate"), [])
        available, connected, routed, verified = [
            next(line for line in source.splitlines() if line.startswith(f"{i}. **{name}:"))
            for i, name in enumerate(("Available", "Connected", "Routed", "Verified"), 1)
        ]
        for original, replacement, code in [
            (available, "```md\n" + available + "\n```", "order"),
            (connected, "<!-- " + connected + " -->", "order"),
            (connected + "\n" + routed, routed + "\n" + connected, "order"),
            (verified, verified + "\n" + verified, "order"),
            (verified, "4. **Verified:** OAuth enabled.\n\n" + verified[3:], "check"),
            ("## Live Framer Canvas Gate", "## Old Gate", "owner"),
            ("Revalidate for each task", "Reuse the previous receipt", "enforcement"),
            ("https://mcp.framer.com/mcp", "https://example.org/mcp", "check"),
            ("Framer/Basic/workflows/Framer_MCP_Recovery.md", "unreachable.md", "check"),
            ("does not authorize UI edits", "permits UI edits", "enforcement"),
        ]:
            with self.subTest(case=code, change=replacement[:30]):
                self.write("AGENTS.md", source.replace(original, replacement, 1))
                self.assertIn("framer.gate." + code, self.check("check_framer_gate"))

    def test_basic_index_mixed_case_must_refer_to_the_same_file(self):
        self.write("Framer/Basic/README.md", "[Guide](../../framer/basic/Guide.md)\n")
        guide = self.write("Framer/Basic/Guide.md", "# Guide\n")
        alias = self.root / "framer/basic/Guide.md"
        if not alias.exists():
            self.write("framer/basic/Guide.md", "# Other guide\n")
        expected = [] if guide.samefile(alias) else ["index.basic_unlisted"]
        self.assertEqual(self.check("check_index_coverage"), expected)
        self.write("Framer/Basic/Unlisted.md", "# Another source\n")
        self.assertEqual(self.check("check_index_coverage").count("index.basic_unlisted"),
                         len(expected) + 1)

    def test_inline_missing_rule_is_rejected(self):
        self.write("AGENTS.md", "Follow `framer/missing.md#scope`.\n")
        self.assertIn("route.inline.missing_source", self.check("check_inline_routes"))

    def test_inline_existing_rule_and_anchor_are_accepted(self):
        self.write("AGENTS.md", "Follow `framer/rules.md#scope`.\n")
        self.write("framer/rules.md", "## Scope\n")
        self.assertEqual(self.check("check_inline_routes"), [])

    def test_examples_do_not_become_rules_or_anchors(self):
        self.write("AGENTS.md", "```markdown\nFollow `framer/missing.md#scope`.\n## Fake heading\n```\n")
        v = MODULE.Validator(self.root, self.config, True)
        v.check_inline_routes()
        self.assertEqual(v.findings, [])
        self.assertNotIn("fake-heading", v.heading_anchors(self.root/"AGENTS.md"))

    def test_declared_required_contract_cannot_be_absent(self):
        self.request("# Request\n- Contract schema: 1\n- Component contract: Required\n- Visual contract: N/A — link repair.\n")
        self.assertIn("component_contract.required_missing", self.check("check_contract_applicability"))

    def test_reasoned_mechanical_nonapplicability_is_valid(self):
        self.request("# Request\n- Contract schema: 1\n- Component contract: N/A — existing label repair.\n- Visual contract: N/A — no visual change.\n")
        self.assertEqual(self.check("check_contract_applicability"), [])

    def test_fenced_contract_does_not_satisfy_required_declaration(self):
        self.request("- Contract schema: 1\n- Component contract: Required\n- Visual contract: N/A — no visual change.\n```markdown\n## Component Requirement Contract\n```\n")
        self.assertIn("component_contract.required_missing", self.check("check_contract_applicability"))

    def test_typo_in_required_flag_is_rejected(self):
        self.request("- Contract schema: 1\n- Component contract: Required-ish\n- Visual contract: N/A — no visual change.\n")
        self.assertIn("component_contract.applicability", self.check("check_contract_applicability"))

    def test_undated_legacy_exception_is_rejected(self):
        self.request("- Contract schema: 1\n- Component contract: Legacy — old build\n- Visual contract: N/A — no visual change.\n")
        self.assertIn("component_contract.applicability", self.check("check_contract_applicability"))

    def test_numbered_component_false_pass_is_rejected(self):
        self.request(self.contract(proof="Pass — not run; [record](#evidence)", level="### 3."))
        self.assertIn("component_contract.unproven_pass", self.check("check_component_contracts"))

    def test_numbered_visual_contract_is_validated(self):
        self.request(self.contract(kind="Visual", proof="Pass — planned review; [record](#evidence)", level="### 4."))
        self.assertIn("visual_contract.unproven_pass", self.check("check_visual_contracts"))

    def test_linked_completed_component_is_valid(self):
        self.request(self.contract())
        self.assertEqual(self.check("check_contract_applicability", "check_component_contracts"), [])

    def test_linked_completed_visual_is_valid(self):
        self.request(self.contract(kind="Visual"))
        self.assertEqual(self.check("check_contract_applicability", "check_visual_contracts"), [])

    def test_named_blocker_is_valid_and_never_a_pass(self):
        self.request(self.contract(status="Blocked", proof="Blocked — runtime unavailable."))
        self.assertEqual(self.check("check_component_contracts"), [])

    def test_success_word_without_evidence_record_is_rejected(self):
        self.request(self.contract(proof="Pass — looks good."))
        self.assertIn("component_contract.evidence_missing", self.check("check_component_contracts"))

    def test_missing_evidence_anchor_is_rejected(self):
        self.request(self.contract(proof="Pass — observed; [record](#missing)"))
        self.assertIn("component_contract.evidence.missing_anchor", self.check("check_component_contracts"))

    def test_pass_cannot_include_blocked_row(self):
        self.request(self.contract(proof="Blocked — runtime unavailable."))
        self.assertIn("component_contract.unproven_pass", self.check("check_component_contracts"))

    def test_implemented_contract_cannot_stay_ready(self):
        self.request(self.contract(status="Ready", proof="Planned readback."))
        self.assertIn("component_contract.stale_ready", self.check("check_component_contracts"))

    def test_not_started_ready_contract_is_valid(self):
        self.request(self.contract(status="Ready", proof="Planned readback.", implementation="Not started"))
        self.assertEqual(self.check("check_component_contracts"), [])

    def test_nonexistent_governing_heading_is_rejected(self):
        self.request(self.contract().replace("rules.md#ownership", "rules.md#fake"))
        self.assertIn("component_contract.missing_anchor", self.check("check_component_contracts"))

    def test_not_started_implementation_cannot_claim_pass(self):
        self.request(self.contract(implementation="Not started"))
        self.assertIn("component_contract.incomplete_pass", self.check("check_component_contracts"))

    def test_partial_implementation_cannot_claim_complete_pass(self):
        self.request(self.contract(implementation="Partial"))
        self.assertIn("component_contract.incomplete_pass", self.check("check_component_contracts"))

    def test_ready_status_cannot_claim_verified_result(self):
        self.request(self.contract(status="Ready", implementation="Not started").replace("Verification status: Not run", "Verification status: Pass"))
        self.assertIn("component_contract.preparation_verification", self.check("check_component_contracts"))

    def state(self, revision="2026-10-03", active="one.md", reference="STATUS.md", inline=False):
        self.write("content-library/fixture/one.md", "# One\n")
        self.write("content-library/fixture/two.md", "# Two\n")
        status = "- State revision: 2026-10-03\n- Active request: [Part](one.md)\n"
        recovery = "- State revision: " + revision + "\n- Active request: [Part]("+active+")\n- State reference: [State]("+reference+")\n"
        if inline:
            self.write("content-library/fixture/PROJECT.md", "- State schema: 1\n- Current status owner: [Status](#status)\n- Recovery owner: [Recovery](#recovery)\n## Status\n"+status+"## Recovery\n"+recovery)
        else:
            self.write("content-library/fixture/PROJECT.md", "- State schema: 1\n- Current status owner: [Status](STATUS.md)\n- Recovery owner: [Recovery](RECOVERY.md)\n")
            self.write("content-library/fixture/STATUS.md", status)
            self.write("content-library/fixture/RECOVERY.md", recovery)

    def test_consistent_split_state_is_valid(self):
        self.state()
        self.assertEqual(self.check("check_current_state"), [])

    def test_consistent_inline_state_is_valid(self):
        self.state(reference="#status", inline=True)
        self.assertEqual(self.check("check_current_state"), [])

    def test_older_recovery_revision_is_rejected(self):
        self.state(revision="2026-09-03")
        self.assertIn("state.stale_recovery", self.check("check_current_state"))

    def test_competing_active_requests_are_rejected(self):
        self.state(active="two.md")
        self.assertIn("state.active_request_conflict", self.check("check_current_state"))

    def test_recovery_cannot_point_to_a_second_truth(self):
        self.state(reference="one.md")
        self.assertIn("state.reference_conflict", self.check("check_current_state"))

    def test_new_broad_checklist_exclusion_is_rejected(self):
        self.request("# Active request\n")
        self.config["inactive_text_globs"] = ["content-library/*/checklist/**"]
        self.assertIn("policy.broad_exclusion", self.check("check_policy"))

    def test_local_only_project_files_are_not_repository_validation_input(self):
        project = self.write("content-library/fixture/PROJECT.md", "# Local project\n")
        guide = self.write("content-library/README.md", "# Tracked guide\n")
        self.config["local_only_path_globs"] = ["content-library/*/**"]
        v = MODULE.Validator(self.root, self.config, True)
        self.assertNotIn(project, v.markdown_files())
        self.assertIn(guide, v.markdown_files())
        self.assertEqual([x.code for x in v.findings], [])

    def test_local_only_scope_cannot_hide_tracked_content_entrypoints(self):
        self.config["local_only_path_globs"] = ["content-library/**"]
        self.assertIn("policy.local_only_scope", self.check("check_policy"))

    def test_missing_local_only_link_is_preserved_without_becoming_a_broken_repository_link(self):
        self.write("README.md", "[Local evidence](content-library/private/PROJECT.md)\n")
        self.config["local_only_path_globs"] = ["content-library/*/**"]
        v = MODULE.Validator(self.root, self.config, True)
        v.check_markdown_links()
        self.assertEqual(v.findings, [])

    def test_hash_protected_exact_archive_skip_is_valid(self):
        p = self.write("history/snapshot.md", "# Exact old record\n")
        self.config.update(skip_markdown_link_globs=["history/snapshot.md"], immutable_archives={"history/snapshot.md": hashlib.sha256(p.read_bytes()).hexdigest()})
        self.assertEqual(self.check("check_policy", "check_archives"), [])

    def test_changed_archive_cannot_hide_behind_skip(self):
        p = self.write("history/snapshot.md", "# Old\n")
        self.config.update(skip_markdown_link_globs=["history/snapshot.md"], immutable_archives={"history/snapshot.md": hashlib.sha256(p.read_bytes()).hexdigest()})
        p.write_text("# Changed\n")
        self.assertIn("archive.hash_mismatch", self.check("check_archives"))

    def test_route_traversal_does_not_read_binary_assets(self):
        self.write("AGENTS.md", "[router](framer/README.md)\n")
        self.write("framer/README.md", "[asset](sample.png)\n")
        (self.root/"framer/sample.png").write_bytes(b"\xff\xfe\x00")
        v = MODULE.Validator(self.root, self.config, True)
        self.assertEqual(v.reachable_markdown("AGENTS.md"), {"AGENTS.md", "framer/README.md"})
        self.assertEqual(v.findings, [])

    def test_current_rules_cannot_survive_only_in_an_archive_or_private_project(self):
        self.write("AGENTS.md", "[old](history/record.md) [local](Content_Library/Site/PROJECT.md)\n"
                   "```\n[example](Guide.md)\n```\n")
        self.write("history/record.md", "[guide](../Guide.md)\nProtected value")
        self.write("Content_Library/Site/PROJECT.md", "[guide](../../Guide.md)\nProtected value")
        self.write("Guide.md", "# Current")
        self.config.update(inactive_text_globs=["History/**"], local_only_path_globs=["Content_Library/*/**"],
                           required_terms=["Protected value"])
        v = MODULE.Validator(self.root, self.config, True)
        self.assertEqual(v.reachable_markdown("AGENTS.md"), {"AGENTS.md"})
        v.check_required_terms()
        self.assertEqual([f.code for f in v.findings], ["preservation.term_missing"])

    def test_pointer_must_stay_in_scope_and_have_a_real_value(self):
        source = self.write("AGENTS.md", "# Active")
        self.write("Content_Library/Site/PROJECT.md", "# Private")
        self.config.update(local_only_path_globs=["Content_Library/*/**"])
        v = MODULE.Validator(self.root, self.config, True)
        for target in ("../outside.md", "Content_Library/Site/PROJECT.md", str(source), "https://example.org/"):
            self.assertIsNone(v.pointer(source, "[owner](" + target + ")"))
        self.assertIsNone(v.field("- Active request: \n- State revision: ok", "Active request"))

class SectionRouteTests(unittest.TestCase):
    def setUp(self):
        sandbox = tempfile.TemporaryDirectory()
        self.addCleanup(sandbox.cleanup)
        self.root = Path(sandbox.name).resolve()
        self.guide = self.root / "Content_Library/README.md"
        self.guide.parent.mkdir()
        (self.root / "AGENTS.md").write_text("## Live gate\n\n## Planning\n")
        self.owner = "Content_Library/README.md#review-or-sync"
        self.link = "[Permission](../AGENTS.md#live-gate)"

    def routes(self, text):
        self.guide.write_text(text)
        config = {"required_routes": {self.owner: ["AGENTS.md#live-gate"]}}
        validator = MODULE.Validator(self.root, config, True)
        validator.check_required_routes()
        return [(f.code, f.path) for f in validator.findings]

    def test_subsection_can_link_the_live_gate(self):
        text = "## Review or sync\n### Live comparison\n[`Permission`](../AGENTS.md#live-gate)\n"
        self.assertEqual(self.routes(text), [])

    def test_missing_or_commented_owner_is_distinct_from_missing_handoff(self):
        text = "<!--\n## Review or sync\n-->\n## Other\n" + self.link
        self.assertEqual(self.routes(text), [("route.section_missing", self.owner)])

    def test_other_sections_and_wrong_authority_cannot_cover_the_live_gate(self):
        text = ("## Other\n" + self.link + "\n## Review or sync\n"
                "[Permission](../AGENTS.md#planning)\n## Further reading\n" + self.link)
        self.assertEqual(self.routes(text), [("route.required_missing", self.owner)])

    def test_examples_are_not_active_handoffs(self):
        for example in ("`{}`", "``use `example` {}``", "<!--\n{}\n-->", "```md\n{}\n```", "~~~\n{}\n~~~", "!{}", r"\{}"):
            with self.subTest(example=example):
                text = "## Review or sync\n" + example.format(self.link)
                self.assertEqual(self.routes(text), [("route.required_missing", self.owner)])

    def test_same_document_target_is_relative_to_the_source_file(self):
        self.guide.write_text("## Review or sync\n[Compare](#evidence)\n## Evidence\n")
        config = {"required_routes": {self.owner: ["Content_Library/README.md#evidence"]}}
        validator = MODULE.Validator(self.root, config, True)
        validator.check_required_routes()
        self.assertEqual(validator.findings, [])


class PackagingRouteTests(unittest.TestCase):
    def setUp(self):
        sandbox = tempfile.TemporaryDirectory()
        self.addCleanup(sandbox.cleanup)
        self.root = Path(sandbox.name).resolve()

    def test_package_cannot_lose_the_description_handoff(self):
        workflow = "Framer/Basic/workflows/Template_Packaging.md"
        skill = ".agents/skills/project-description/SKILL.md"
        for path in (workflow, skill):
            target = self.root / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.touch()
        config = {"required_routes": {workflow: [skill]}}
        for link, expected in (("", ["route.required_missing"]),
                               ("[copy](../../../.agents/skills/project-description/SKILL.md)", [])):
            (self.root / workflow).write_text(link)
            validator = MODULE.Validator(self.root, config, True)
            validator.check_required_routes()
            self.assertEqual([f.code for f in validator.findings], expected)

    def test_current_library_keeps_entrypoints_and_isolates_local_projects(self):
        guide = self.root / "Content_Library/README.md"
        project = guide.parent / "Example/PROJECT.md"
        project.parent.mkdir(parents=True)
        guide.touch()
        project.touch()
        config = {"local_only_path_globs": ["Content_Library/*/**"]}
        validator = MODULE.Validator(self.root, config, True)
        self.assertEqual(validator.markdown_files(), [guide])
        validator.check_policy()
        self.assertEqual(validator.findings, [])
        config["local_only_path_globs"] = ["Content_Library/**"]
        validator.check_policy()
        self.assertIn("policy.local_only_scope", [f.code for f in validator.findings])

    def test_outside_link_reports_error_instead_of_crashing(self):
        (self.root / "README.md").write_text("[missing](../outside.md)")
        validator = MODULE.Validator(self.root, {}, True)
        validator.check_markdown_links()
        self.assertEqual([f.code for f in validator.findings], ["markdown.outside_root"])
