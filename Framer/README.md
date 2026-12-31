# Framer workflow dispatcher

Start all Framer work here. Inspect and reconcile current state, then select one primary skill. Load references and checklist sections only where needed.

## 0. Live Canvas Hard Gate

Apply the [Live Framer Canvas Gate](../AGENTS.md#live-framer-canvas-gate) to every live Framer task, including audits, continuations and work outside the Canvas. Show the Framer MCP gate receipt before proceeding. The gate remains closed if any evidence is missing. For missing tools or a stale connection, follow [MCP recovery](../Framer/Basic/workflows/Framer_MCP_Recovery.md) in the current chat and repeat the gate. Both routes use the official Framer MCP. Repository-only planning and maintenance skip the live connection.

## 1. Inspect and reconcile

Start with [who leads the design](../Content_Library/README.md#who-leads-the-design). A request for [planning or visitor copy](../Content_Library/README.md#site-plan-and-visitor-copy) can finish offline. Use [review or sync](../Content_Library/README.md#review-or-sync) for comparisons and record updates. For delegated design and construction use the [automated build](Basic/workflows/build-checklist.md#automated-build). Follow [bounded implementation](#bounded-implementation) for owner-directed changes or repeated work within either route.

Before writing, confirm the following.

1. Identify project, page, part, authorization and task mode. Follow the [authorization table](Basic/workflows/change-control.md#authorization-and-task-mode) for preparation, Audit only, record sync, Repair, Build or Publish. Audits report defects without changing Canvas.
2. For a named project, open the local manifest using the Content Library path in [AGENTS](../AGENTS.md). Consult the linked Recovery owner when resuming work or synchronizing release records. Follow the manifest’s active pointer to the page or request contract.
3. Distinguish additions, corrections and explicit replacements of earlier requests. Preserve active constraints through [change control](Basic/workflows/change-control.md).
4. Check the current structure and last successful result. Recover interrupted tasks from evidence before repeating work.
5. Identify the source of each finding. Keep targeted Framer MCP readback, supplemental runtime observations and unverified findings separate.

Use the active MCP tool descriptions for platform capabilities. This dispatcher owns the choice of primary repository Skill.

## 2. Choose one primary repo skill

Select the skill responsible for the main decision. Use the [Basic index](Basic/README.md) for supporting references. Keep one primary implementation skill at a time.

| Primary task | Primary repo skill | Typical scope |
|---|---|---|
| Brand, narrative, reference interpretation and visual review | [design-taste](../.agents/skills/design-taste/SKILL.md) | Art direction, distinct composition and the relationship between content and visuals |
| Page or section composition, stacks, grids, width ownership and breakpoints | [framer-layout-responsive](../.agents/skills/framer-layout-responsive/SKILL.md) | Layout, responsive transformations, image placement and crop containers |
| Styles, components, variants, properties, CMS and shared structure | [framer-components](../.agents/skills/framer-components/SKILL.md) | Buttons, Navbar, Footer, cards and editable systems |
| Motion, hover behavior, overlays, lightboxes, cursors, sticky behavior and advanced effects | [framer-interactions](../.agents/skills/framer-interactions/SKILL.md) | Native mechanisms, state routing and advanced patterns |
| Cross-domain reviews, diagnosis, preflight or acceptance | [framer-qa](../.agents/skills/framer-qa/SKILL.md) | Audit, regression, Pass / Fix Required / Blocked |

Route small link, copy, metadata and naming edits by the object that owns the change. Reuse the existing contract when changing a property value. Choose Layout for isolated layout diagnosis and QA for cross-domain acceptance.

For a complete website, select the primary skill for the current part. Inspect and reconcile again when the part changes.

### Bounded implementation

Identify the requested result, editable objects, protected decisions and evidence needed. Apply the [ownership rules](#multi-domain-primary-skill-precedence) without reopening approved visual direction. Follow the [live gate](../AGENTS.md#live-framer-canvas-gate) before any live inspection or edit. Respect existing authorization and use [change control](Basic/workflows/change-control.md#authorization-and-task-mode) for scope.

- **Protected layout.** Capture the approved reference and inherited properties before adapting another width. Prefer a local override. If a shared edit would change a protected part, isolate the change or hold that dependency for an owner decision. Compare affected and protected states afterwards.
- **Repetitive work.** List targets by stable identity, current value, intended value and exceptions. Include hidden variants, breakpoint overrides, nested frames and affected references where relevant. Read the scope before editing, separate already-correct items, and prove the change on one representative item per distinct pattern. Reuse that result for the batch.
- **Safe reruns.** Recheck the baseline before applying each group. If a target has changed since inspection, preserve the owner edit and report the conflict. After a timeout read back first. Compare every requested target against the expected result, reconcile exceptions and verify protected items. Repeat the comparison without writing. A completed batch must propose zero further edits. A conflicting target remains unresolved. Report changed, unchanged, excluded and unresolved counts separately.
- **Evidence.** Check pages and component definitions separately. State runtime sample size and gaps. Testing a sample cannot prove every instance works. Record the next owner and any outstanding verification without reopening the rest of the project.

### Code components

**Choose the destination for live work.** Source-only delivery stays local and needs no Lab project. For live work a named site, supplied project link or active site scope wins. For a standalone Framer build with no other destination, use Code Component Lab. The local entry is `Content_Library/Code_Component_Lab/PROJECT.md`. Use its project link, component index and maintenance workflow. If the Lab manifest is missing, follow the [local project recovery rule](../Content_Library/README.md#git-tracking-boundary) before a live Lab build. If the effect itself is unspecified, ask what the component should do.

**Respect the requested output.** Keep source-only requests local and planning or routing reviews offline. For live work, apply the [Canvas gate](../AGENTS.md#live-framer-canvas-gate). An explicit code component request authorizes the requested component work. Preserve limits on unrelated site code, paid dependencies and publishing.

For a new Framer React code component or a repair to its sizing, image fitting, Stack behavior or controls, choose [framer-components](../.agents/skills/framer-components/SKILL.md). Follow [Code component sizing](Basic/standards/website-baseline.md#code-component-sizing) before writing. A disappearing Fit instance or a Canvas and Preview mismatch calls for checking both the parent and the component before deciding which to change.

For **Lab builds and repairs**, follow the Lab manifest’s Maintenance link for property controls, dedicated pages and Home placement. Find the existing record by name, export or route and inspect the definition and all affected uses before changing anything. For a new page, apply the visual direction step below. After verification, follow “Update the project” for affected records, the index, Current Status and Recovery. Other projects use their own conventions.

Keep page-only layout and motion-only work on their existing routes below. For a cross-domain read-only review, use [framer-qa](../.agents/skills/framer-qa/SKILL.md) and the [verification cases](Basic/standards/website-baseline.md#code-component-verification). For a request to sync Lab records with owner edits in Framer, use the manifest’s “Sync owner edits” instructions. Inspect through the Canvas gate in read-only mode, then update only the requested records through repository maintenance. Keep offline documentation work on the repository maintenance route.

### Multi-domain primary-skill precedence

Before choosing a skill, check ownership of composition, reusable structure, interaction state, breakpoint changes and final QA. The most visible feature may have a different owner from the change.

- Use `framer-components` first for new, duplicated or restructured reusable components. Even for accordions, hover rows and responsive cards, settle Definition, Instance and Breakpoint responsibilities first.
- Use `framer-components` for a property change such as editing a Hover variant’s fill or adding a light variant to an existing Button. Preserve its links, events and overrides. Reuse the existing definition. A property-only repair keeps its current contract.
- Use `framer-interactions` when the existing component contract stays intact and only triggers, targets, transitions, overlays or motion change.
- Use `framer-layout-responsive` for page or section composition, stacks, grids and breakpoint transformations with no change in reusable ownership.
- Treat other relevant domains as secondary concerns. Read only the applicable references and MCP tool descriptions for those operations.

For construction of a new page, substantial section redesign, multi-page differentiation or implementation of a different layout, use `design-taste` to prepare a **Visual Direction Contract** first. Specify Preserve / Transform / Avoid, sibling-page differences, colour rhythm and the asset map. Once Ready, switch to the skill responsible for implementation.

Planning, critique, copy, links, metadata, naming and narrow breakpoint adaptations skip that contract. When implementing an owner-supplied design, record the approved choices as constraints. Only design the delegated gaps. For new pages in an existing site, compare sibling pages. A different layout must identify the visual system to preserve. Keep the contract Draft and withhold Canvas writes while an applicable decision is missing.

When `framer-components` will create or change component responsibilities, require its **Component Requirement Contract**. Require the **Visual Direction Contract** for the visual triggers above. Apply the baseline to the actual object.

Whenever width constraints are introduced, retained or changed, follow [Max-width ownership](Basic/standards/website-baseline.md#max-width-ownership). Record parent caps and their approval source in the current contract, including component work.

## 3. Change control before writing

Consult [change control](Basic/workflows/change-control.md) before writing when any of these apply.

- A long, multi-part request governs later construction.
- The same part, component, section or interaction enters another revision.
- New feedback may conflict with previous requirements, a checklist or verified state.

The verbatim checklist and approval rules for detailed construction briefs are conditional. Routine fixes, review, diagnosis and continuation of an approved part can proceed within scope.

After context compaction or interruption, reread the current `PROJECT.md`, request checklist, primary Skill, and any active Component Requirement or Visual Direction Contract. Repeat the live gate before resuming Framer work.

## 4. Verify after implementation

Use the checklist to evaluate a completed part. Follow this sequence.

```text
Complete implementation
→ Open the checklist.md route table
→ Read only the applicable section
→ Perform targeted readback and Preview where needed
→ Pass / Fix Required / Blocked
→ Batch authorized fixes and retest the affected scope
→ Synchronize authorized records and close eligible observations once per task
```

- Evaluate with [checklist.md](checklist.md) and `framer-qa`.
- For meaningful implementations or reusable failures, perform [observation closeout](../History/workflow-observations/README.md#closeout) before responding. Include implemented Partial and Blocked outcomes without waiting for a reminder.
- Apply the relevant [preflight](Basic/workflows/preflight-audit.md) checks for a completed section, page or website. A narrow repair ends with targeted verification.
- When requested, follow [template packaging](#template-packaging). A completed site does not automatically enter release review.
- Before any asset or screenshot work, check the [image workflow](Basic/workflows/image-workflow.md) for visual budget, memory residency and fallback actions.

## Template packaging

For template packaging, Marketplace readiness, release preparation or a buyer handoff, choose [framer-qa](../.agents/skills/framer-qa/SKILL.md) as the primary evaluator and follow [Template packaging](Basic/workflows/Template_Packaging.md). For routine packaging, verify the requested deliverables in §16 and close with §18. Keep [owner responsibilities](Basic/workflows/Template_Packaging.md#owner-responsibilities) separate from website QA or a delegated release review. Description-only work goes directly to [project-description](../.agents/skills/project-description/SKILL.md). Editing the shared rules goes through [knowledge-maintenance](../.agents/skills/knowledge-maintenance/SKILL.md).

## 5. Advanced Design

For advanced interactions, choose the relevant pattern in [Advanced Design](Advanced_Design/README.md). Treat project settings as examples. Use a Canonical reference first when one exists and keep Legacy documents intact.
