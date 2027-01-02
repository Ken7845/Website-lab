# Project Manifest Template

Copy this template to the actual local project location as `PROJECT.md`. Adjust links for category and `Work_Document` depth. Remove instructional placeholders. Mark unknown facts `Missing`.

PROJECT is the current manifest and source map. Keep per-page structure, section order and visitor text content in a separate `PAGE_PLAN.md` linked from here rather than mixing page plans and visitor copy into `PROJECT.md`. Keep Current Status, Decisions and Recovery inline or split them into `STATUS.md`, `DECISIONS.md` and `RECOVERY.md` as complexity grows. Use exactly one detailed owner for each responsibility.

## Current ownership metadata

- State schema: 1
- Current status owner: [Inline Status](#12-current-status)
- Recovery owner: [Inline Recovery](#14-recovery)

## 1. Project Identity

- Project name:
- Platform:
- Project type: Brand Site / Portfolio / Landing Page / Marketplace Template / Other
- Overall status: Planning / Building / QA / Ready / Published
- Project / Canvas URL: https://framer.com/projects/... · main (Record the explicit confirmed project URL and active branch as soon as the project exists; mark `Missing` only before one is created.)
- Demo URL:
- Content status: Approved / Draft / Mixed / Demo
- Last updated:
- Last verified against current implementation:

## 2. Scope and Authority

- Current scope:
- Design owner and delegated deliverable for this part:
- Protected choices, exclusions and next handoff:
- Primary page / component:
- User-approved direction:
- Current implementation differences:
- Items requiring confirmation:

Use the [working relationship](README.md#who-leads-the-design) when responsibilities change. Keep only useful fields and reuse the current scope for a small task. Resolve conflicts through `AGENTS.md`. Canvas or implementation evidence establishes what exists. Approved sources establish facts and approved direction.

## 3. Knowledge Map

| Responsibility | Current source | Status |
|---|---|---|
| Page Plan & Copy | `PAGE_PLAN.md` (per-page structure, section order and visitor text content) | Draft / Approved / Synced |
| Brand Voice |  | Approved / Draft / Missing |
| Style Guide |  |  |
| Formal Content |  |  |
| Project descriptions | Link to `Content_Library/Project_Information/<Project_Folder>.md` when created |  |
| Assets |  |  |
| Inspiration |  |  |
| Current Status | Inline §12 / `STATUS.md` |  |
| Decisions | Inline §13 / `DECISIONS.md` |  |
| Recovery | Inline §14 / `RECOVERY.md` |  |
| Checklist index |  | Not created / Active / Complete |
| History index | `HISTORY.md` / `<project>/history/` |  |

For a split responsibility, retain only its summary and link here.

## 4. Website Goal

- Who does the site serve?
- What should visitors understand when they arrive?
- What is the most important practical outcome?
- Primary CTA:
- Secondary CTA:
- Success evidence:

## 5. Target User

- Primary audience:
- User intent:
- Important questions:
- Trust requirements:
- Device priority: Desktop / Phone / Balanced

## 6. Brand Direction

- Brand personality:
- Core concept:
- Visual memory point:
- Typography direction:
- Color direction:
- Image strategy:
- Motion character:
- Avoid:

Link to detailed Brand Voice and Style Guide rules instead of copying them here.

## 7. Content Facts

| Fact | Value | Source | Status |
|---|---|---|---|
| Address |  |  | Approved / Draft / Missing / Demo |
| Phone |  |  |  |
| Email |  |  |  |
| Opening hours |  |  |  |
| Social links |  |  |  |
| Prices |  |  |  |
| Legal / copyright |  |  |  |

Leave unsupported facts marked `Missing`. Label fictional template material `Demo` internally. Follow [repository fact rules](../AGENTS.md) for authorized fictional examples. Preserve any required public disclosure and keep editorial reminders out of visitor copy.

## 8. Sitemap and Page Goals

Keep only the compact page summary and link to `PAGE_PLAN.md` here once `PAGE_PLAN.md` exists; full per-page section order and visitor copy belong in `PAGE_PLAN.md`.

| Page | Path | User goal | Primary CTA | Content source | Current status |
|---|---|---|---|---|---|
| Home | `/` |  |  |  | Planned |

Give every page a distinct purpose. Avoid adding pages solely by convention.

## 9. Narrative and Conversion

| Page | Section / Part | Purpose | Content source | Image role | CTA / next step |
|---|---|---|---|---|---|
| Home | Hero |  |  |  |  |

Primary path:

```text
Landing
→ Understand
→ Evidence / content
→ CTA
→ Contact / Visit / Buy / Book
```

- Phone:
- Email:
- Map:
- Social:
- Form / booking / purchase:

### Page Visual Identity

Keep current approved page identities and differences here. The design-taste skill and the page checklist’s `Visual Direction Contract` own the complete contract and decision method.

| Page | Visual memory point | Dominant composition | Colour rhythm | Sibling difference | Status |
|---|---|---|---|---|---|
| Home |  |  |  |  | Draft / Approved / Fix Required |

## 10. System and Platform Plan

- Platform router:
- Selected Skills:
- Text / Color Style source:
- Shared Components:
- CMS decision:
- Navbar / Footer:
- Links and semantics:
- Accessibility / Focus:
- Third-party dependency:
- Custom Code: No / Proposed / Approved

Start Framer tasks at the [dispatcher](../Framer/README.md). Keep platform baseline rules in their shared owner.

## 11. Responsive, Interaction and Assets

| Area | Desktop | Tablet | Phone |
|---|---|---|---|
| Navbar |  |  |  |
| Hero |  |  |  |
| Main layout |  |  |  |
| Footer |  |  |  |
| Special interaction |  |  |  |

- Required test widths:
- Page / section enter:
- Hover / pressed:
- Overlay / Lightbox:
- Reduced Motion:
- Source asset folder:
- Web output folder:
- Hero / gallery assets:
- Missing assets:
- License status:

### Asset Usage Ledger

Record only current asset assignments and uses here. Follow [image-workflow.md](../Framer/Basic/workflows/image-workflow.md) for selection, reuse rationale, cropping and visual budget.

| Asset | Narrative qualities | Approved role | Current use | Reuse decision / reason | Crop / focal notes | Status |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  | Candidate / Allocated / Used / Reassigned / Blocked |

Follow [image-workflow.md](../Framer/Basic/workflows/image-workflow.md) for image work.

## 12. Current Status

- State revision: YYYY-MM-DD
- Active request: None — replace with the authorized request link when one exists.

Replace current values in place. When `STATUS.md` owns the details, keep only a summary, last verification date and link here.

- Current phase:
- Active page / component:
- Current blockers:
- Next approved step:
- Last verified:

| Page | Content | Styles | Components | Links | SEO | Alt | Desktop | Tablet | Phone | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| Home | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

Replace old state. Keep chronological logs in History.

## 13. Decisions and Exceptions

Record only approved decisions that affect future work. When `DECISIONS.md` owns the details, keep an active summary and a link here.

| Decision | Reason | Scope | Status | Date | Supersedes |
|---|---|---|---|---|---|
|  |  |  | Active / Superseded |  |  |

Omit routine tweaks and tool calls from Decisions.

## 14. Recovery

- State revision: YYYY-MM-DD
- Active request: None — must match the Status pointer.
- State reference: [Current Status](#12-current-status)

Keep one latest checkpoint. If `RECOVERY.md` owns it, keep a link and update time here.

- Active session / connection:
- Current page / component:
- Last successful change:
- Last targeted readback:
- Verified breakpoints / states:
- Remaining approved work:
- Exact next action:
- Important local asset paths:
- Updated at:

Replace the old checkpoint. Preserve an earlier handoff in History only when it has lasting value.

## 15. Checklist and Change Control

- Project checklist index:
- Active page checklist:
- Active request checklist:
- Checklist status: Not created / In progress / Pass / Blocked
- Last synchronization with Current Status:

Leave construction checklists uncreated for planning or copy alone. Follow [change control](../Framer/Basic/workflows/change-control.md) for long build requests, verbatim records, authorization, page and request checklist separation and constraints across revisions. Synchronize checklist status with §12 or `STATUS.md`.

## 16. History

- History index:
- Closed prompt / handoff records:
- Superseded plans worth retaining:

Use History to explain earlier work. Current decisions and evidence govern active work. Follow the [private backup rules](README.md#git-tracking-boundary) for local project versions. Preserve significant changes without duplicating every edit.

## 17. Definition of Ready

- [ ] Scope and exclusions are clear.
- [ ] The website goal, audience and page purpose are clear.
- [ ] The primary CTA and conversion route are clear.
- [ ] Brand direction and required references are identified.
- [ ] Formal facts have a source and status. No missing fact was guessed.
- [ ] Core content and assets are sufficient to start, or blockers are identified.
- [ ] Implementation differences and choices requiring confirmation are recorded.
- [ ] Checklist and change-control requirements have been assessed.

Until ready, read-only audits and structural exploration may proceed. Keep assumptions out of confirmed facts and completion claims.
