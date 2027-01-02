---
name: framer-components
description: "Compile, design, inspect, or repair native Framer components and React code components. Cover Fit Content, image sizing, Stack behavior, Canvas and Preview consistency, Definitions, Variants, Properties, Instances, Styles, CMS, shared systems, and component-owned sizing. Use when creating, duplicating or restructuring a reusable component, including interactive rows and responsive cards. This skill takes precedence while component ownership is being established. For live Canvas work, complete the official Framer MCP Canvas Gate. Do not use for page-composition-only, established-component motion-only, or final-audit work."
---

# Framer Components

Build reusable systems only where reuse or state actually exists.

## Platform gate

Use the [Framer dispatcher](../../../Framer/README.md#2-choose-one-primary-repo-skill) to confirm task mode and primary ownership. For live reads or writes, follow the canonical [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate). The gate remains closed if required evidence is missing. Show the Framer MCP gate receipt before implementation. This Skill guides project work. For source-only or repository-only work, skip live inspection, Canvas changes and project closeout. Apply the relevant sizing rules and local checks. State verification limits in the requested format. For code-only delivery, use a short source comment if a caveat is needed.

## Inspect before creating

1. Read the current project manifest for a named project. For live work inspect the component list, target page instances and affected breakpoints. For source-only requests, work locally and respect the requested output format. Do not imply Canvas or Preview verification.
2. Search for the same function, CTA intent, or shared shell before creating a component. Decide `Reuse`, `Extend`, `Repair`, `Create`, or `No-op`.
3. Inspect all three layers before diagnosing:

```text
Component Definition
→ Page Instance
→ Breakpoint Override
```

4. For repeated revisions, apply the short constraint lock in [change-control.md](../../../Framer/Basic/workflows/change-control.md).

## Code components

For a build or repair, confirm the [code component destination and scope](../../../Framer/README.md#code-components). Follow the chosen project's manifest for demo placement, responsive settings and records. When a request explicitly asks for a code component, use that authorization for the requested export. Check for an equivalent component and keep existing instance overrides.

For React code components, read [Code component sizing](../../../Framer/Basic/standards/website-baseline.md#code-component-sizing) before writing. Trace the parent Stack, instance Size and overrides to the shared export and rendered root. Put the supported axes, source of intrinsic size and applicable [verification cases](../../../Framer/Basic/standards/website-baseline.md#code-component-verification) in the existing contract. Check the still layout before adding motion. For repairs, compare the failing case with a working one and fix the layer that owns the difference.

## Compile a Component Requirement Contract

Before the first Canvas write that creates, duplicates, or changes a reusable Component's ownership, compile this contract from current Canvas evidence plus only the relevant routed rules. Reading a long Baseline is not proof that a rule was applied.

Use `rg -n` to locate the applicable headings rather than loading whole references. Fill every row with a concrete decision or `N/A — <reason>`; no blank cell is allowed. `Governing source` must identify a targeted `path.md#heading`, a numbered user requirement, current Canvas evidence, or a reasoned `N/A`; a bare filename or the word “Baseline” is not a usable rule link.

| Concern | Decision / N/A reason | Owner | Governing source | Readback proof | Preview proof |
|---|---|---|---|---|---|
| Section background / vertical rhythm |  |  |  |  |  |
| Available width / placement |  |  |  |  |  |
| Visible boundary / border / surface |  |  |  |  |  |
| Internal padding / hit area |  |  |  |  |  |
| Readable max-width |  |  |  |  |  |
| Editable content / Properties |  |  |  |  |  |
| States / routes |  |  |  |  |  |
| Breakpoint contract |  |  |  |  |  |
| Accessibility / touch / focus |  |  |  |  |  |
| Evidence sample |  |  |  |  |  |

For `Available width / placement` and `Readable max-width`, first read [Max-width ownership](../../../Framer/Basic/standards/website-baseline.md#max-width-ownership). Name the structural parent role, its width and max-width (including `None`), the local constraint owner and any approved exception. An internal wrapper carrying several peer regions remains a structural parent. Existing caps and platform/lint suggestions do not authorize them; a contract that preserves an unapproved parent cap is not Ready.

Use [Contract lifecycle](../../../Framer/Basic/workflows/change-control.md#contract-lifecycle) for applicability, separate authorization, implementation and verification states, and scoped evidence links.

Set `Contract status: Ready` only after all owner decisions and planned proof paths are complete. If a request Checklist exists, persist the table there under `## Component Requirement Contract`; otherwise keep the compact contract in working state. Do not create another repository file merely for the contract.

Before implementation, show one concise **Component contract receipt**: `owners complete / N/A reasoned / readback planned / preview planned`. Any missing field keeps the write gate closed; do not substitute a generic claim that the Baseline was read.

## Assign responsibility

- Use a normal Frame for one-off structure.
- Use Component Properties for content and buyer-editable values: text, image, Alt, link, label, visibility, and controlled slots.
- Use Variants for real structural or behavioral states: breakpoint composition, open/closed, selected, loading, or error.
- Use CMS for genuinely repeating and independently managed collections, not merely because seven items exist.
- Keep page instances responsible for content and available width; keep the component root responsible for its internal layout contract.
- Do not create content Variants for each record.
- Do not componentize a one-off section merely to increase component count.

## Preserve behavior and editability

- Reuse existing Color Style, Button, icon and navigation systems. Never bind text layers inside a reusable component to a shared `Text Style` preset because Framer's Text Style breakpoints do not switch inside component variants; instead set explicit font, weight, size, tracking, line height and color matching the project's Text Style per device variant per [Component text contract across three devices](../../../Framer/Basic/standards/website-baseline.md#component-text-contract-across-three-devices). Keep using Text Style presets normally on page text outside components. For an approved white Button, first find the equivalent variant. If missing, extend the existing definition and preserve properties, links, event routes and overrides. Changing a Hover fill is a property repair. Changing its trigger or timing follows [interaction precedence](../../../Framer/README.md#multi-domain-primary-skill-precedence).
- Keep Button visual padding and hit area inside the Button Component; keep the outer page Stack responsible for placement and available width.
- Bind trigger and target explicitly. Recheck every `SET_VARIANT`, Link Property, Overlay target, scroll target, and breakpoint route after renaming or duplicating.
- Preserve `scrollTargetEnabled` and real `elementId` contracts when names change.
- A Phone variant must not inherit Desktop hover/click behavior blindly.
- Prefer native Framer Components, Variants, Properties, Styles, Layout Templates, CMS, Effects, and Overlays. Check existing authorization before adding Custom Code or paid dependencies. Obtain approval for additions outside that scope.

## Implement in one layer at a time

1. Where a new contract applies, implement the `Ready` decisions in ownership order. For property-only work, follow the existing contract.
2. Fix a shared defect at its definition when the affected scope is authorized. For an isolated request, protect unaffected uses and choose a local override where appropriate.
3. Fix Page Instance content/width only when the definition is correct.
4. Fix a Breakpoint Override only when the difference is intentionally breakpoint-specific.
5. For [repeated edits](../../../Framer/README.md#bounded-implementation), compare structural values for every affected instance and override. Follow [evidence selection](../../../Framer/Basic/workflows/image-workflow.md#evidence-selection). For unchanged appearance and behavior, verify properties and dependencies without screenshots. For visual review, sample first, middle and last uses across distinct states. Test relevant behavior in context and report coverage limits.
6. Replace planned proof with scoped evidence under [Contract lifecycle](../../../Framer/Basic/workflows/change-control.md#contract-lifecycle). Record `Fix Required` for a reproduced defect and `Blocked` for missing required evidence. Use `Pass` only when all applicable checks are verified.
7. Invoke `framer-qa` after the system is implemented; do not preload the entire QA checklist. Before the final response, complete [observation closeout](../../../History/workflow-observations/README.md#closeout) once per eligible task, including implemented Partial or Blocked outcomes.

## Conditional references

- Component/Property/Variant decision table: [pattern-recipes.md](../../../Framer/Basic/patterns/pattern-recipes.md)
- Button ownership and Small Variants: [buttons.md](../../../Framer/Basic/patterns/buttons.md)
- Shared shell and drawer/overlay patterns: [navbar-footer.md](../../../Framer/Basic/patterns/navbar-footer.md)
- Naming only when creating or renaming layers: [layer-naming.md](../../../Framer/Basic/standards/layer-naming.md)
- Targeted reads, instance overrides, and width chains: selected sections of [token-saving.md](../../../Framer/Basic/workflows/token-saving.md)
- A specific advanced component: choose exactly one entry from [Advanced_Design/README.md](../../../Framer/Advanced_Design/README.md)
- Marketplace editability/replacement tests: [marketplace-guidelines.md](../../../Framer/Basic/standards/marketplace-guidelines.md)
