# Content Library

`Content_Library` holds each site's current facts, brand, approved content, assets, execution contracts and recovery information. Start from the project entry. Chat, Inspiration and past handoffs are supporting context.

## Git tracking boundary

Only this guide and `project-manifest-template.md` are tracked in the main Website_Lab Git repository. Every `Content_Library/<project>/` directory is a local-only working area containing project facts, current state, contracts, history, and assets; those directories are intentionally excluded from GitHub.

This boundary changes distribution, not routing. Local project work begins at the project’s existing `PROJECT.md`. Check within category folders and the project’s `Work_Document/` folder before treating a manifest as missing. A missing project directory in a fresh clone does not mean that the project never existed and must never be filled by inference: restore it from the separate local backup or ask the user for the authoritative project sources.

Git is not the backup for local-only project data. Before deleting, moving, replacing, or migrating a project directory, verify that a separate recoverable backup exists. A new computer or clean clone must restore project directories separately before project work begins.

## Who leads the design

Use the request and current decisions to identify the design owner for this part. Design ownership and permission to edit are separate. No new questionnaire, mode field or approval step is required.

| Request | Who leads | Where to finish |
|---|---|---|
| “Plan the site and write Services. I’ll design it.” | Human-led | [Site plan and visitor copy](#site-plan-and-visitor-copy). Stop at usable text and decisions for the designer. |
| “Critique this screen.” | Human-led | [Design critique](../.agents/skills/design-taste/SKILL.md#design-read) based on supplied evidence. No live inspection unless requested. |
| “I finished Desktop. Adapt Phone.” or “Apply my pattern.” | Human-led | [Bounded implementation](../Framer/README.md#bounded-implementation). Respect the design, exceptions and protected widths. |
| “Compare the draft with my notes.” or “Sync my records.” | Human-led | [Review or sync](#review-or-sync). A comparison ends with findings. A sync ends with the specified records. |
| “Package the template.” | Human-led unless otherwise delegated | [Template packaging](../Framer/README.md#template-packaging). Separate prepared material, authorized draft changes and owner work. |
| “Design and build this section or site.” | Automated build | [Framer dispatcher](../Framer/README.md) then [automated build](../Framer/Basic/workflows/build-checklist.md#automated-build) for the delegated scope. |

When the user requests one deliverable, complete that deliverable. If design authority is unclear, continue independent preparation, preserve existing work and clarify only a decision that would change the outcome. Existing explicit build authority carries forward. “Automate these edits” delegates repetition. It does not delegate a redesign.

**Switching owners.** Carry forward approved facts, the latest accepted work, protected choices, open decisions and the next authorized action. Reuse the same project sources and evidence. If the owner takes over the hero, stop automated changes there and continue other authorized parts. If they later delegate Phone, recheck the latest Desktop and dependency changes. A dated contract cannot overwrite intervening owner edits.

**Always required.** Honor scope, privacy, approved sources, accessibility and [permanent boundaries](../AGENTS.md#permanent-boundaries). Expose missing facts and limits of verification.

**Required when triggered.** Use the [live gate](../AGENTS.md#live-framer-canvas-gate) for every live read or write. Apply build contracts to construction, batch checks to repeated edits and preflight to claims of completion. A document or screenshot alone never establishes live state.

**Creative choices.** The design owner chooses composition, type, spacing, photography, pacing and motion within those boundaries. Treat references as examples. Explain any conflict with usability, access or approved content and preserve the owner's choices outside the authorized repair.

## Site plan and visitor copy

Use the linked approved sources, current audience, goal and voice. Reuse an existing project `PAGE_PLAN.md` (or create one in the project folder and link it from `PROJECT.md`) to store per-page structure, section order, destinations and ready-to-place visitor text content—keep full page plans and visitor copy out of `PROJECT.md`. Return the work directly as well when requested. Keep design notes out of visitor text.

1. Map each requested page to a visitor question, a purpose, the next action and its destination. Note dependencies such as CMS fields and missing proof. Identify any proposed change to approved navigation separately.
2. Write ready-to-place text by page and slot. Match the owner's order, length, line limits and repeat counts when supplied. Provide a shorter variant only when it solves a known constraint. Use meaningful headings, body copy, labels and empty or error states where applicable. Leave visual treatment to the assigned designer.
3. Separate approved wording, drafts, authorized demo material and missing facts. Keep evidence and unresolved targets in notes. Omit unsubstantiated metrics even if a counter exists. Preserve approved wording and avoid exposing editorial instructions on the site.
4. Check voice, fit, duplication, source accuracy, CTA continuity and slot coverage. Distinguish estimated fit from tested rendering. End with the usable deliverable and the specific open choices. A plan or copy request ends here without a build checklist, visual contract or Canvas write.

Example for a fictional repair service with an approved enquiry destination. This illustrates the handoff format only.

| Page and slot | Visitor text | Private note |
|---|---|---|
| Services · heading | What needs fixing? | Draft. Help visitors identify the issue. |
| Services · body | Tell us what happened and which room it’s in. | Draft. Omit response times until confirmed. |
| Services · action | Describe the problem | Draft label. In this example the approved target is /contact. |

Listings, portfolio profiles and template sales copy use the [description skill](../.agents/skills/project-description/SKILL.md). A requested change to an existing Framer text property follows the [dispatcher](../Framer/README.md).

## Review or sync

Compare supplied evidence offline when sufficient. Label the date, source, discrepancies and unknowns. Use the [dispatcher](../Framer/README.md) and [live gate](../AGENTS.md#live-framer-canvas-gate) for a requested live comparison. Read-only access stays read-only even if a defect is obvious.

For a records-only sync, reconcile the authorized facts with current owner edits. Keep the site unchanged. Update the declared [current owners](#current-state-contract) under [knowledge maintenance](../.agents/skills/knowledge-maintenance/SKILL.md) and verify the saved links, status, revision and recovery pointer. If observed design differs from intent, record the difference without silently approving or reversing it. A request to implement the difference is a separate write scope.

## Description files

Keep all project, template and standalone component descriptions directly in `Content_Library/Project_Information/`. This shared folder is local-only and has no project manifest of its own. Include it in Content Library backups.

- **Project or template** — Use `<Project_Folder>.md` with the exact project folder name, including case, underscores and hyphens. Use the project name alone, even when the project sits under a category such as `Templates/` or `Redesign/` or its manifest sits in `Work_Document/`.
- **Standalone component** — Use `<Component_Name>_Description.md` with underscores between words. Keep component copy separate from the project listing.
- **Revisions** — Update the matching file in place. Keep all channels for that item together. Preserve owner-entered fields and check for an existing file before creating one. Resolve any name collision before writing.

Keep briefs, facts, assets and build records in the project folder. Link to descriptions from the manifest using paths relative to the manifest’s own directory. Follow the [description skill](../.agents/skills/project-description/SKILL.md) for copy and formatting.

## One project entry

Every local project needs an entry at its actual location.

```text
Content_Library/<category>/<project-name>/PROJECT.md
```

Use [the manifest template](project-manifest-template.md) for new projects. `PROJECT.md` is the current manifest and source index. Record the confirmed **Project / Canvas URL** (as an explicit visible URL, plus the active branch) in §1 Project Identity as soon as a project exists so future sessions can verify and reconnect directly; mark it `Missing` only before a project is created. Link to detailed material instead of duplicating it.

## Suggested structure

```text
<project-name>/
├── PROJECT.md
├── PAGE_PLAN.md
├── STATUS.md
├── DECISIONS.md
├── RECOVERY.md
├── HISTORY.md
├── BRAND_VOICE.md
├── STYLE_GUIDE.md
├── CONTENT.md
├── checklist/
├── history/
├── images/
└── references/
```

Small projects may keep Status, Decisions and Recovery in named sections of `PROJECT.md`. Once split, keep only a summary and link in the manifest.

## File responsibilities

| File or folder | Owns | Update method |
|---|---|---|
| `PROJECT.md` | Current identity, confirmed Project / Canvas URL, goals, scope, brand/system rules, fact summary, status/recovery pointers and authoritative source map (links to `PAGE_PLAN.md` rather than mixing page plans and copy inside `PROJECT.md`) | Replace current values |
| `PAGE_PLAN.md` | Per-page structure, section order, destinations/CTAs, CMS slot mapping and ready-to-place visitor text content (with `Approved` / `Draft` / `Demo` / `Missing` labels) | Update in place as pages are planned, revised or finalized on Canvas |
| `STATUS.md` | Current build matrix, blockers, phase and next action | Replace the previous state |
| `DECISIONS.md` | Approved decisions that still matter and genuine exceptions | Keep decisions and mark replacements `Superseded` |
| `RECOVERY.md` | Current session context, target, last successful action, verified scope and next action | Keep the latest checkpoint only |
| `HISTORY.md` | History index and necessary background | Link closed records and keep current claims elsewhere |
| `<project>/history/` | Closed prompts, handoffs, previous plans and useful snapshots | Use dated, meaningful filenames. Skip during ordinary startup |
| `checklist/` | Approved page and request contracts | Synchronize with STATUS or PROJECT |
| `BRAND_VOICE.md` | Tone, vocabulary, prohibited phrasing and examples | Give approved copy priority |
| `STYLE_GUIDE.md` | Project visual direction | Retain platform baseline requirements |
| `CONTENT.md` | Optional structured fact sheet or supplied raw source material when kept separate from `PAGE_PLAN.md` | Record the status of each fact |
| `images/` | Originals and named web exports | Separate originals from exports and avoid silent replacement |
| `references/` | Current project references | Keep category research in `Inspiration` |

## Replace current state in place

- PROJECT, STATUS and RECOVERY describe the present. Replace existing fields instead of appending a daily log.
- Before replacing a value, move only reasons that will influence future work into DECISIONS.
- Keep closed prompts, handoffs and prior snapshots in History when they preserve useful evidence. Recover private versions from a verified local backup. Git tracks the shared guide and template only.
- Skip HISTORY by default. It cannot override an approved source, Canvas readback or current PROJECT.
- When a checklist contradicts STATUS or PROJECT, resolve the affected state through authorized targeted readback before synchronizing current records. Flag any unverified difference.

## Checklist boundaries

- Keep the enduring page checklist separate from a detailed request checklist.
- Use checklists for execution contracts and any required original request. Exclude complete chat transcripts.
- Follow [change control](../Framer/Basic/workflows/change-control.md) for verbatim long requests, confirmation, constraints across revisions and directory structure.
- Planning, critique, copy and record comparison alone do not create construction checklists. When updating an authorized manifest, mark an unnecessary checklist `Not created / Not required`. Avoid empty folders.

## Fact status

- `Approved` material may be used in the authorized deliverable.
- `Draft` material can inform design and needs review before publication.
- `Missing` means obtain the fact from an authoritative source. Never guess.
- `Demo` marks fictional template material internally. Follow the [repository fact rules](../AGENTS.md) for visitor copy and preserve any required public disclosure.
- `Superseded` marks a previously valid choice that no longer controls the work.

Record sources and status for addresses, prices, opening hours, staff, contact details, product facts, copyrights and licenses.

## Legacy projects

For an existing local project without `PROJECT.md`, follow these steps within the authorized maintenance scope.

1. Read only relevant sections of the brief, prompt, information, brand and TODO material.
2. Use the template to create the manifest. Mark uncertain facts `Missing`.
3. Check current implementation through authorized targeted readback. Mark it `Needs refresh` when working offline.
4. Link current sources in PROJECT. Move closed material to History after preserving it.
5. Resume future work through PROJECT.

## Current state contract

Keep one current checkpoint per owner. Move superseded checkpoints to dated local history with source links. Preserve the recorded implementation date when reconciling older evidence. A new record revision never extends a live verification claim. When an implementation task ends, use `None — reason` for the active request and record any unverified work separately. Never choose between competing copy sources by timestamp alone.

Every current PROJECT declares `State schema: 1`, a linked `Current status owner` and `Recovery owner`. Owners may be inline headings or split files. This metadata points to existing current knowledge; it is not a second state store.

Status and Recovery contain the same `State revision` and compact `Active request` pointer (a valid link, or `None — reason`). Status owns results, blockers and the next approved step. Recovery owns connection re-entry and links to Status through `State reference`; it does not copy blocker inventories or earlier image plans. Bump the revision and synchronize pointers whenever a Part changes; dates of old live evidence remain unchanged.

New projects use the manifest template. Repo-only reconciliation writes `Evidence basis: repository records; live Needs refresh` rather than inventing current verification. Session IDs in old records are historical until a real connection establishes validity.

## Local project discovery

The tracked guide intentionally does not enumerate private local projects. Discover the exact local project directory requested by the user, open its `PROJECT.md`, and follow only the sources relevant to the current Scope. If the directory or manifest is absent, stop project-state inference and restore the local source set first.
