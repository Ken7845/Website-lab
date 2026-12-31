# In-template guides

Use during [template packaging](Template_Packaging.md) for the design reference and the buyer's first edits. For a study or audit, compare available evidence and report gaps. For an authorized build, the agent creates or updates the guides inside the target Framer project. A repository note alone leaves delivery unverified.

## Locate the guides

Inventory Design Pages, shared layouts, components, styles, CMS fields and controls. Reuse existing pages even if their names differ. Keep **Design System** and **Getting Started** on separate editor-only [Design Pages](https://www.framer.com/help/articles/how-to-use-pages/). Keep them out of web routes, sitemaps and public navigation. Never place private credentials in a remix.

## Home side cards

Include two editable cards in every Framer template package. Place **Need Help?** above **More Templates** beside the Home desktop breakpoint, normally on its left. Keep both as free-standing frames on the Home canvas outside every breakpoint, with enough space for the editor labels. Reuse existing cards and preserve manual edits. Keep them out of the site layout, navigation and public routes.

- **Need Help?** Offer setup support and link the visible email address to `mailto:hello@kenstudio.co`.
- **More Templates** Invite buyers to explore Ken Studio’s templates and components. Link the visible website address to `https://kenstudio.co`.

Use the current website’s typography, colors, spacing, corner radii, dividers and link or button treatment. Inspect Home and reuse its text presets, color styles and suitable components. A reference template establishes the two cards’ purpose and placement. Derive their appearance from the site being packaged. Use project-specific destinations if the owner supplies them.

## Design System

Use five top-aligned, independently editable boards in one row. This is the Website_Lab packaging standard. Reuse the structure across projects. Derive the typography, palette, spacing, geometry, dividers and examples from representative pages on the current template’s Canvas. A reference template supplies no default font, board dimensions, demo copy or assets.

Give each board **one title and no subtitle**. Start the examples immediately below it. Apply the [essential design rule](../../../.agents/skills/design-taste/SKILL.md#essential-design-rule) inside the boards too. Place a short label or instruction beside an example only when it identifies a control, value, effect of an edit or other information the example cannot show by itself.

| Board | Use from this template |
|---|---|
| Typography | Linked text presets, real sample copy and responsive sizes. Show any distinctive text treatment in use. Check heading semantics separately. |
| Colors | Linked swatches and real foreground/background pairs. Include theme differences only where supported. |
| Layout And Spacing | Compare a representative composition across the actual breakpoints. Show content widths, margins and gaps at their real values. Identify scaled diagrams. |
| Components | Insert linked instances from the current Canvas. Show useful variants and states side by side. Identify the shared source, local controls, links, breakpoint overrides and motion triggers or fallbacks where relevant. |
| Photography | Show actual media, proportions, crops and replacement controls. For a template led by illustration, video or another medium, adapt this fifth board and its title to that medium. |

Inspect the source definitions before inserting examples. Preserve style links, component references and shared defaults. If a CMS binding or active form cannot be safely demonstrated in the guide, use a linked example with local sample data or an explicitly labeled static reference. Keep real instances for the editable parts. Never recreate an available component as a drawing or screenshot. Flag a missing source instead of inventing one.

Keep setup, publishing, favicon and social artwork instructions in Getting Started. Identify replacement paths and rights caveats where relevant. Illustrations do not configure site settings. Leave image selection and uploads to the owner unless specifically delegated. Follow the [layer naming rules](../standards/layer-naming.md#packaging-review) throughout.

## Getting Started

Use a row of separate top-aligned, editable topic frames on the existing Getting Started Design Page. Use the reference for the section structure. Match the current website’s typography, colors, spacing, dividers and corner treatment unless the user requests a different visual direction. Inspect representative pages and Design System first. Link the existing text and color styles locally without changing their shared definitions. Keep the topic widths consistent and instructions concise. Give each frame a meaningful name, generous internal spacing and its own height. Keep text readable at normal editing zoom. Avoid a single long checklist or a flattened screenshot of text.

Start with a useful first edit. Use real paths and controls from this project, then explain the result and how to recover if it differs. Group related tasks such as basics, CMS, shared components, specific effects, contact, site settings and publishing. Replace irrelevant sections with project-specific ones. Explain how buyers can perform tasks without making those changes to the source template.

Every template package must include an editable **Why Upgrade Your Site?** section in Getting Started. Put it in the custom domain topic before publishing. Reuse an existing plan or domain topic when available. Match the template’s visual style and follow this order:

1. **Choosing a plan** — Explain when a buyer needs a paid Framer Site Plan.
2. **Why Upgrade Your Site?** — Cover custom domains, removing Framer branding, bandwidth and hosting, forms, analytics and team access. Check [current plan details](https://www.framer.com/pricing/) and distinguish included features from plan limits, paid seats and add-ons. Avoid fixed prices or promises of faster hosting without evidence.
3. **Plans screenshot** — Leave an editable `Screenshots → Image 1` space directly below the benefits for the owner.
4. **How to upgrade** — Give the current [Site Settings → Plans](https://www.framer.com/help/articles/upgrade-your-framer-plan/) steps, then [connect a domain](https://www.framer.com/help/articles/how-to-connect-a-custom-domain/) through Hosting → Domains. Explain where to enter Framer’s DNS records, how to check the connection and when to republish. Leave billing, DNS and publishing to the buyer.

For each useful illustration, reserve an empty frame directly below the relevant instructions. Follow the [design-page naming rules](../standards/layer-naming.md#packaging-review) for the task stack and numbered image frames. Let it accept a future image without covering text. Leave it unfilled with media. The owner supplies and uploads guide images. Keep instructions usable without them and follow the [image workflow](image-workflow.md) for scoped visual verification.

**Example — Replace a series cover**

Open CMS → Work → the series → Cover Image. Replace the photograph and review its alternative text. Check the index and detail. The story and gallery order should stay the same. If the previous cover remains, check the record and field binding before editing the shared card.

## Optional Framer Agent Template

An agent can package any template. The owner handles the following extra release checks unless explicitly delegated. They apply only when the intended product is a [Framer Agent Template](https://www.framer.com/help/articles/how-to-create-an-agent-template/). Recheck the current instructions at release.

- Confirm shared page layout coverage and a complete board with named color and type styles, every component and variant, example sections and usage notes.
- Inventory project skills shipped with the remix. For each, record the command, trigger, observed references, allowed changes, protected values and expected result. Use the [Framer Academy design system lesson](https://www.framer.com/academy/lessons/framer-design-system-skill) for project-specific instructions. Repository skills and sample prompts do not count as installed Framer skills.
- In an authorized disposable remix, request a page absent from the original. Check layout, tokens, components, spacing, voice and phone behavior. Run each advertised task with representative data. Narrow unclear instructions and repeat failed cases.
- Prepare a short buyer walkthrough of the board, a skill and one or two requests with their results. Confirm the actual recording and composer requirements. Do not claim this designation or submit without approval.

**Example request for a buyer** — “In the selected series, move the last photograph to the beginning. Keep the cover, slug and story unchanged. Show the resulting order and leave the site unpublished.” Include only requests supported by the actual project.

## Acceptance

- Check the [Home side cards](#home-side-cards) against the current website. Verify one of each outside all breakpoints, legible copy, distinct email and website links, and unchanged web breakpoints.
- Verify the two editor-only guide locations and unchanged public routes. For a full Design System pass, check all five boards in order, every nested stack name and each title-only header.
- Compare the rendered boards with the current site. Read back linked styles and component sources, variants and overrides. Repair detached examples within scope. Check that labels still match the current controls and images.
- Review the full arrangement and individual examples for legibility, clipping, unnecessary copy and gaps left by removed text. Check editable instructions and named screenshot spaces. Preserve approved copy and owner images during a style revision.
- Verify that Getting Started contains one visible **Why Upgrade Your Site?** heading, current benefits, a Plans screenshot space and upgrade, domain and DNS instructions. Add missing guidance within authorized guide edits. For a review or preparation only, report the gap or supply proposed text.
- Record locations, checks and gaps in the existing package outcome. Distinguish Canvas evidence from verified Preview behavior. A local draft alone cannot establish a live edit.

The owner adds screenshots, tests a manual edit in a clean remix and evaluates the buyer experience. These steps do not block the agent’s guide text and layout. Refresh only the affected instructions after a change. See the [reference study](../../../Inspiration/portfolio/Template_Packaging_Examples.md) for alternatives.
