# Framer workflow dispatcher

Start all Framer work here. Inspect and reconcile current state, then select one primary skill. Load references and checklist sections only where needed.

## 0. Live Canvas Hard Gate

Apply the [Live Framer Canvas Gate](../AGENTS.md#live-framer-canvas-gate) to every live Framer task, including audits, continuations and work outside the Canvas. Show the Framer MCP gate receipt before proceeding. The gate remains closed if any evidence is missing. For missing tools or a stale connection, follow [MCP recovery](../Framer/Basic/workflows/Framer_MCP_Recovery.md) in the current chat and repeat the gate. Both routes use the official Framer MCP. Repository-only planning and maintenance skip the live connection.

## 1. Inspect and reconcile

Before writing, confirm the following.

1. Identify project, page, part, authorization and task mode. Follow the [authorization table](Basic/workflows/change-control.md#authorization-and-task-mode) for Audit only, Repair, Build or Publish. Audits report defects without changing Canvas.
2. Open the local project manifest using the Content Library path in [AGENTS](../AGENTS.md). Consult the linked Recovery owner when resuming work or synchronizing release records. Follow the manifest’s active pointer to the page or request contract.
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
| Motion, hover, overlays, lightboxes, cursors, sticky behavior and advanced effects | [framer-interactions](../.agents/skills/framer-interactions/SKILL.md) | Native mechanisms, state routing and advanced patterns |
| Read-only reviews, diagnosis, preflight or acceptance | [framer-qa](../.agents/skills/framer-qa/SKILL.md) | Audit, regression, Pass / Fix Required / Blocked |

Route small link, copy, metadata and naming edits by the object that owns the change. Reuse the existing contract when changing a property value. Choose Layout for isolated layout diagnosis and QA for cross-domain acceptance.

For a complete website, select the primary skill for the current part. Inspect and reconcile again when the part changes.

### Code components

**Choose the destination first.** A named site, supplied project link or active site scope wins. For a standalone Framer build with no other destination, use Code Component Lab. The local entry is `Content_Library/Code_Component_Lab/PROJECT.md`. Use its project link, component index and maintenance workflow. If the Lab manifest is missing, follow the [local project recovery rule](../Content_Library/README.md#git-tracking-boundary) before a live Lab build. If the effect itself is unspecified, ask what the component should do.

**Respect the requested output.** Keep source-only requests local and planning or routing reviews offline. For live work, apply the [Canvas gate](../AGENTS.md#live-framer-canvas-gate). An explicit code component request authorizes the requested component work. Preserve limits on unrelated site code, paid dependencies and publishing.

For a new Framer React code component or a repair to its sizing, image fitting, Stack behavior or controls, choose [framer-components](../.agents/skills/framer-components/SKILL.md). Follow [Code component sizing](Basic/standards/website-baseline.md#code-component-sizing) before writing. A disappearing Fit instance or a Canvas and Preview mismatch calls for checking both the parent and the component before deciding which to change.

For **Lab builds and repairs**, follow the manifest’s maintenance workflow for property controls, dedicated pages and Home. Omit help text below settings unless the owner explicitly requests it. Use the same Heading w Line definition for an inline component’s Home section and dedicated page. Keep the Home title separate. Reuse one page-level instance for a global effect and omit a separate Home section. Check the shared export wherever it runs. Apply the visual direction step below when creating a page, then return to the component implementation. For a **repair**, find the existing record by name, export or route and inspect the shared definition and its instances before changing anything. Follow §4 and the [implementation checklist](checklist.md).

**After every Lab change**, including page-only edits and shared settings, return to the Lab manifest’s “Update the project” link before reporting completion. Reconcile affected records, the component index, Current Status and Recovery against the verified result. Keep other projects on their own page and record conventions.

Keep page-only layout and motion-only work on their existing routes below. For a cross-domain read-only review, use [framer-qa](../.agents/skills/framer-qa/SKILL.md) and the [verification cases](Basic/standards/website-baseline.md#code-component-verification). For a request to sync Lab records with owner edits in Framer, use the manifest’s “Sync owner edits” instructions. Inspect through the Canvas gate in read-only mode, then update only the requested records through repository maintenance. Keep offline documentation work on the repository maintenance route.

### Multi-domain primary-skill precedence

Before choosing a skill, check ownership of composition, reusable structure, interaction state, breakpoint changes and final QA. The most visible feature may have a different owner from the change.

- Use `framer-components` first for new, duplicated or restructured reusable components. Even for accordions, hover rows and responsive cards, settle Definition, Instance and Breakpoint responsibilities first.
- Use `framer-interactions` when the existing component contract stays intact and only triggers, targets, transitions, overlays or motion change.
- Use `framer-layout-responsive` for page or section composition, stacks, grids and breakpoint transformations with no change in reusable ownership.
- Treat other relevant domains as secondary concerns. Read only the applicable references and MCP tool descriptions for those operations.

For a new page, substantial section redesign, multi-page differentiation or a request for a different layout, use `design-taste` to prepare a **Visual Direction Contract** first. Specify Preserve / Transform / Avoid, sibling-page differences, colour rhythm and the asset map. Once Ready, switch to the skill responsible for implementation.

Pure copy, links, metadata, naming or narrow breakpoint fixes skip that contract. For new pages in an existing site, compare sibling pages. A different layout must identify the visual system to preserve. Keep the contract Draft and withhold Canvas writes while an applicable decision is missing.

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
→ Synchronize current records and complete eligible Workflow Observation closeout
```

- Evaluate with [checklist.md](checklist.md) and `framer-qa`.
- For meaningful implementations or reusable failures, perform [observation closeout](../History/workflow-observations/README.md#closeout) before responding. Include implemented Partial and Blocked outcomes without waiting for a reminder.
- Before reporting a completed page or website, read [preflight](Basic/workflows/preflight-audit.md).
- For a Marketplace release, continue through [template packaging](#template-packaging).
- Before any asset or screenshot work, check the [image workflow](Basic/workflows/image-workflow.md) for visual budget, memory residency and fallback actions.

## Template packaging

For template packing, Marketplace readiness, release preparation or a buyer handoff, choose [framer-qa](../.agents/skills/framer-qa/SKILL.md) as the primary evaluator and follow [Template packaging](Basic/workflows/Template_Packaging.md). For routine packaging, verify the requested deliverables in §16 and close with §18. Keep [owner responsibilities](Basic/workflows/Template_Packaging.md#owner-responsibilities) separate from website QA or a delegated release review. Description-only work goes directly to [project-description](../.agents/skills/project-description/SKILL.md). Editing the shared rules goes through [knowledge-maintenance](../.agents/skills/knowledge-maintenance/SKILL.md).

## 5. Advanced Design

For advanced interactions, choose the relevant pattern in [Advanced Design](Advanced_Design/README.md). Treat project settings as examples. Use a Canonical reference first when one exists and keep Legacy documents intact.
