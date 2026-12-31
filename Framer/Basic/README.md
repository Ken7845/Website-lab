# Framer Basic reference index

This folder holds detailed standards, native patterns and execution guidance. Start with the [Framer dispatcher](../README.md). Inspect current state, select the primary skill and read the minimum relevant reference.

For additions, migrations and deduplication, use [knowledge-maintenance](../../.agents/skills/knowledge-maintenance/SKILL.md). Search for the canonical owner first and run strict validation at closeout.

[The checklist](../checklist.md) and `framer-qa` evaluate implementation. Outside an audit, defer the full checklist and preflight until the work is ready for review.

```text
Framer/Basic/
├── README.md
├── standards/   Completion, Marketplace and naming rules
├── patterns/    Native structure and interaction recipes
└── workflows/   Construction, change control, visual safety, validation and recovery
```

## Standards by responsibility

| Reference | When to use |
|---|---|
| [Website baseline](standards/website-baseline.md) | New pages or sites, scope-specific completion criteria, SEO, accessibility, CMS and delivery. Read only the relevant section for small changes. |
| [Code component sizing](standards/website-baseline.md#code-component-sizing) | Fit Content, image fit, Stack collapse, excessive Phone height, sticky spacing and Canvas versus Preview. Use the [verification cases](standards/website-baseline.md#code-component-verification) for regression checks. |
| [Marketplace guidelines](standards/marketplace-guidelines.md) | Product preparation, buyer replacement stress tests, demo, remix, licensing and handoff |
| [Layer naming](standards/layer-naming.md) | Name layers, components, variants and [Scroll Sections](standards/layer-naming.md#scroll-section-naming). Check target IDs and dependencies before batch edits. |

## Patterns by structure

| Reference | When to use |
|---|---|
| [Pattern recipes](patterns/pattern-recipes.md) | Choose the native owner among Relative Overlay, Lightbox, Fixed Overlay, Variant, Property or CMS |
| [Buttons](patterns/buttons.md) | Fit / Fit sizing, padding ownership, link boundaries and Small or Hover variants |
| [Navbar and Footer](patterns/navbar-footer.md) | Shell, Navbar, Menu and Row ownership, properties, nested events, static and CMS dropdowns, Tablet and Phone drawers. Follow project examples only as needed. |
| [Motion design](patterns/motion-design.md) | Motion, hover, overlay, lightbox and row states. Read the relevant pattern section. |
| [Advanced Design](../Advanced_Design/README.md) | Select one canonical pattern when the request matches an advanced native component or interaction |

## Workflows by risk

| Reference | When to use |
|---|---|
| [Change control](workflows/change-control.md) | Before writing on a detailed construction brief, a later revision or conflicting requirements |
| [Build checklist](workflows/build-checklist.md) | New sections, pages, websites and multi-part sequencing. Skip for isolated naming or link repairs. |
| [Efficient operations](workflows/token-saving.md) | Targeted inspection, Definition / Instance / Breakpoint ownership, batch edits, width chains and recovery |
| [Image workflow](workflows/image-workflow.md) | **Before selecting, reusing, uploading, placing, cropping or viewing assets or capturing Canvas or Preview.** Review narrative roles, repetition, budget, memory, contact sheets and failure recovery. |
| [In-template guides](workflows/Template_Guides.md) | Build or check the Design System and Getting Started boards. Include project skills and a walkthrough only for an Agent Template. |
| [Template packaging](workflows/Template_Packaging.md) | Prepare template deliverables and records, including the [shared draw.io sitemap](workflows/Template_Packaging.md#shared-drawio-sitemap) for full packages. Separate agent checks from owner release work. |
| [Preflight](workflows/preflight-audit.md) | Page and website checks after implementation and delivery reporting |

For live project access, follow the [Live Framer Canvas Gate](../../AGENTS.md#live-framer-canvas-gate). If tools are missing or stale, use [MCP recovery](../../Framer/Basic/workflows/Framer_MCP_Recovery.md).

## References after skill selection

| Decision | Skill selected by the dispatcher | Minimum references |
|---|---|---|
| Brand, narrative, direction and reference interpretation | `design-taste` | PROJECT, brand and relevant Inspiration. Add baseline sections as needed. |
| Composition, stack, grid, responsive layout and width | `framer-layout-responsive` | Baseline layout and responsive sections, width chain and image workflow if applicable |
| Styles, components, variants, properties, CMS and shared shell | `framer-components` | Recipes, relevant Button or Navbar reference, naming and baseline component requirements |
| Motion, hover, overlay, lightbox, cursor and sticky behavior | `framer-interactions` | Recipes and relevant motion section. Follow the advanced index only for a matching effect. |
| Audit, diagnosis, preflight or acceptance | `framer-qa` | Applicable checklist sections, preflight and Marketplace when relevant |

Use the image workflow for both narrative selection and placement. Keep the primary skill selected by the dispatcher.

Use the [dispatcher’s precedence rules](../README.md#multi-domain-primary-skill-precedence) to determine when visual direction must precede implementation.

## Evaluation after implementation

After completing a section, component, variant, image batch, interaction, breakpoint, Navbar, Footer, page or other defined part, verify it as follows.

```text
Open the ../checklist.md route table
→ Read only the section for the current part
→ Perform targeted readback and Preview where needed
→ Pass / Fix Required / Blocked
→ Batch similar authorized repairs
→ Retest only the affected scope
```

Page and website reports identify the scope, verified widths, evidence method, missing or blocked items and justified exceptions. Leave unrelated references unloaded.
