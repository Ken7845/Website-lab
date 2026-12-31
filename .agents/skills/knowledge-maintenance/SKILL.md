---
name: knowledge-maintenance
description: "Audit, repair, migrate and version Website_Lab knowledge. Use for AGENTS and README routes, Skills, validation policy, project records, evidence, translation, Framer references and retrospectives. Use explicit local checks for private projects. Ordinary website edits, visitor copy and design work stay with their own routes."
---

# Knowledge Maintenance

Keep the repository's read path small while preserving the full value of its knowledge.

## Start safely

1. Read [AGENTS.md](../../../AGENTS.md) and inspect `git status` before editing.
2. Name the exact knowledge being added or changed and its evidence source.
3. Do not connect to or modify a Framer Canvas for a repository-only knowledge task.
4. Protect pre-existing worktree changes. Never reset or overwrite them.
5. Apply `MOVE BEFORE DELETE`: preserve exact content before removing an old owner.
6. Declare Audit only or Repair for each phase. An audit reports findings and leaves targets, baselines and versions unchanged. A requested repair proceeds within its stated scope. Complete and validate the repair before any requested follow-up audit.
7. Choose shared, one local project, all local projects or the full repository. For a named project, follow [local discovery](../../../Content_Library/README.md#local-project-discovery). Keep private sources and detailed diagnostics local. Verify a separate recoverable backup before moving, replacing, deleting or migrating private project data.

## Classify the owner

| Knowledge | Canonical owner |
|---|---|
| Current project identity, sitemap, visual system, components, constraints | The actual `PROJECT.md`, possibly under a category or `Work_Document/` |
| Current Build / QA truth | `STATUS.md` or the small project's current-status section |
| Page scope and active request contract | Project checklist index → one page owner / one active request |
| A lasting approved why-decision | `DECISIONS.md` |
| One latest continuation checkpoint | `RECOVERY.md` |
| Retired direction, closed Prompt, old Session, superseded implementation | `HISTORY.md` / `<project>/history/` |
| Cross-project, platform-general Framer standard, pattern, or workflow | [Basic index](../../../Framer/Basic/README.md) |
| Fully evidenced project-derived advanced component or interaction | [Advanced Design index](../../../Framer/Advanced_Design/README.md) |
| Dated construction evidence | [Project observation log](../../../History/workflow-observations/README.md#closeout) |
| Listings and portfolio profiles | [Description skill](../project-description/SKILL.md) and the local `Project_Information/` folder |
| Reusable task-selection and reasoning method | `.agents/skills/` |

Do not place one fact in two current owners. A link or short summary may point to the owner; it must not become a second detailed copy.

## Search before creating

1. Use `rg` to find the concept, component name, bug symptom, exact parameter, and likely synonyms.
2. Inspect the nearest Router and the existing canonical document.
3. Choose `Update`, `Extend`, `Move`, `Archive`, or `No-op` before `Create`.
4. Create a new document only when the existing owner has a genuinely different responsibility.

## Review conflicts and routes

For a router, migration, current-state repair, or repository audit, use [maintenance-review.md](references/maintenance-review.md). Trace [who leads the design](../../../Content_Library/README.md#who-leads-the-design), the exact deliverable, authority to read and write, evidence needed to finish and the next handoff. Preserve the automated build path when evaluating human-led work. Check the meaning of rules even when structural validation passes.

## Preserve evidence

- Write all newly added or substantively revised repository-authored prose in English, regardless of the source language. This is a forward-writing rule, not a bulk-translation task: convert only the smallest coherent unit being edited and preserve untouched legacy language. Keep authoritative quotations, approved site copy, legal text, code, identifiers, filenames, proper names and language-specific UI labels unchanged unless their translation is explicitly authorized.
- Keep exact values, ids, state names, breakpoints, dimensions, formulas, transition parameters, failure causes, repair order, tool/session caveats, and validation limits.
- Record provenance: project, date or version, implementation scope, and evidence type.
- Label claims as `Verified`, `Inference`, `Unverified`, `Legacy`, or `Retired` where ambiguity matters.
- Never turn one project's exact parameter into a universal default.
- Preserve uncertain but unique material in Reference or History instead of deleting it.

## Write Basic and Advanced knowledge

For Framer Basic, keep the rule platform-general and state its boundary, decision logic, failure mode, repair path, and verification method. Put the detail in the existing standards/patterns/workflows file and update only `Framer/Basic/README.md` when discovery changes.

For Advanced Design, include enough evidence for another Agent to reproduce or safely adapt the pattern:

- appropriate and inappropriate use;
- interaction or narrative goal;
- exact component tree and Property / Variant / Instance responsibilities;
- geometry, coordinate system, clipping, width/height ownership, and state routes;
- independent Desktop, Tablet, Phone, and project-specific breakpoint contracts;
- ordered implementation, replacement path, validation matrix, failure modes, and repair path;
- one exact verified Example.

If any part is missing, mark the document `Reference` or `Incomplete`. Register it in the [Advanced Design index](../../../Framer/Advanced_Design/README.md) as Canonical, Reference, or Legacy.

## Change a Skill or Router

- Keep Skill descriptions explicit about both triggers and non-triggers.
- Keep `SKILL.md` procedural and concise; detailed knowledge belongs in conditional references.
- Keep `agents/openai.yaml` synchronized and free of placeholders.
- Do not add a Skill merely for one component or one parameter.
- After a Router or Skill change, run the validator and forward-test a realistic request without giving the evaluator the intended answer. Use an independent subagent in an isolated temporary workspace for substantial routing repairs when delegation is available; restrict it to read-only repository sources and temporary artifacts. Record its actual choice, evidence and any resulting repair.

## Version every shared revision

Advance the [repository version](../../../README.md#knowledge-base-version) once per completed change to shared knowledge, policy, routing, assets, tooling or tests, even before commit. A correction takes a patch increment. A new compatible capability takes a minor increment. Reserve a major increment for an agreed breaking change. Keep a single version across the edits and tests for one deliverable.

Read-only audits, no-ops, private project changes and appending ordinary project observations leave the shared version unchanged. Update the project's own current revision when its state changes. The observation guide itself is shared policy.

Follow the [release procedure](references/maintenance-review.md#record-a-revision) and run strict validation. An unfinished release may resume under its existing identity, including a committed `pending` note. A stale version blocks completion of the shared revision. Never refresh a completed digest to clear the check.

## Validate before completion

Run this command from the repository root.

```bash
python3 -B .agents/skills/knowledge-maintenance/scripts/validate_repository.py --strict
```

The base command checks shared routes, metadata, archives, preservation, migrations, the revision and whitespace. Choose additional checks according to the request.

| Scope | Append to the command | What to report |
|---|---|---|
| Project maintenance | `--project NAME` or a repository-relative project folder or manifest path | Selected project, skipped or ambiguous owners, status, recovery, observation receipts, links and checklist evidence |
| All current projects | `--project all` | Counts for current projects, active documents, links and checklists. Missing local data remains unresolved |
| Shared path migration | `--portability` | Git spelling, mixed directory names, policy references, links and static validator lookups |
| English preparation | `--language-inventory` | Shared Markdown with Han characters, including a separate estimate for prose |
| Whole repository | `--full-audit` | All of the above, followed by the [manual review](references/maintenance-review.md#whole-repository-review) |

Report each scope independently. The normal display groups private findings. Use `--json` only for local analysis of individual locations. Keep raw private output outside shared files. An existing failure stays visible even when outside repair authority. Record the exact check that failed and the residual uncertainty. Run the relevant project-specific checker when available.

- In Audit only mode, report findings and stop before repairs or baseline changes. In Repair mode, fix every Error in scope and report unrelated failures.
- In strict mode, resolve every new Warning or document a narrow baseline exception in `.knowledge-validation.json` with a reason.
- Do not weaken a rule or add a broad exclusion merely to obtain a pass.
- Review large deletions manually even when a byte-identical destination exists.

After changing validator behavior, run `python3 -B -m unittest discover -s .agents/skills/knowledge-maintenance/tests -v` before closing.

For a migration, report the original owner, destination, preservation evidence, updated router, validation result and remaining uncertainty.
