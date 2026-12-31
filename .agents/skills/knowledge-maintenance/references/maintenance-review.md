# Maintenance conflict review

Read this only for an audit, router/Skill revision, migration, or current-state repair. Ordinary content entry needs only the main Skill.

## Review the affected routes

Record the task mode and source evidence. Search existing owners before creating files. For each realistic request trace entry → dispatcher → project owner → selected method → conditional references → authorization → evidence → current-state update.

| Concern | Check | Failure response |
|---|---|---|
| Authority | Separate observed implementation, intended direction, facts and permission | Retain the approved direction; record differences |
| Trigger | The same task has one primary dispatch outcome | Fix the nearest canonical dispatcher, then its callers |
| Authorization | Existing permission and audit-only boundaries agree | Do not add approvals or repair targets beyond authorized mode |
| Ownership | One detailed owner; summaries link to it | Move unique detail first; update callers before retiring duplicates |
| Continuation | Status / Recovery share revision and active request | Reconcile dated records; mark live uncertainty Needs refresh |
| Evidence | Ready is preparation; Pass names recorded proof | Mark missing proof Blocked, never synthesize verification |
| Discovery | Concrete source routes resolve; archive classifications survive direct reads | Repair links or register external/Legacy boundaries |
| Preservation | Exact unique parameters and old evidence survive migration | Compare source and destination manually plus hashes |

Use [Content Library state contract](../../../../Content_Library/README.md#current-state-contract) and [construction contract lifecycle](../../../../Framer/Basic/workflows/change-control.md#contract-lifecycle) for their schemas. Rule bodies remain in their canonical owner; callers link instead of copying them.

## Whole repository review

1. Record the branch, base revision, pending changes and scope. Use strict shared validation and then `--strict --full-audit`. Keep private JSON in a protected local workspace. If sources are absent, report the gap. Keep unresolved findings separate from zero coverage. Separate shared results, portability, local scope and manual findings.
2. Inventory all shared entry points and conditional references, Skills and metadata, technical examples, configuration, tests, immutable history, ignored project directories and legacy copies. Identify local-only listings and project-specific checkers separately. Record skipped categories and distinguish structural checks from manual sampling. Assets may be counted without claiming a visual review.
3. Trace real requests through AGENTS and the nearest owner. For an essential handoff, register the source section as `path.md#heading` in `required_routes` and its destination relative to the repository root. Test that moving it to an unrelated section fails. Compare the human-led cases of planning, slot copy, supplied-layout critique, a batch edit with exceptions, a record sync and packaging with a delegated end-to-end build. Separate preparation, live inspection, authorized draft edits and publication. Identify missing handoffs and duplicate instructions. The review never creates permission for live work.
4. Prioritize unauthorized writes, unsupported claims, stale recovery and data loss. Then identify broken routes and repeated owner corrections. Classify each result as required, conditional or creative judgment. Assign one owner and a concrete test for each proposed repair. Keep proven examples and counterexamples. A `Workflow candidate` from one observation requires a repeated pattern or reviewed high-impact failure before promotion.
5. For private state compare the declared Status and Recovery sections, owner revision, active request, source table and task evidence. Distinguish a valid historical link from a current instruction. Count distinct broken targets separately from repeated references or derivative contract failures. Never infer the preferred copy source from modification time.

## Local boundaries and evidence

The project selector checks current Markdown beneath the chosen project directory. Discovery handles category folders and `Work_Document`. Use a repository-relative path if names collide. Only the selected project may own its state. A missing project, duplicate current owner or two identical broken pointers still fail. Hidden entries, symlinks, backups, archives, history, `Website_Materials` and the shared description directory stay outside active discovery. Review these separately when relevant. An explicitly linked project description can supply a heading.

Verify observation links from the actual status owner to the matching dated entry or nested follow-up. Check only the evidence beneath that heading before the next heading. Existing dated headings may use compact or double-dash anchors. A renamed project can retain a historical log through a unique `Observation log` field, an existing History row with a `Workflow observations` link, or a Task reference starting with the project name followed by `·`. Compare the full name after normalizing case and punctuation. Any declared log must agree with the receipt. A receipt alone cannot prove a renamed project's identity. Preserve old records, distinguish a missing Task reference from a Request and record gaps without inventing facts.

## English migration

Inventory first. Counts of Han characters identify review candidates, including quoted material. The prose estimate omits fences, inline code and link destinations. Check source text, policy literals, headings, anchors, incoming links, filenames and test fixtures together. Translate only authorized prose. Preserve obligation strength, technical values, identifiers, dated evidence, originals and legal or approved copy. Use separate reading copies for immutable records if requested. Verify backup coverage for private migrations, compare both versions manually and rerun the relevant scopes. Report untranslated sources and remaining work separately.

## Record a revision

1. Inspect the current release and pending work. Follow the [version rule](../SKILL.md#version-every-shared-revision). Resume a `pending` note only for the same unfinished revision. If another task owns that note, keep its edits intact and resolve the overlap before recording a separate release. Describe other existing changes included in the snapshot separately. Advance from the latest completed working-tree release, even if Git HEAD is older.
2. Update the README version section in place, including the matching repository token, current and previous versions, source, dates, change summary and release link. Create `History/repository/YYYY-MM-DD_Knowledge_Base_VX.Y.Z.md` using the current release note as the format. Set `Revision digest` to the inline code value `pending`. Keep all earlier release notes.
3. Finish the review, forward test and regression suite. Run `python3 -B .agents/skills/knowledge-maintenance/scripts/validate_repository.py --revision-digest`. Paste the single digest into the new note in place of `pending`. Run strict validation and the relevant audit scopes again. The digest command only prepares a new note. It cannot complete validation.
4. If Git HEAD already includes the same unfinished `pending` note, keep its version, previous release, date and path unchanged while finishing it. A completed note always requires a new version for further changes.
5. The digest covers paths and content of tracked and new shared files, including the README and release note with its digest field normalized. Git-ignored private data, Python bytecode and project observation logs are outside the release. Confirm the diff contains only intended shared changes before any authorized commit. Versioning creates no commit, tag, remote release or publication.

## Forward-test and close

Give a fresh evaluator the revised Skill, a realistic request, and the minimum raw artifacts. Do not give suspected failures or expected route labels. For a substantial routing repair use an independent subagent with no inherited audit conclusions, no Canvas connection, no repository writes, and a temporary output directory. Review its actual route, authorization decision, evidence requirements and outcome. Repair demonstrated issues; rerun only affected tests.

A regression test must prove a behavior: missing source rejection, false Pass rejection, absent required contract, stale state pointer, forbidden exclusion, archive corruption or a valid migration. Matching a particular sentence is not sufficient.

Report: mode and scope, source → destination map, preserved unique evidence, corrected routes, automated results, independent-test result and any unresolved semantic or live-state uncertainty. An automated PASS never waives the manual review above.
