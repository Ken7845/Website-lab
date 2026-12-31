# Framer Marketplace standards

Use the [packaging workflow](../workflows/Template_Packaging.md) for sequence, authorization and reporting. This is the owner’s release reference. Use these checks as agent tasks only when separately delegated. Start with the [website baseline](website-baseline.md). Keep shared checks there and use the table below to find template-specific risks.

## Quality review

Framer's [Template best practices](https://www.framer.com/help/articles/template-best-practices/) are recommendations. Website_Lab uses the following review questions internally. Source check on 2026-12-13. At release, revisit the official pages and date the check in the project evidence. Update this mapping if guidance changes.

| Framer topic | What to verify in the release candidate |
|---|---|
| Originality | Identify the buyer, their task and the distinct design or workflow. Check the source of any reused work. |
| Design | Compare hierarchy, contrast, shared styles and error recovery across pages. Check the custom 404 and its return path. |
| Layout | Inspect reusable layouts, stacks, grids and height behavior for overflow after edits. |
| Text | Proofread real demo content and font choices. Check wrapping, legibility and missing or placeholder text. |
| Responsive | Resize continuously through breakpoints. Try narrow and wide screens, long labels and changed crops. |
| Links | Exercise menus, CTAs, active states, external links and applicable email or phone actions. |
| CMS | Trace a record from list to detail. Check field names, slugs, sorting, missing values and unused drafts. |
| Code | Inventory overrides, components, dependencies and embeds. Confirm their purpose, compatibility, maintenance and replacement path. |
| Effects | Check scroll, touch, keyboard and reduced motion. Navigation and content must remain usable if effects fail. |
| Assets | Check folders, names, duplicates, unused material and external component versions. Flag cleanup before removal. |
| Tags | Inspect rendered landmarks, headings, paragraphs and image alternatives. Distinguish decorative from informative images. |
| Accessibility | Review individual titles and descriptions, contrast, focus order, controls and form labels. |
| Performance | Review Framer diagnostics, media sizes and observed loading or animation issues on representative devices. |
| Copyright | Check distribution rights for each included asset and third-party dependency. Keep evidence of any client consent. |
| Marketplace | Compare copy and media with the delivered build. Explain setup, limitations and optional services. Use a representative custom cover for video. |
| Support | Confirm the support channel, refund information and maintenance plan. Remove unrelated promotions from buyer materials. |

Use the [preflight paths](../workflows/preflight-audit.md#9-targeted-preview-paths) for evidence and [Framer Academy's preparation advice](https://www.framer.com/academy/lessons/get-your-template-ready) for clean remix testing.

## 1. Template positioning

- Define the target industry, buyer and use case.
- Avoid generic positioning such as “Modern Business Website”.
- Default content should feel like a real brand. Avoid a component showcase.
- Include at least one distinctive, memorable visual element.

## 2. Buyer value

Buyers should be able to do the following.

- Quickly locate the brand, Styles, Navbar, Footer, Buttons and content entry points.
- Replace fonts, colors and images and add their final content without redesigning the site.
- Replace content through Properties, CMS or Fill without having to navigate a maze of Variants.
- Keep layouts stable when content grows or image proportions change.

## 3. Productization

- Use Components, Variants, Properties and CMS to reduce editing effort. Avoid adding layers of complexity.
- Name Variants by state and structure.
- Flag test components, unused fields and styles, and default layer names. Confirm actual usage before any authorized cleanup. Deletion requires separate authorization.
- Document the few necessary exceptions.
- Provide brief editing instructions.

## 4. CMS

Prefer CMS when buyers frequently add, remove or reorder content such as Menu Items, Projects, Gallery, Reviews, Team and Articles.

Check the following for acceptance.

- Fields have clear names.
- Default content is complete.
- Categories and sorting are easy to understand.
- No test fields or unused entries remain.
- Long titles, varied image proportions and missing optional fields leave the layout intact.
- Editing instructions tell buyers where to make changes.

When packaging with an agent, follow [agent responsibilities](../workflows/Template_Packaging.md#agent-responsibilities). The [additional Framer Agent Template checks](../workflows/Template_Guides.md#optional-framer-agent-template) apply only to that product type.

## Release inventory

**Submission fields.** Check the current [publishing instructions](https://www.framer.com/help/articles/how-to-publish-a-template/) and composer. As checked on 2026-12-13, prepare the name, byline, description, images, categories, styles, features, preview URL and remix URL. Include payment settings for paid templates. Verify eligibility and the next submission slot. Both the account and creator profile must be at least seven days old, and new listings are limited to one per seven days. Updates are separate. Submission can make a listing public immediately.

**Links.** Follow the [live preview instructions](https://www.framer.com/help/articles/adding-a-live-preview-for-your-products/). Supply a published Framer domain from the submitted project. An editor preview cannot serve as the public demo. Confirm the remix opens the intended version with no private contacts, secrets or test links.

**Buyer materials.** Include one sentence on audience and use, a representative cover, desktop and phone screenshots, a short editing guide and a demo-content disclosure. Explain setup, dependencies, required accounts, costs and limitations. Confirm pricing, support and any refund terms with an approved source before promising them.

**Rights.** Compare the [Community terms](https://www.framer.com/legal/community-terms) with the grant for each image, font, icon, component and other dependency. Record source, license, redistribution scope, attribution and any restrictions. A source filename or permission to display an asset does not establish permission to include it in a remix.

## 6. Marketplace scoring

### Design Index

- Brand recognition
- Composition and hierarchy
- Typography and color
- Image strategy
- Content storytelling
- Motion quality

### Template Completeness

- Page/content completeness
- Responsive stability
- Components/Variants/Styles
- CMS/content expansion
- SEO and semantics
- Accessibility
- Conversion links
- Performance
- Delivery materials

Interpret the scores as follows.

- 90–100 indicates a strong internal assessment. Release still depends on the evidence below.
- 80–89 indicates high quality with a little work remaining before release.
- 70–79 indicates good visuals or structure with incomplete product preparation.
- 60–69 is suitable for display but falls short of a mature template ready for delivery.
- Below 60 requires reworking the core structure or design direction.

A high design score cannot compensate for poor editability, poor accessibility or missing release materials.

## 7. Marketplace Done

Use the [package outcome](../workflows/Template_Packaging.md#record-the-outcome) to confirm website quality, editability, deliverables and distribution. Scores are optional internal diagnostics. Only an evidenced pass across applicable release checks supports a readiness claim.
