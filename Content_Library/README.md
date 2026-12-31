# Content Library

`Content_Library` holds each site's current facts, brand, approved content, assets, execution contracts and recovery information. Start from the project entry. Chat, Inspiration and past handoffs are supporting context.

## Git tracking boundary

Only this guide and `project-manifest-template.md` are tracked in the main Website_Lab Git repository. Every `content-library/<project>/` directory is a local-only working area containing project facts, current state, contracts, history, and assets; those directories are intentionally excluded from GitHub.

This boundary changes distribution, not routing. Local project work begins at the project’s existing `PROJECT.md`. Check within category folders and the project’s `Work_Document/` folder before treating a manifest as missing. A missing project directory in a fresh clone does not mean that the project never existed and must never be filled by inference: restore it from the separate local backup or ask the user for the authoritative project sources.

Git is not the backup for local-only project data. Before deleting, moving, replacing, or migrating a project directory, verify that a separate recoverable backup exists. A new computer or clean clone must restore project directories separately before project work begins.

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

Use [the manifest template](project-manifest-template.md) for new projects. `PROJECT.md` is the current manifest and source index. Link to detailed material instead of duplicating it.

## Suggested structure

```text
<project-name>/
├── PROJECT.md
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
| `PROJECT.md` | Current goals, scope, pages, fact summary and authoritative source map | Replace current values |
| `STATUS.md` | Current build matrix, blockers, phase and next action | Replace the previous state |
| `DECISIONS.md` | Approved decisions that still matter and genuine exceptions | Keep decisions and mark replacements `Superseded` |
| `RECOVERY.md` | Current session context, target, last successful action, verified scope and next action | Keep the latest checkpoint only |
| `HISTORY.md` | History index and necessary background | Link closed records and keep current claims elsewhere |
| `<project>/history/` | Closed prompts, handoffs, previous plans and useful snapshots | Use dated, meaningful filenames. Skip during ordinary startup |
| `checklist/` | Approved page and request contracts | Synchronize with STATUS or PROJECT |
| `BRAND_VOICE.md` | Tone, vocabulary, prohibited phrasing and examples | Give approved copy priority |
| `STYLE_GUIDE.md` | Project visual direction | Retain platform baseline requirements |
| `CONTENT.md` | Reviewed copy and structured facts | Record the status of each fact |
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
- If a checklist is unnecessary, record `Not created / Not required` in PROJECT. Avoid empty folders.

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
