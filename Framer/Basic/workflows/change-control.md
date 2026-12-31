# Framer Change Control

This file governs only how to reconcile requirements before writing. It does not replace the implementation Skill, Part Checklist, or Preflight. When it applies, first inspect and reconcile the user's requirements, the project state, and the last successful state, then select one primary repository Skill.

## Authorization and task mode

Declare the mode before writing. The current user request and existing explicit authorizations remain in effect. Do not seek repeated approval for documenting, reading back, or deriving contracts for the same Scope.

| Mode / situation | What may proceed directly | When to wait for the user |
|---|---|---|
| Plan, critique or visitor copy | Deliver the [requested material](../../../Content_Library/README.md#site-plan-and-visitor-copy) from authorized evidence. | Only a material missing decision or fact blocks dependent work. A planning deliverable alone ends before construction. |
| Compare or sync | [Compare records](../../../Content_Library/README.md#review-or-sync) and report differences. For an explicit sync, update only the authorized local owners. | Site changes require their own scope. Every live read requires the [Canvas gate](../../../AGENTS.md#live-framer-canvas-gate). |
| Audit only | Inspect in read-only mode and report findings. Mark defects Fix Required. | Auditing grants no automatic authorization to repair the target. |
| Repair | Complete authorized local repairs, necessary dependencies, and targeted QA. | New scope, destructive changes, or genuine disagreement over direction. |
| Build with explicitly authorized Scope | Record the original requirements, compile a Ready contract, read it back, and implement it. | Work beyond the original authorization or a change to the approved direction. |
| Construction proposal only | Complete a reviewable proposal. Derive a request contract only for a construction brief that needs one. | Confirm that proposal before starting the actual build. |
| User explicitly requests a Checklist | Create the canonical document or update the existing one. | Creating a record does not itself expand build authorization. |
| User declines a project-level Checklist | Do not create the project directory. Keep the contract in working state. | If essential information is still missing, ask only for facts that affect implementation. |
| Publish / destructive / paid / Custom Code | First prepare a concrete result for review. | When the specific action lacks prior explicit authorization. |

Any additional planning gate for a project must link to the user-approved decision that established it. Without an approval source, follow this table. A confirmation box in a template does not prove authorization is missing. Repository-only knowledge repairs neither connect to Canvas nor trigger the long-prompt gate for builds.

## Inspect / Reconcile

Before any substantive write, confirm the following.

- The actual scope of the current project, page, Part, Component, Section, or interaction.
- The current `PROJECT.md`, applicable existing checklists, Recovery and last successful verification. A planning or review task does not require new build records.
- Whether new user feedback adds to, corrects, or explicitly supersedes earlier requirements. Existing requirements remain in force unless explicitly withdrawn.
- Which pages, breakpoints, components, assets, and content entry points may change this round and which are explicitly off-limits.
- The breakpoints, states, and real user paths that must be verified after implementation.

If inspection reveals that the structure or chat history conflicts with the actual current state, rely on the user's confirmed intent and the state that can be verified now. Do not erase the discrepancy by rebuilding.

## Checklist Prerequisites for Long, Multi-Point Prompts

When a user submits a single long prompt with multiple explicit points that will guide later Canvas, page, component, asset, typography, or interaction work on the same project, complete these steps before any actual build operation.

1. Keep the standing page checklist and the request checklist in separate files. Locate the standing checklist under `Content_Library/<project>/checklist/`, then store the request in a descriptively named file in the page subfolder. Use its established path or create it with the repository naming convention, for example `checklist/Private_Dining/`. Record the request there once.
2. Record each requirement from the user's prompt verbatim in that Checklist. Do not omit, merge, summarize, or shorten original requirements with references such as “same as above.”
3. Under each original requirement, you may add more specific implementation criteria, risks, dependencies, acceptance checks, and a suggested order. Never alter, weaken, or replace the user's words.
4. Finish writing and reading back the record, then determine build authorization from the table above. Proceed when the original Scope has explicit authorization. If approval covers only the proposal or preparation, show the concrete contract and wait for confirmation before starting the actual build.

This rule applies only to long, multi-point prompts that guide subsequent builds. Narrow repairs, single changes, reviews, diagnosis, and continued execution of a confirmed Checklist Part require no additional pause.

The [project-level Checklist folder specification](#project-level-checklist-folder-specification) below defines the mandatory responsibilities of the directory and page contract. Return to the [Part evaluator](../../checklist.md) for acceptance after implementation.

## Compile Knowledge Rules into the Component Request Contract

When a request creates, duplicates, or changes the responsibilities of a reusable Component and this round already has a request Checklist, add a separate `## Component Requirement Contract` after the user's verbatim text.

1. Keep the user's words verbatim. The Component Contract is a derived implementation contract and cannot replace the original requirements.
2. Complete the multi-domain scan and primary-skill selection in `Framer/README.md` first, then use the single standard table in [`framer-components`](../../../.agents/skills/framer-components/SKILL.md#compile-a-component-requirement-contract).
3. Compile only rules that apply to the current component. For each row, record a specific Decision / N/A reason, Owner, Governing source, Readback proof, and Preview proof. Do not copy the entire Baseline into the Checklist. Cite Markdown as `path.md#heading`. Numbered verbatim user requirements or current Canvas evidence are also valid sources. A filename alone or “Baseline” is insufficient.
4. `Contract status: Ready` is required before writing the component. After implementation, replace the planned evidence in the same table and record the result according to the [Contract lifecycle](#contract-lifecycle).

If the user has explicitly asked to begin and the derived contract preserves both Scope and user direction, proceed directly once `Ready`. Do not ask again about the contract format. Pause for confirmation only if the contract exposes new scope, a destructive change, or a genuine design disagreement.

## Compile Visual Rules into the Page or Section Request Contract

When implementing a new page, substantial section redesign, cross-page differentiation or a different layout, compile one `## Visual Direction Contract`. Keep supplied design decisions fixed. Use the existing request after the verbatim text when applicable, otherwise follow the skill’s working-state rule. A plan, critique or bounded adaptation that preserves composition needs no new visual contract.

1. Use [`design-taste`](../../../.agents/skills/design-taste/SKILL.md#compile-a-visual-direction-contract) to compile the single standard table. This file governs only persistence and confirmation. It does not duplicate the design rules.
2. The contract must specify Design Read, Preserve / Transform / Avoid, Sibling-page delta, Section composition, Colour rhythm, Asset map, Responsive transformation, and Completion evidence.
3. Canvas implementation may begin only at `Contract status: Ready`. After implementation, replace the planned proof in the same contract and classify the result according to the [Contract lifecycle](#contract-lifecycle).
4. When the user has explicitly authorized the build, do not ask again about the contract format. If the Agent's new conclusions about core composition, asset reuse, cross-page similarity, or color direction create a genuine design disagreement, present them first and wait for confirmation.
5. Show the `Visual contract receipt` before writing. It confirms only that the contract is complete. It cannot establish implementation on Canvas.

When both Component and Visual contracts apply to one request, write them in the same request Checklist, each under a single, distinct heading. Do not create a parallel design log.

## Review Requirements Before Successive Changes

From the second round of changes to the same Part, Component, Section, or interaction onward, never proceed on the user's latest message alone. Before every new write, review the relevant prompts and corrections since work began on that Part and prepare a short constraint lock covering the following.

- Design goals and interaction behaviors still in force.
- Existing requirements the user subsequently supplemented without explicitly withdrawing them.
- Additions or changes in this round.
- Pages, breakpoints, components, or content entry points explicitly excluded from changes.
- Breakpoints, states, and real interaction paths to verify after completion.

By default, new feedback adds to or corrects existing requirements. Do not assume that it supersedes all previous context. Remove a constraint only when the user explicitly asks to abandon, redo, or override the corresponding earlier direction.

Follow this sequence.

```text
Review the user's prompts for the current Part
→ Write a short constraint lock
→ Check each proposed structural change against the constraints
→ Write in batches
→ Recheck against both the constraint lock and the Framer Checklist
```

If the proposed implementation would satisfy the latest feedback while breaking an earlier requirement, revise it before writing. Do not wait for the user to flag the regression before restoring that requirement.

Explain the following.

- What ultimately changed.
- Why this approach was chosen.
- Which device layouts or interactions were checked.
- Whether there are known limitations.

Keep internal node IDs, complete tool output, and repetitive process details out of the user report. When the user's proposal presents a structural problem, provide evidence and a lower-cost alternative.

## Contract lifecycle

Each new request or page document declares applicability as shown below so missing contracts can be identified without guessing from natural language. Give an N/A reason for mechanical repairs.

```markdown
- Contract schema: 1
- Component contract: Required / N/A — reason / Legacy — dated source
- Visual contract: Required / N/A — reason / Legacy — dated source
```

Each applicable contract still uses the single six-column table defined by its Skill. During compilation, use `Contract status: Draft / Ready`. Ready establishes that decisions and plans are complete. It does not establish implementation. Record user authorization separately as `Authorization: Authorized — source` or `Pending — reason`.

After implementation, write `Implementation status: Implemented / Partial / Not started` and `Verification status: Pass / Fix Required / Blocked / Not run`. An Implemented / Partial contract cannot remain Ready. Set Contract status to Pass / Fix Required / Blocked according to the actual overall result. For each actual proof cell, write `Pass — evidence` (link a verifiable, scoped evidence record with date and scope, since “complete” alone is insufficient), `Fix Required — issue`, `Blocked — missing evidence`, or `N/A — reason`. A Ready contract awaiting implementation may retain clearly marked Planned proof.

Pass requires Pass or a justified N/A for every applicable proof. User-authorized Deferred items belong in scope limitations and cannot count as evidence. Acceptance fields and evidence sources can be checked, but the validator cannot judge screenshot aesthetics or prove live state.

Mark older contracts Legacy based on dated evidence, then upgrade them at the next relevant revision. A read-only legacy audit does not require rebuilding a website because it lacks tables added later. Never invent historical verification to upgrade the schema. Mark existing implementations that lack proof Blocked, retaining the original requirements and source of the original result.

## Project-Level Checklist Folder Specification

This section defines the canonical schema for creating and maintaining project Checklists. The project-level Checklist turns approved overviews and page plans into contracts for later execution page by page and Part by Part. The [Part evaluator](../../checklist.md) governs acceptance after implementation.

`Framer/Basic/workflows/change-control.md` governs verbatim records of long, multi-point prompts, the confirmation gate, and the constraint lock for successive changes. This section covers only the project Checklist directory, page files, statuses, and synchronization contract.

### Triggers and Execution Order

For build overviews and long requests, use [Authorization and task mode](#authorization-and-task-mode) to determine whether confirmation is needed. When the user has already approved execution, record the requirements, read them back, and proceed directly. Pause only for unknown scope, genuine disagreement over direction, or a scope change after approval. If the user explicitly declines a project-level Checklist, skip directory creation, retain the current working contract, and continue within the authorized scope. Routine minor repairs, diagnosis, reviews, and continued execution of an existing Part do not trigger creation.

### Fixed Location and Directory Structure

The Checklist may reside only in the current project's directory in the knowledge base.

```text
Content_Library/<project>/
├── PROJECT.md
├── STATUS.md            # complex projects; current Build / QA
├── DECISIONS.md         # complex projects; active why-decisions
├── RECOVERY.md          # complex projects; one latest checkpoint
└── checklist/
    ├── README.md
    ├── Home.md
    ├── About.md
    ├── Menu.md
    ├── Contact.md
    └── Private_Dining.md
```

- Give each page one canonical page contract and link its exact path from the index. Prefer placing new page contracts directly under `checklist/`. Retain existing nested paths.
- Follow the [repository file naming convention](../../../AGENTS.md) for new checklist files and page subfolders. For example, use `Private_Dining.md` and `Private_Dining/` for a page whose URL is `/private-dining`.
- `README.md` serves as the index and shared workflow. Page files remain required.
- Do not put the Checklist in a temporary workspace, publishing directory, image directory, chat export directory, or anywhere outside the project directory.
- Link the checklist index from `PROJECT.md`. In the index, link each canonical page contract and link back to `PROJECT.md` and the active Status, Decisions, and Recovery owners. Keep request files in the corresponding page subfolder and maintain the standing page contract separately.

### Required Contents of README.md

- Purpose of the project-level Checklist and definitions of status terms.
- Mandatory execution and verification cycle and a reminder about Part routing.
- Index of current pages, paths, files, and statuses.
- Shared Foundation Gate covering the Shell strategy (Layout Template or shared page-level instances), Navbar, Footer, Button, Styles, Focus, Reduced Motion, favicon, Open Graph, permissions, and editing instructions.
- A consistent format for recording Latest Part Result and the canonical Recovery reference.
- Valid relative links to `PROJECT.md`, the current Status / Decisions / Recovery owners, `Framer/Basic/`, and this file.

### Required Contents of Each Page Markdown File

1. Page name, path, current status, content status, and Primary CTA.
2. Scope lock / Definition of Ready covering goals, confirmed content, Missing, Blocked, and explicit exclusions for this round.
3. Narrative order specific to the page. Generic Hero, Cards, and CTA labels alone are insufficient.
4. Each Section's purpose, content, image role, compositional responsibility, CTA, and completion items.
5. Requirements for Text / Color Styles, Heading semantics, and Layer naming.
6. Component / Variant / Property / CMS decisions and checks back on the Page Instance after creation.
7. Navbar, Footer, Button, Link, Contact / Visit, and Conversion paths.
8. Image storage, visual budget, web exports, crops, focal points, and Alt.
9. Width ownership for Desktop, Tablet, and Phone, plus verification at 320 / 390 / 810 / 1200 / 1440+.
10. Motion, Hover, Overlay, Lightbox, Focus, Keyboard, and Reduced Motion.
11. Responsibilities for Page Title, Meta Description, one primary h1, h2/h3, favicon, and Open Graph.
12. Performance, third-party dependencies, Framer Review, and maintainability.
13. Marketplace replacement stress tests covering long copy, different image ratios, missing optional fields, adding, deleting, reordering, and buyer editing entry points.
14. Targeted Preview paths.
15. Page Done criteria.
16. Latest Part Result with Pass, Fix Required, Blocked, Verified widths, Verified paths, Shared components, and a canonical Recovery reference. Do not duplicate the current checkpoint in the page Checklist.
17. For a new Page, a major Section redesign, cross-page differentiation, or a user request for a “different layout,” include a `Visual Direction Contract` compiled by `design-taste`. Specify sibling-page delta, Section composition, Colour rhythm, Asset map, Responsive transformation, and Structural proof / Visual proof. This contract is optional for minor copy changes or mechanical repairs.

Write checks specific to the current page in its page file. When migrating existing pages, you may link to precise source headings that are still valid for the categories above, retaining one stable page owner. Mark missing legacy contracts or evidence Legacy / Blocked. Never invent historical build work to complete the schema. New builds and related revisions still require the full applicable contracts. Do not repeat the generic sections verbatim for each page or limit coverage to visual Sections and omit Styles, Links, semantics, responsive behavior, Focus, states, and delivery.

### Status and Synchronization

Use the following statuses consistently at project level.

- `To do` means the scope is approved and completion has yet to be claimed.
- `In progress` means work is proceeding end to end by Section or Part.
- `Fix Required` means a mandatory check failed. In authorized implementation, repair and retest before building on that result. For a report-only task, preserve the finding. Continue independent work.
- `Blocked` means facts, assets, permissions, services, or real destinations are missing.
- `Pass` means the current Part or Page passed its applicable readback, Preview, and Preflight checks. Where the `Visual Direction Contract` applies, both Structural status and Visual status must be `Pass`.

Synchronization is mandatory.

- Page status in the Checklist must match the project's current status owner. Use `STATUS.md` for complex projects and Current Status in `PROJECT.md` for small projects.
- After each Part, update Latest Part Result in the page file. Keep the current recovery pointer in `RECOVERY.md` or the single Recovery section in PROJECT. Never maintain duplicate current checkpoints in the page file and across multiple entry points.
- After each Page, run the Page route in the [Part evaluator](../../checklist.md) and [preflight](preflight-audit.md) before changing the status to `Pass`.
- When the narrative, page purpose, or information architecture changes, update `PROJECT.md` first. If the reasoning needs to be preserved, also update `DECISIONS.md` or the Decisions section in PROJECT, then synchronize the affected Checklists. Canvas changes alone are insufficient.
- Do not fill Missing and Blocked items with invented content. Retain their actual status and continue work that does not depend on the blocker.
