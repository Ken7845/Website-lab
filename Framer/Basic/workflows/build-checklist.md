# Framer Build Checklist

## Automated build

Use this route when the user delegates design and implementation of a part, page or site. Start at the [dispatcher](../../README.md). For [human-led work](../../../Content_Library/README.md#who-leads-the-design), take only the applicable implementation checks. A plan, screenshot critique or copy draft ends before construction.

1. Confirm the deliverable, protected work and approvals. Complete the [Canvas gate](../../../AGENTS.md#live-framer-canvas-gate) before any live work. Prepare the [site plan and visitor copy](../../../Content_Library/README.md#site-plan-and-visitor-copy) as needed. Trace important claims to approved evidence. A missing number blocks that claim, including its counter.
2. Set visual direction for the delegated design. Follow the applicable [contracts](change-control.md#contract-lifecycle), then establish styles, reusable components and the shared shell. Use existing approved direction where supplied. Proceed within authority without asking again at each step.
3. **Prove one representative section before replication.** Choose a real section that exercises the difficult shared dependencies. Check fluid ancestors at normal and wide widths, local text caps, breakpoint inheritance, component overrides, content fit, destinations and relevant interaction states. Verify actual behavior when required. Correct shared defects before copying. If a critical check is blocked, hold dependent repeats and continue independent work.
4. Complete the remaining sections and pages in scope. Reuse proven systems, preserve exceptions and inspect each changed target. Reconcile owner edits at every handoff. If the scope is one section, finish there.
5. Verify each part with [targeted QA](../../README.md#4-verify-after-implementation). Use the relevant [preflight](preflight-audit.md) checks for a completed section and the full applicable checks before claiming page or site completion. Record unresolved evidence and the next owner. Packaging, release review, submission and publishing each require the corresponding scope.

Apply the checks below to the deliverable in scope.

## 0. Scope and Readiness

- [ ] Define the construction scope for this round as Section / Page / Website. For an audit alone, follow [the dispatcher](../../README.md#2-choose-one-primary-repo-skill) and leave the site unchanged.
- [ ] Read the current project's `PROJECT.md`.
- [ ] Confirm the target audience, page purpose, and CTA.
- [ ] Confirm content status as Approved / Draft / Missing / Demo.
- [ ] Load the rules relevant to this round from `Framer/Basic/README.md`.
- [ ] List what this round excludes to prevent scope drift.

If a critical fact is `Missing`, stop writing production content. Structural work that does not depend on that fact may continue.

## 0A. Visual Direction Gate

When [visual change control](change-control.md#compile-visual-rules-into-the-page-or-section-request-contract) applies, complete the `Visual Direction Contract` before implementing the design. Use the canonical page or request document when applicable. Otherwise keep the contract in working state. Preserve the human designer’s approved choices.

- [ ] A one-line Design Read identifies the page type, audience, conversion goal, and project's visual language.
- [ ] Preserve / Transform / Avoid distinguish the shared system, permitted changes, and default patterns to avoid.
- [ ] For an existing multi-page site, complete the Sibling-page delta and map the distribution of layout families across the site. Contact / CTA / Form / shared-system layouts may recur for functional reasons. Avoid site-wide layout monoculture by ensuring sibling pages do not all use the same Hero or the same full sequence of Sections or layout families. Set no quota requiring every section to differ.
- [ ] Each Section has a clear narrative purpose, layout family, focal point, content density, and relationship to adjacent transitions. Explain the shared function behind each reuse of a family and the content need behind each variation.
- [ ] Colour rhythm specifies each section's background, text, accent, relationship to imagery, and transition to the next section. A list of palette tokens alone is insufficient.
- [ ] The Asset map records candidate assets, existing placements, each content-relative image role, reasons for reuse, crop focal points, and plans for all three breakpoints. Do not swap images as interchangeable decorations merely to fit a layout or a changed heading.
- [ ] Plan both Structural proof and Visual proof.
- [ ] Set `Contract status: Ready` and show the `Visual contract receipt`.

If the contract reveals a real disagreement about the design, confirm the direction with the user first. Once the direction is approved, the Agent may proceed without pausing again over the contract format. Skip this gate for changes limited to Copy, Links, Metadata, naming, or narrow breakpoint fixes.

## 1. Establish the Minimum System First

Complete the following before creating page content in bulk.

### Text Styles

- [ ] Display / H1
- [ ] H2
- [ ] H3 (when the project requires it)
- [ ] Body Large
- [ ] Body
- [ ] Caption
- [ ] Add a label style only for a real content or control need. Apply the [essential design rule](../../../.agents/skills/design-taste/SKILL.md#essential-design-rule).
- [ ] Button Label

### Color Styles / Variables

- [ ] Background / Base
- [ ] Background / Inverse
- [ ] Surface
- [ ] Text / Primary
- [ ] Text / Secondary
- [ ] Accent / Primary
- [ ] Border / Divider
- [ ] State / Hover
- [ ] State / Focus

### Shared Components

- [ ] Primary / Secondary / On Dark Button Variants
- [ ] Navbar Desktop / Tablet / Phone
- [ ] Footer Desktop / Tablet / Phone
- [ ] If the shared Shell is stable, use a Layout Template with Navbar / Content Placeholder / Footer. Otherwise, use page-level Navbar / Footer Component Instances.
- [ ] Reusable components define actual horizontal Padding in their own Variants so they preview correctly independently of any uniform horizontal Padding on the page Section.
- [ ] In mixed Sections, place components and regular text or images in separate Padding Wrappers. Keep only the background and vertical rhythm on the outer Section.

Build only the system you will reuse. Do not create Styles or Components to reach a count.

## 2. Page Structure

- [ ] The Sitemap matches the production paths.
- [ ] Each page has a clear purpose and primary CTA.
- [ ] Pages follow the selected Shell strategy, using a shared Layout Template or page-level shared Component Instances.
- [ ] The Section order supports the narrative of the content. Avoid mechanically copying a template structure.
- [ ] Desktop, Tablet, and Phone structures are all in place.
- [ ] There are no duplicate bare Frames for the Content Placeholder (if used), Navbar, or Footer. Each page retains only the shared component instances it needs.
- [ ] Inspect the first representative section visually, then complete the [checks before replication](#automated-build). A successful command cannot establish visual quality.

## 3. Complete Each Section End to End

Finish each Section in one pass in the following order.

1. [ ] Add Approved/Draft content.
2. [ ] Apply Text Styles and Color Styles.
3. [ ] Set up width and spacing rules with Stack/Grid.
4. [ ] Reuse Component / Property / CMS for repeated structures.
5. [ ] Export images for the web, set crops and focal points, and decide how to handle Alt text.
6. [ ] Give CTAs, phone numbers, email addresses, maps, social links, and internal links real destinations.
7. [ ] Assign the correct h1/h2/h3 tags to headings. Font size alone cannot establish hierarchy.
8. [ ] Complete Desktop, Tablet, and Phone.
9. [ ] Add restrained Motion / Hover where needed.
10. [ ] Perform a targeted readback to check for structural omissions in this Section.

Finish one Section before moving to the next so Styles, Links, and Phone do not need to be retrofitted across the site at the end.

## 4. Page Completion Criteria

- [ ] Unique Page Title.
- [ ] Distinct Meta Description.
- [ ] Exactly one primary `h1`.
- [ ] Appropriate `h2` tags for main Sections and `h3` tags for subsections.
- [ ] Alt text for informative images and explicitly empty Alt for decorative images.
- [ ] Clickable Navbar, Footer, and primary CTA.
- [ ] Actionable Contact/Visit information in the main content as well.
- [ ] No Lorem Ipsum or unexplained placeholders.
- [ ] Appropriate behavior at widths of 320 / 390 / 810 / 1200 / 1440+.
- [ ] One completed Preview check of the page.
- [ ] When the Visual Direction Contract applies, replace `Ready` with the observed `Pass`, `Fix Required` or `Blocked` result and record proof under the [contract lifecycle](change-control.md#contract-lifecycle).
- [ ] Record Structural status and Visual status separately. Both must Pass before reporting a Page Pass.

Do not mark the Page Done until it meets all the conditions above.

## 5. Interaction Pattern Gate

Before creating a complex interaction, choose a pattern from `Framer/Basic/patterns/pattern-recipes.md`.

- [ ] Select the Navbar Menu according to the [behavior model](../patterns/navbar-footer.md#responsive-variants). Use Closed/Open Variants for an integrated drawer and a Relative Overlay for an anchored floating panel.
- [ ] Use a Lightbox Effect for simple Gallery enlargement.
- [ ] Use a Fixed Overlay for a page-level Modal.
- [ ] Use a Component Variant for expand/collapse.
- [ ] Use a Gesture Variant / color change for Hover on dense Rows.
- [ ] For identical structures with different content, use a Property, Fill, or CMS. Avoid creating large numbers of Variants.
- [ ] Project rows, cards, and lists do not duplicate Desktop / Phone / Hover Variants for each item. Set content through Instance Properties.

If a departure from the default pattern will continue to affect future work, record the reason in `DECISIONS.md` or the Decisions section of PROJECT.

## 6. Responsive Gate

### Desktop

- [ ] Use Fill / `1fr` on the Page root, outer Page Content, full-bleed Sections, and senior structural parents that distribute width. Leave `max-width` unset there by default. Apply the constraint to the deepest valid max-width owner and compare 1200 / 1440+ to confirm the outer layers still expand. An approved bounded-canvas exception requires a separate full-viewport background owner and evidence across all breakpoints.
- [ ] The Navbar fits on one line and Sticky works correctly.
- [ ] Image composition, whitespace, and visual rhythm work on large screens.

### Tablet

- [ ] The Tablet layout is intentionally adapted beyond simply scaling Desktop.
- [ ] Adjust the Grid, spacing, and typography to the available width.
- [ ] Navigation and Footer have enough room.

### Phone 320 / 390

- [ ] Core navigation works independently of the Footer.
- [ ] Row/Grid layouts become natural Stacks or hide secondary information.
- [ ] Headings, email addresses, prices, and metadata wrap without disruptive breaks.
- [ ] Touch targets are approximately 44×44px or larger.
- [ ] No horizontal overflow.
- [ ] Recheck image focal points.

## 7. Motion and Accessibility Gate

- [ ] Motion reinforces hierarchy and reading rhythm. Avoid adding animation for its own sake.
- [ ] Navbar, Button, Gallery, and Overlay use the appropriate native patterns.
- [ ] Hover preserves dimensions in dense layouts.
- [ ] Focus is visible, and button and link names describe the outcome of each action.
- [ ] Overlay / Lightbox has a clear way to close.
- [ ] With Reduced Motion enabled, information remains clear without large displacements, strong scaling, or continuous movement.
- [ ] Color contrast and body text size support comfortable reading.

## 8. Website Gate

- [ ] Complete the favicon and Open Graph images.
- [ ] Styles/Variables control core colors across the site.
- [ ] Text Styles control core typography across the site.
- [ ] Navbar, Footer, and Buttons use shared Components.
- [ ] Layers, Components, and Variants have meaningful names.
- [ ] Include all production pages in the Build Status Matrix in `STATUS.md` or PROJECT Current Status.
- [ ] Run `Framer/Basic/workflows/preflight-audit.md`.
- [ ] Key Preview paths pass.
- [ ] Record known exceptions with ongoing effects in `DECISIONS.md` or PROJECT Decisions. Record current gaps in Status.

For a Marketplace template, use the applicable [product standards](../standards/marketplace-guidelines.md). The [owner handoff](Template_Packaging.md#owner-responsibilities) governs separate buyer tests and release review.

## 9. Key Preview Paths

Avoid repetitive screenshots without a purpose. Exercise at least the following real user path.

```text
Home
→ Navbar navigation
→ Primary CTA
→ Contact / Visit action
→ Phone Menu open / close / link
→ Gallery Lightbox open / close (if present)
→ Footer links
```

For each key interaction, verify one success path and one close or return path.

## 10. Delivery Report

For authorized persistent updates, follow the [current state contract](../../../Content_Library/README.md#current-state-contract).

- [ ] Record the scoped build and QA result in the declared Status owner and keep Recovery synchronized.
- [ ] Record only durable approved decisions in the existing Decisions owner.
- [ ] Complete [observation closeout](../../../History/workflow-observations/README.md#closeout) once for qualifying work before the final response.

Limit the report to the following.

- Scope completed.
- Breakpoints and key interactions that passed.
- Preflight results.
- Actual remaining limitations or Missing content.

Report acceptance results. Avoid long lists of internal node IDs or accounts of tool operations.
