---
name: design-taste
description: "Critique a supplied screen or establish delegated visual direction for marketing, portfolio and editorial sites. Use for design reviews, creative exploration, redesigns, composition and visual differentiation. Preserve owner decisions. Skip planning or visitor copy alone, mechanical Framer edits and technical QA."
---

# Design Taste

Use design judgment as a context-sensitive lens, not as a replacement design system.

## Authority order

For live Framer inspection, first follow the [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate). A review of supplied references alone makes no claim about the live project.

Apply this order whenever sources disagree:

Apply [AGENTS authority by question](../../../AGENTS.md#authority-by-question): user authorization governs allowed change; approved direction governs intent; targeted current implementation proves existence; approved sources govern facts; platform hard constraints govern feasibility. Inspiration and history do not override these authorities.

Existing approved choices may legitimately include Inter, a custom cursor, a fixed light editorial system, or a deliberate dark transition. Never overturn them merely because a generic preference in the archived source says otherwise.

## Essential design rule

Let the title and the work speak for themselves. Apply this to every page, section, component, state and editor guide. Omit decorative eyebrows, chips, numbered kickers, redundant subtitles and small sentences that repeat the title, describe the layout or explain a design choice.

Before adding a line, ask what the reader would lose without it. Keep distinct facts, useful actions, field labels, warnings, accessibility text and necessary instructions. If removing the line changes nothing for the reader, leave it out. Resolve the spacing in the layout. Preserve approved content outside the requested edit scope.

Check before drafting and again in the rendered design. The archived reference’s eyebrow limits never justify adding one.

## Design read

For a supplied screenshot, describe the visible hierarchy, contrast, content and intent. Prioritize recommendations. Mark other widths, hidden states, code and runtime behavior unverified. A critique ends with feedback. A [plan or copy request](../../../Content_Library/README.md#site-plan-and-visitor-copy) uses project sources. Neither task opens a build contract or a live connection by itself.

Before proposing a direction:

1. Identify page kind, audience, conversion goal, brand assets, reference signals, and quiet constraints.
2. Classify the task as greenfield, preserve-mode redesign, or approved overhaul.
3. Before implementing a design change on an existing site, inspect the actual scope. For a critique based on supplied evidence, limit recommendations to what is visible. Extract its typography, palette, spacing rhythm, image behavior, recurring compositions, interaction language, and intentional exceptions.
4. State one short design read. Do not force numeric dials when the existing project already provides a clearer language; use dials only as a discussion aid.
5. Separate hard constraints from design guidance. Accessibility, truthful content, valid interaction, and explicit scope are hard constraints. Editorial, restrained, asymmetric, cinematic, playful, or minimal are guidance that must be interpreted in context.

If a request changes only Desktop, protect Tablet and Phone and check for inherited effects. When responsive design is also delegated, adapt each width to content priority, available space, touch use and established patterns.

## Existing-project audit

Before creating or replacing a section:

- Inspect the page and shared components for the same function or CTA intent.
- Decide explicitly: `Add`, `Reuse`, `Modify`, or `No-op`.
- Reconcile documentation against the implementation; the current implementation wins when historical notes disagree.
- Preserve signature patterns unless the user approves a new direction.
- Prefer the smallest coherent change that improves the page as a whole, not a literal patch to one symptom.

## Compile a Visual Direction Contract

For construction of a new page, substantial section redesign, differentiation across pages or implementation of a different layout, compile the visual decisions before writing. Treat owner-supplied design as the approved direction. Exercise creative judgment over delegated decisions. Mechanical copy, link, metadata, naming, or narrow breakpoint fixes do not require this contract.

If a request Checklist exists, persist one `## Visual Direction Contract` there. Otherwise keep the contract in the working response unless project change control requires a file. Use exactly these columns and concerns:

| Concern | Decision / N/A reason | Owner | Governing source | Structural proof | Visual proof |
|---|---|---|---|---|---|
| Design Read |  |  |  |  |  |
| Preserve |  |  |  |  |  |
| Transform |  |  |  |  |  |
| Avoid |  |  |  |  |  |
| Sibling-page delta |  |  |  |  |  |
| Section composition |  |  |  |  |  |
| Colour rhythm |  |  |  |  |  |
| Asset map |  |  |  |  |  |
| Responsive transformation |  |  |  |  |  |
| Completion evidence |  |  |  |  |  |

Declare `Contract status: Draft`, then change it to `Ready` only when every owner, source and planned proof is concrete. Markdown sources must target `path.md#heading`; a numbered user requirement or current Canvas evidence is also valid.

For coherent difference, preserve the approved typography, palette roles, geometry, spacing logic, image treatment and interaction character unless the user changes them. Transform topology, proportion, alignment, density, media sequence or hierarchy because the content needs it. A layout is not acceptable merely because it differs: unrelated colors, arbitrary cards, decorative noise or foreign spacing do not satisfy the contract.

For an existing multi-page project, compare the target with relevant sibling pages and judge layout repetition as a site-level distribution, not a uniqueness test for every Section. Name intentional similarities from the shared system and distinguish **functionally justified reuse** from accidental copying:

- Shared navigation, footer, form, Contact, CTA and other utility patterns may reuse the same layout when consistency supports the same job. Repeated content systems may also share a family when their hierarchy is genuinely equivalent.
- A layout family may recur within a page or across sibling pages, but avoid long mechanical sequences and **site-wide layout monoculture**. Do not give every sibling page the same Hero or the same complete Section/layout-family sequence merely by swapping text and images.
- Use page roles to choose the distribution; do not enforce a novelty quota. For example, four Hero families across an eight-page site can be a reasonable plan, but it is neither a minimum nor a universal formula.
- Preserve a repeated Contact layout when its function is unchanged, while adapting its title, copy and imagery to the page's actual context. Different content alone is not sufficient when the page hierarchy or narrative purpose calls for a different composition.

Apply [image-workflow.md](../../../Framer/Basic/workflows/image-workflow.md) before selecting or reusing assets. Treat every image as a **content-relative image role**, not interchangeable decoration: understand what the image communicates, assign it to the Section whose narrative it supports, preserve its meaningful subject through cropping, and document a real reason for cross-page reuse. A new title or layout never makes an unrelated image appropriate.

Use [Contract lifecycle](../../../Framer/Basic/workflows/change-control.md#contract-lifecycle) for applicability, separate authorization, implementation and verification states, and scoped evidence links.

Before implementation, emit: `Visual contract receipt: direction complete / preserved system named / sibling delta defined / assets assigned / proof planned`. Missing evidence keeps the contract `Draft`; a genuine direction conflict requires user confirmation.

## Anti-default judgment

- Avoid automatic AI-purple gradients, generic glass panels, centered dark-mesh heroes, equal three-card rows, decorative micro-labels, fake metrics, filler testimonials, and motion with no communicative purpose.
- Do not convert these cautions into universal bans. A pattern is valid when brand context, content, and the existing system justify it.
- Build a coherent page- and site-level distribution of layout families through narrative needs, not novelty quotas or forced one-off Sections.
- Let real content and images determine density and hierarchy; never invent operational facts or fake precision to make a layout feel complete.
- Motivate motion through hierarchy, storytelling, feedback, or state change.

## Universal requirements

These do not yield to taste:

- Maintain readable contrast, keyboard access, visible focus, semantic order, truthful content, and reduced-motion alternatives.
- Do not hide required information behind hover-only behavior on touch devices.
- Do not introduce paid dependencies, Custom Code, destructive content changes, or scope expansion without approval.

## Load references only when needed

- For anti-template patterns and copy/visual tells, read [references/anti-slop-rules.md](references/anti-slop-rules.md), then only the named sections of the archive.
- For React, Next.js, Tailwind, design-system packages, dark-mode implementation, or browser performance, read [references/frontend-implementation.md](references/frontend-implementation.md).
- For Motion, GSAP, scroll choreography, and web animation code, read [references/motion-reference.md](references/motion-reference.md).
- The untouched upstream source is [references/original-design-taste.md](references/original-design-taste.md). It is provenance, not an always-loaded rulebook. Never preload it in full for ordinary Framer work.

For Framer implementation, switch to the one primary Framer Skill matching the work. Return to design-taste only when visual judgment or direction is actually at issue.
