# Framer Preflight Audit

Run this audit before reporting a Section, Page, or Website complete. Look for structural omissions and leave successful page designs intact.

## Review Principles

- Begin with structured checks. For visual changes, inspect the current Canvas or a targeted screenshot. Use Preview for behavior when required by [evidence selection](image-workflow.md#evidence-selection). Skip screenshots when a nonvisual edit leaves appearance unchanged.
- Check only the current scope and its shared dependencies.
- In Audit only, report defects without repair or persistent changes. In Repair, batch authorized fixes by cause and recheck affected paths. Evaluate warnings against design intent and resolve new errors within scope.
- Report Pass, Fix Required or Blocked with supporting evidence.

- Match the review to risk. Rely primarily on structural readback for Rename, copy, Link, and Property changes. For static visuals, layout, and breakpoints, the Agent directly reviews the target canvas or screenshot alongside readback of the target nodes. For advanced motion, Cursor, Hover, and Variant components, verify the event graph, targets, states, and dimensions first, then follow [Evidence selection](image-workflow.md#evidence-selection) to check the necessary runtime paths. If a path is unavailable, you may request focused user confirmation. Leave unverified portions Blocked.
- Avoid duplicating full-page screenshots, node screenshots, browser screenshots, and original image inspections to reach the same conclusion. Stop as soon as one authoritative piece of evidence suffices.
- Keep a Component / Section review within its scope. For shared dependencies, check only affected instances.

## 1. Content and Facts

- [ ] No Lorem Ipsum or unexplained placeholder copy.
- [ ] Addresses, prices, opening hours, and contact details match `PROJECT.md`.
- [ ] Draft, Demo, and Missing content have not been mistaken for Approved content.
- [ ] Fictional brands retain their Demo declaration.

## 2. Page Semantics

Check every page.

- [ ] Unique Page Title.
- [ ] Distinct Meta Description.
- [ ] Only one primary h1.
- [ ] The h2/h3 hierarchy reflects the relationships between content.
- [ ] The favicon and Open Graph are configured.
- [ ] Page paths are clear and production navigation links to no Draft pages.

### Template SEO

For routine [template packaging](Template_Packaging.md#agent-responsibilities), check the non-image draft values in steps 1–3, the heading and link configuration in step 4 and saved values in step 5. Use a few existing records for a text substitution check. Distinguish this from a live rendering test. Image selection, uploads, cropping, site artwork, interaction paths, device checks and the final published audit belong to the owner. They do not block draft SEO. The complete procedure below is available for a separately requested SEO audit. Keep the [site baseline](../standards/website-baseline.md#8-seo-and-page-semantics) and the approved content as the source of truth. Layer names, heading tags, browser titles and Marketplace descriptions serve different readers. Renaming a stack does not configure SEO.

**The agent owns image alt text in draft SEO.** Inventory the actual placements on pages, in component defaults and variant overrides, and in CMS covers, stories and galleries. Inspect each distinct asset using the [image workflow](image-workflow.md) and decide its purpose in context. Preserve good descriptions. Describe what matters in informative photos, give image-only actions a useful accessible name and keep redundant decoration silent. An empty field alone does not establish that a photo is decorative. Never infer content from a filename.

Edit the source field that supplies the image. Preserve the asset, crop, order, bindings and inheritance. Read back the saved alternatives on every affected variant. A local array can match the primary images yet retain old text. Count missing, intentionally empty and unverified cases separately. Recheck when the owner replaces a photo. Flag components that may discard alt text and keep rendered accessibility checks separate from saved draft evidence.

**The agent owns spelling and copy proof during packaging.** Review visitor text, CMS samples, component labels and guide instructions in their current context. Correct unambiguous spelling errors and preserve proper names, product names, approved copy and intentional language. Re-read the owning source and affected variants after a correction. Do not turn proofreading into an unsolicited rewrite.

1. **Inventory.** Start with the site title, description, language, favicon and social image. List every public route, CMS detail pattern, intended visibility, inherited values and overrides. Separate utility pages, drafts and the 404. Design Pages have no search target. Flag defaults, stale brands, empty fields, duplicate outputs and accidental visibility. Respect the intended demo visibility.
2. **Resolve each page.** Derive a concise title and specific summary from the visible content and approved identity. Prefer the page topic followed by a short brand where useful. Avoid unsupported claims, repeated keywords and generic boilerplate. Use [Framer page metadata](https://www.framer.com/skills/page-metadata) and [Google title guidance](https://developers.google.com/search/docs/appearance/title-link). Without write scope, report findings or proposals only.
3. **Test CMS output.** Inspect plain-text and image fields on real records. Use matching existing fields when adequate. For example, a confirmed `Title` field could supply `{{Title}} — Studio Name` with the actual brand substituted. Evaluate a concise description separately. Check long prose, missing values, literal braces, duplicate brand suffixes and image crops. When a dedicated field would help, propose its purpose and population plan before changing the schema. Follow [Framer's metadata and social image guide](https://www.framer.com/help/articles/how-to-update-page-titles-descriptions-and-social-images/).
4. **Inspect what visitors receive.** Verify the primary heading, outline, landmarks, link text and reachable list-to-detail paths. Inspect [semantic overrides](https://www.framer.com/help/articles/text-styles-and-semantic-tags/) separately from text styles. For images, distinguish an informative description, a functional link label and intentionally empty decorative alt using the [W3C decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/). Inspect the actual image before describing it. A filename, count or CMS field alone cannot prove useful alt text. For canvas, WebGL and backgrounds, check that meaningful photographs and alternatives remain available in the rendered markup without duplicate announcements. See [Google image discovery](https://developers.google.com/search/docs/appearance/google-images) and [Framer image alternatives](https://www.framer.com/help/articles/how-to-add-alt-tags-to-images/).
5. **Separate evidence.** After authorized edits, read back changed owners and unchanged slugs, paths and bindings. Test representative detail URLs including distinct items and edge cases. Use an existing public build only when it matches the reviewed version. Inspect HTTP status, rendered title and description, canonical, social tags, search directives, internal links, sitemap and robots rules. Check that a missing URL returns a 404 with a useful exit. Use [Framer SEO checks](https://www.framer.com/skills/seo-check) and [built-in SEO features](https://www.framer.com/help/articles/guide-to-seo-features-and-tools/). Never publish, connect accounts or change indexability solely to obtain evidence.

**Illustrative test.** On a fictional studio site, `{{Title}} — North Window` should yield distinct titles such as `Low Tide — North Window` and `After Rain — North Window`. Check that the description and sharing image also change when intended. If either title collapses to the brand alone, inspect record completeness and the binding before rewriting copy. An empty draft does not prove a public defect.

Keep one compact row per route or pattern in the authorized report. Record the value source, effective title and description, image, visibility, examples tested, observed issue and next action. Mark **draft setup**, **published output** and **indexing evidence** separately. For an explicitly requested live audit without a matching public version, mark live verification Blocked and continue the draft review. During packaging, record live verification as owner work. A crawlable page does not establish indexing or ranking.

## 2A. Visual Composition and Cross-page Differentiation

- [ ] Apply the [essential design rule](../../../.agents/skills/design-taste/SKILL.md#essential-design-rule) throughout the requested scope, including nested components and guides. Flag decorative chips, repeated titles and subtitles that add no information. Preserve functional labels and check spacing after authorized removals.

When the Visual Direction Contract applies, check the following.

- [ ] The Design Read matches the current brand, page purpose, and user action.
- [ ] Preserve items remain intact even when seeking variety. Transform items actually change compositional roles where the content requires it.
- [ ] Repetition and variation in the site-wide distribution of layout families have clear reasons. Areas with shared functions such as Contact / CTA / Form may be consistent. Sibling pages do not all mechanically reuse the same Hero or full sequence of Sections or layout families, creating uniformity across the site. No arbitrary quota requires every Section to differ and forces pointless changes.
- [ ] Each Section has a clear focal point, proportions, density, whitespace, and transition into the next section. Avoid treating every Section as an equal-weight container.
- [ ] Colour rhythm uses approved palette roles without mechanically repeating the same dark / light / accent sequence across pages.
- [ ] The Asset map matches actual Fill, Alt, crop, and breakpoint use. Each image serves its assigned role in relation to the content. Reuse and omissions have clear reasons. Never substitute narratively unrelated assets merely for convenient dimensions or tone.
- [ ] One effective full-page capture or a compiled set of Desktop/Phone evidence is sufficient to establish the overall rhythm. A Section screenshot does not count as whole-page evidence.

Record `Structural status` and `Visual status` separately in the output. Successful commands, clean diagnostics, or structural readback alone cannot earn a passing Visual status.

## 3. Images

- [ ] Every informative image has Alt text.
- [ ] Every decorative image has explicitly empty Alt.
- [ ] No Alt value is undefined.
- [ ] No unnecessarily large originals have been uploaded directly.
- [ ] Desktop/Tablet/Phone crops retain essential information.
- [ ] No map UI, black blocks, controls, or screenshot artifacts remain.

## 4. Links and Conversion

- [ ] Logo → `/`.
- [ ] Every Navbar and Footer item has a real link.
- [ ] Primary/Secondary CTAs have real destinations.
- [ ] Phone uses `tel:`.
- [ ] Email uses `mailto:`.
- [ ] Address uses a map link.
- [ ] Social uses real external links.
- [ ] No empty links, irrelevant anchors, or links to nonexistent pages.

## 5. System

- [ ] Core typography uses Text Styles.
- [ ] Core colors use Color Styles/Variables.
- [ ] Navbar, Footer, and Buttons use shared Components.
- [ ] Variants express states or structure. Content differences belong elsewhere.
- [ ] Project rows and cards use a single template component. Set content, Fill, Link, and Cursor at the Instance level.
- [ ] No default names such as `Variant 2`, `Frame 23`, or `Stack 1` remain.
- [ ] Component instances have the correct Variant, Properties, Links, and Effects.

## 6. Responsive Matrix

Check at least these widths — 320 / 390 / 810 / 1200 / 1440+

- [ ] The Navbar is complete and uncrowded.
- [ ] Headings wrap naturally.
- [ ] Email addresses, prices, dates, and metadata preserve the layout.
- [ ] Grid/Row layouts adapt appropriately on Phone.
- [ ] CTAs are easy to activate.
- [ ] No horizontal overflow.
- [ ] The Page root, full-bleed Sections, and senior structural parents retain Fill / `1fr`. Apply `max-width` to the deepest valid max-width owner. For a bounded-canvas exception, provide evidence of approval, full-viewport coverage by the outer background, and correct behavior on narrow and wide screens.
- [ ] Image focal points and content order are appropriate.
- [ ] Footer whitespace, column count, and reading order are appropriate.

## 7. Motion and Interaction

- [ ] The Sticky Navbar works.
- [ ] Scroll direction behavior works if the project uses it.
- [ ] The Phone Menu opens, closes, and navigates.
- [ ] The Lightbox opens and closes and uses restrained dimensions.
- [ ] Hover neither shifts surrounding layout nor gets clipped.
- [ ] Overlay/Lightbox appears without abrupt flashes.
- [ ] Focus and touch paths work.
- [ ] Reduced Motion preserves content and navigation.

## 8. Performance and Delivery

- [ ] Image dimensions match their containers.
- [ ] No unnecessary Custom Code, animation, or duplicate Components.
- [ ] No private information, test links, or unauthorized assets.
- [ ] For a Marketplace release, carry these results into [Template packaging](Template_Packaging.md). Report website and package readiness separately.

## 9. Targeted Preview Paths

Run only the paths relevant to the project.

- Desktop — Home → Navbar → Primary CTA → Contact/Visit.
- Phone — Menu Open → Close → Open → Core Link.
- Gallery — Thumbnail → Lightbox → Close.
- Contact — Phone / Email / Map / Social.
- Footer — Page Link / CTA / External Link.

One verified run per applicable path is sufficient. After an authorized repair, retest the affected paths.

Choose verification tools according to [evidence selection](image-workflow.md#evidence-selection). Use primarily readback for nonvisual repairs and appropriate screenshots for static scope. A runtime claim requires one necessary Preview check or completed focused user confirmation. Keep an unavailable required path Blocked. Settings or a request for confirmation alone cannot justify Pass.

## 10. Audit Output

```markdown
# Preflight Result

Scope: Section / Page / Website
Status: Pass / Fix Required / Blocked
Structural status: Pass / Fix Required / Blocked
Visual status: Pass / Fix Required / Blocked / N/A — reason

## Pass
- ...

## Fix Required
- [Category] Issue → planned batch fix

## Blocked
- Missing fact/content/permission

## Verified
- Widths:
- Preview paths:
- Shared components:
```

A high visual score cannot offset missing links, missing semantics, missing Phone navigation, or unfinished pages.
