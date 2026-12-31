---
name: framer-qa
description: "Evaluate Framer work against scoped evidence for audits, component contracts, breakpoints, interactions, accessibility, site preflight, template packaging and separately requested release reviews. Use the official Framer MCP Canvas Gate for live work. Leave design generation and unrequested repairs outside the audit."
---

# Framer QA

Evaluate the implemented scope against evidence. Do not redesign from a memorized checklist.

## Platform gate

Use the [Framer dispatcher](../../../Framer/README.md#2-choose-one-primary-repo-skill) to confirm task mode and primary ownership. For live reads or writes, follow the canonical [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate). The gate remains closed if required evidence is missing. Show the Framer MCP gate receipt before implementation. This Skill guides project work. Repository-only work skips the live connection.

## Define the audit

1. Identify the deliverable. For routine packaging, use the [packaging workflow](../../../Framer/Basic/workflows/Template_Packaging.md) and [§16 checklist](../../../Framer/checklist.md#16-marketplace-template) before selecting other checks. For ordinary QA, identify the Section, Component, interaction, breakpoint, Page or Website.
2. State the requested deliverable, permissions and exclusions. Audit only reports issues. Repair covers authorized changes and verification. For [comparison or records sync](../../../Content_Library/README.md#review-or-sync), leave the site untouched. Follow the [packaging scope](../../../Framer/Basic/workflows/Template_Packaging.md#choose-the-scope) for preparation versus draft changes.
3. For live checks inspect the current implementation before reading detailed QA material. For an offline review report only what the supplied evidence supports.
4. If the scope created, duplicated, or reassigned a reusable Component, locate its active `Component Requirement Contract`; apply the [contract lifecycle and legacy policy](../../../Framer/Basic/workflows/change-control.md#contract-lifecycle). Missing Required contracts in schema 1 are Fix Required; missing later-introduced contracts in a legacy audit are an evidence limitation, not a redesign instruction.
5. If the scope created a Page, substantially redesigned a Section, differentiated sibling pages, or promised a “different layout,” locate its active `Visual Direction Contract`; apply the same lifecycle policy. New work needs Ready direction; a legacy audit preserves dated evidence and labels uncertainty.
6. Locate applicable headings with `rg -n '^##|^###'` and load only those sections from [Framer/checklist.md](../../../Framer/checklist.md).
7. For full packaging, include the [shared draw.io sitemap](../../../Framer/Basic/workflows/Template_Packaging.md#shared-drawio-sitemap) by default. Verify the applicable agent rows in the packaging workflow. Keep audits read-only and limited requests within scope. Use the owner handoff in the workflow. Do not automatically run website preflight, interaction or remix tests, release checks or component packaging. Ordinary site QA keeps its existing evidence requirements.

## Evidence ladder

Use the canonical [evidence selection](../../../Framer/Basic/workflows/image-workflow.md#evidence-selection) for property, composition and runtime claims. User confirmation counts only for the explicitly observed scope. Structure, diagnostics and successful writes do not prove visual or runtime Pass. Observe the workflow's residency, budget and two-attempt stopping limits before visual operations.

For a [batch](../../../Framer/README.md#bounded-implementation), distinguish coverage of saved properties from runtime sampling. To report that every instance works, exercise every relevant instance and state. Otherwise name the sample, the untested combinations and any blocked claim.

## Targeted matrix

For packaging, stop at the scoped checklist and closeout unless a separate QA task was delegated. A Design Page needs legible text and editable layout. Website breakpoint and interaction tests do not apply to its editor-only instructions.

For ordinary site QA, check only what the scope can affect:

- Existence and duplication: the requested function appears once where intended; no redundant Section or CTA intent was added.
- Structure and ownership: Definition → Instance → Breakpoint Override; full-bleed, wrapper, gutter, and component boundaries are coherent. Page root, full-bleed Section, and senior structural parents remain fluid; `max-width` belongs to the deepest valid max-width owner. A bounded-canvas exception passes only with approved intent, a separate full-viewport background owner, and narrow/wide evidence.
- Width-policy validity: check [Max-width ownership](../../../Framer/Basic/standards/website-baseline.md#max-width-ownership) and active user direction before accepting the planned contract. Matching an incorrectly capped contract is still Fix Required; generic lint suggestions do not authorize restoring caps.
- Contract symmetry: for every Component concern, compare planned Decision / Owner with the actual Canvas owner, then replace planned readback/Preview proof with evidence or an explicit Blocked reason.
- Content and facts: Approved/Draft/Demo/Missing states remain honest; links and labels lead to real destinations.
- Breakpoints: actual Desktop, Tablet, Phone, and any project-specific widths are inspected; narrow layouts transform rather than mechanically shrink.
- Components/interactions: Properties, state routes, trigger targets, shared behavior, touch behavior, and Reduced Motion remain intact.
- Accessibility: semantic headings, Alt, contrast, visible focus, keyboard path, touch targets, and reading order.
- Delivery: SEO, performance, licensing, editing path, error/loading/empty states, and Marketplace replacement pressure when in scope.
- Visual-contract symmetry: compare Design Read, Preserve / Transform / Avoid, sibling delta, Section composition, colour rhythm, asset map and responsive transformation against actual evidence. A different structure is not a visual Pass if it abandons the approved project language.
- Cross-page differentiation: evaluate the site's layout-family distribution rather than requiring every Section to be unique. Functionally justified reuse of Contact, CTA, form and shared-system layouts may Pass; using the same Hero or complete page composition across every sibling page is site-wide layout monoculture and must fail. Treat numeric diversity examples as heuristics, not quotas. Verify that each image still performs its content-relative image role instead of acting as an interchangeable skin.

Use relevant headings only from:

- [website-baseline.md](../../../Framer/Basic/standards/website-baseline.md)
- [preflight-audit.md](../../../Framer/Basic/workflows/preflight-audit.md)
- [marketplace-guidelines.md](../../../Framer/Basic/standards/marketplace-guidelines.md), only when applicable

## Close the loop

Classify each requested deliverable. Mark owner responsibilities separately as `Owner` and exclude them from the agent result. Do not certify release readiness from packaging checks.

- `Pass`: evidence proves the scoped contract.
- `Fix Required`: an in-scope issue needs repair. In Repair mode batch-fix and recheck; in Audit only mode report the concrete repair without writing.
- `Blocked`: a real fact, asset, permission, service, or unavailable evidence prevents completion.

For Page-level visual work, report `Structural status` and `Visual status` separately; overall `Pass` requires both. Clean diagnostics, successful writes and targeted structure cannot prove aesthetic composition. Use one efficient full-page or compiled Desktop/Phone view when the claim concerns whole-page rhythm; a target Section screenshot cannot prove it. If required visual evidence is unavailable, mark visual status `Blocked` or `Fix Required` rather than implying completion.

For an active Component Requirement Contract, every applicable proof cell must end as evidenced `Pass`, explicit `Fix Required`, reasoned `Blocked` or `N/A — reason`; an unchecked or planned-only row is not completion. When the user asks to finish the current Part or complete it in one pass, do not stop after implementation while an authorized, executable checklist item remains unclassified.

For authorized persistent updates, follow the [current state contract](../../../Content_Library/README.md#current-state-contract) and the owners declared in `PROJECT.md`. Use the existing inline sections or linked files. Avoid parallel records.

- Replace current build and QA results in Current Status. Synchronize its revision and active request with Recovery.
- Keep Recovery to the latest continuation pointer and necessary re-entry details.
- Save new durable decisions in Decisions and completed implementation context in History or the relevant request record.

Before the final response, complete [observation closeout](../../../History/workflow-observations/README.md#closeout) for eligible outcomes. Read back the saved entry and Current Status receipt in the actual knowledge repository; a Partial/Blocked implementation still needs its record.

Report only the outcome, verified widths/paths, fixes, blockers, and known limits. Never mark a scope complete because Desktop merely looks finished.
