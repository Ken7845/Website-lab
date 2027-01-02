# Website-lab

Website_Lab keeps website plans, project facts and Framer delivery guidance together. Each decision has one current owner so work can resume across sessions and revisions.

## Knowledge Base Version

- Repository version: `Website_Lab_V3.2.0`
- Current release: `V3.2.0`
- Release source: Local working tree on `main` based on `c3b253c`
- Previous release: `V3.1.0`
- Architecture base: `v2.0.0`
- Released: 2027-01-02
- Updated: 2027-01-02
- Current revision: Expands template packaging naming rules beyond Canvas and component stacks/frames to cover Scroll Sections, Text Styles, Color Styles, CMS collections/fields/items, and Component Variables.
- Project scope: Separates human-led deliverables from delegated website builds. Keeps project-specific Content Library workspaces local-only.
- Release notes: [Website_Lab V3.2.0](History/repository/2027-01-02_Knowledge_Base_V3.2.0.md)
- Architecture migration record (v2.1.0 base): [Website-lab Visual Workflow Improvement — v2.1.0](History/repository/2026-09-16-visual-workflow-v2.1.0.md)

## Choose the deliverable

[Decide who leads the design](Content_Library/README.md#who-leads-the-design) for each part. Use the same project records when ownership changes.

- **Human-led.** You keep creative control. Ask for a [site plan and visitor copy](Content_Library/README.md#site-plan-and-visitor-copy), a critique, [specific Framer edits](Framer/README.md#bounded-implementation), a [review or records sync](Content_Library/README.md#review-or-sync), or [template packaging](Framer/README.md#template-packaging). The agent stops at the requested deliverable.
- **Automated build.** Delegate design and implementation of a section, page or site. The [Framer dispatcher](Framer/README.md) routes each part of the [automated build](Framer/Basic/workflows/build-checklist.md#automated-build) from approved sources through responsive implementation, verification and handoff. Publishing requires separate authority.

For example, “I’ll design the homepage. Write the copy and adapt my finished Desktop to Phone” preserves your composition. “Design and build the homepage” delegates composition. Both protect existing decisions and require evidence for completion.

## Architecture

```text
AGENTS.md
├── Repository-level priorities, minimal-read routing, and permanent hard boundaries
├── .knowledge-validation.json    Immutable archives, migrations, and validation policy
├── .agents/skills/
│   ├── design-taste/             Platform-independent design judgment
│   ├── framer-*/                 Task-selected Framer Skills
│   ├── project-description/      Project listings, component descriptions and portfolio profiles
│   └── knowledge-maintenance/    Triggered for knowledge audits, writes, migrations, and validation
├── Content_Library/
│   ├── README.md                 Tracked project-knowledge responsibilities
│   ├── project-manifest-template.md  Tracked reusable manifest template
│   ├── Project_Information/      Local-only project and component description files
│   └── <project>/                Local-only project facts, state, contracts, and assets
├── Inspiration/
│   └── Creative references organized by website type; never current project state
├── History/                       Retired manuals, migration evidence, and workflow observations; not read by default
└── Framer/
    ├── README.md                 The single Framer task router
    ├── Basic/                    Stable platform standards, Patterns, and Workflows
    ├── checklist.md              Part / Page / Website acceptance criteria
    └── Advanced_Design/           Verified project-level advanced patterns
```

## Information Ownership

| Information | Authoritative location | Not responsible for |
|---|---|---|
| Repository routing, authorization, and fact boundaries | `AGENTS.md` | Does not duplicate the Framer implementation manual |
| Project goals, Scope, facts, and source index | Local-only `Content_Library/<project>/PROJECT.md` | Does not store long process logs, full per-page plans/visitor copy, or enter the public Git repository |
| Per-page structure, section order, and visitor text content | Local-only `Content_Library/<project>/PAGE_PLAN.md` (linked from `PROJECT.md`) | Does not replace `PROJECT.md` for identity, facts, status, or recovery |
| Current build state | Project `STATUS.md` or PROJECT Current Status | Does not preserve an old-state timeline |
| Durable design decisions and genuine exceptions | Project `DECISIONS.md` or PROJECT Decisions | Does not record every small operation |
| Current recovery point | Project `RECOVERY.md` or PROJECT Recovery | Keeps only one latest checkpoint |
| Closed Prompts, handoffs, and old snapshots | Project `HISTORY.md` / `<project>/history/` | Does not override current state |
| Approved page-level and request contracts | Project `checklist/` | Does not replace PROJECT or platform acceptance checks |
| Listings and portfolio descriptions | [Description files](Content_Library/README.md#description-files) in `Content_Library/Project_Information/` | Project facts and assets stay in each project folder. |
| Brand facts, approved copy, and assets | Approved sources linked from PROJECT | Does not infer facts from Inspiration |
| Foundational design judgment | `.agents/skills/design-taste/SKILL.md` | Does not replace brand or platform constraints |
| Framer implementation and acceptance | `Framer/Basic/`, `Framer/checklist.md`, and the selected Framer Skill | Does not decide brand facts |
| Creative references | `Inspiration/` | Does not store project current status |
| Retired repository-level manuals | `History/` | Does not participate in current routing or override active rules |
| Lightweight observations from real construction work | `History/workflow-observations/` | Not current state, Recovery, or normal task-start context |
| Knowledge additions, migrations, and structural validation | `.agents/skills/knowledge-maintenance/`, `.knowledge-validation.json` | Does not participate in ordinary website tasks |

When information conflicts, follow the authority order in `AGENTS.md`.

## Making a Framer code component

Start with [AGENTS.md](AGENTS.md) and the [code component route](Framer/README.md#code-components). Describe the effect and its editable inputs. For example, “Make a before-and-after image component with a draggable divider.” Name a destination if it belongs to a specific site. Standalone Lab demos use the existing Lab project.

## Starting or Updating a Project

1. Find the [existing local project](Content_Library/README.md#local-project-discovery) before creating or updating a manifest.
2. Start a new project from `Content_Library/project-manifest-template.md`.
3. Provide the confirmed Project / Canvas URL (and active branch), website goal, target users, brand direction, facts, assets, and references in `PROJECT.md`, and maintain per-page structure and visitor text content in a separate `PAGE_PLAN.md` linked from `PROJECT.md`.
4. Mark unknown facts as `Missing` and demo facts as `Demo`; do not guess merely to make the source set appear complete.
5. For an authorized build with a large overview or a long, multi-part construction request, use `Framer/Basic/workflows/change-control.md` to determine the PROJECT, Checklist, and request records.
6. Keep current state up to date by replacing old values; move old Prompts, handoffs, and snapshots with long-term value into History.

## Current and History

`PROJECT.md`, `STATUS.md`, and `RECOVERY.md` answer “What exists now?”, “How far has the work progressed?”, and “What comes next?”. Replace old values when updating them; do not append chat-style logs to the end of these files.

`DECISIONS.md` stores decisions that still affect future work and marks replaced items as `Superseded`. `HISTORY.md` and `<project>/history/` preserve completed material worth tracing. Git tracks shared revisions. Private project records rely on a [separate recoverable backup](Content_Library/README.md#git-tracking-boundary).

## Workflow Observations

After meaningful implementation and targeted QA, complete [observation closeout](History/workflow-observations/README.md#closeout) with one short entry and its Current Status receipt. It records the user request, the route selected by the Agent, what was actually completed, the validation result, and any omissions discovered later. It supports periodic retrospectives and improvements to Routers, Skills, and References; it does not prove current state.

Skip small copy, link, naming and spacing fixes unless they expose a reusable workflow failure. Combine related prompts into one closing entry per task in the project’s append-only file. Keep chat, tool output and internal reasoning out of the record. Read [observations](History/workflow-observations/README.md) only for retrospectives or maintenance.

## How Agents Use This Repository

Agents start with `AGENTS.md` and read only the local PROJECT, Approved sources, platform rules, and selected Skill required by the current Scope. This README explains the architecture; it is not a second implementation manual. Repository maintenance routes through [knowledge-maintenance](.agents/skills/knowledge-maintenance/SKILL.md); all Framer work routes through the [dispatcher](Framer/README.md); local projects follow the [Content Library guide](Content_Library/README.md); and reference sites begin at the [Inspiration index](Inspiration/README.md).

Framer completion criteria and implementation details are managed through these entry points:

- `Framer/README.md`
- `.agents/skills/framer-*/SKILL.md`
- `Framer/Basic/README.md`
- `Framer/checklist.md`
- `Framer/Basic/workflows/change-control.md`
- `Framer/Basic/workflows/preflight-audit.md`

## Template packaging

Start at the [Framer packaging route](Framer/README.md#template-packaging) for a Marketplace audit or buyer handoff. The [workflow](Framer/Basic/workflows/Template_Packaging.md) covers SEO, naming, Design Pages, descriptions, authorized draft settings and records. It separates these from the owner’s tests and release work. Keep project-specific evidence in the local Content Library.

## Knowledge Write Validation

When adding, moving, deduplicating, or restructuring Basic knowledge, Advanced Design knowledge, project state, a Router, or a Skill, use `knowledge-maintenance` and run the following command before completion:

```bash
python3 .agents/skills/knowledge-maintenance/scripts/validate_repository.py --strict
```

The default check covers shared knowledge, protected archives, canonical precision, routes, migrations, version consistency and `git diff HEAD --check`. Add `--project NAME` to include one local project or `--full-audit` for all current projects, portability and a language inventory. Follow the [maintenance review](.agents/skills/knowledge-maintenance/references/maintenance-review.md) to assess meaning and permissions. Ordinary website construction does not preload this maintenance context.

## Laboratory operating reference

The retired root payment reference and empty task placeholder are historical materials. Use the project's approved payment sources and current status for active work.

## Core Objective

Every delivery must align with the brand and factual content while providing a maintainable structure, correct Desktop / Tablet / Phone behavior, necessary interactions, semantics, and accessibility. The knowledge base itself must also remain maintainable: current state is clear, history does not masquerade as fact, and the next Agent does not need to reconstruct context from chat records.
