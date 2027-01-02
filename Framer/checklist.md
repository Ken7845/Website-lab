# Framer Part Completion Checklist

For live checks, apply the [Live Framer Canvas Gate](../AGENTS.md#live-framer-canvas-gate) even when entering directly for an audit. For connection problems, try [MCP recovery](../Framer/Basic/workflows/Framer_MCP_Recovery.md) first. Mark unresolved missing evidence as Blocked.

This post-implementation evaluator converts the rules in `Framer/Basic` into mandatory self-review and repair checks after each Part of the work.

Use this file after each Part. There is no need to read it in full before building or to wait until final delivery. Start at `Framer/README.md`, inspect and reconcile requirements, select one primary repository Skill, and complete the current Part. Then read only the routing table and applicable sections here. Fix and recheck issues before moving to the next Part.

For a standalone audit or preflight, follow the [dispatcher](README.md#2-choose-one-primary-repo-skill) first. Stay read-only and report defects. The pre-write rules for long, multi-point prompts and successive changes are in `Framer/Basic/workflows/change-control.md`. That conditional gate applies before implementation and requires no advance reading of the full evaluator.

The rules come from the following sources.

- `Framer/Basic/standards/website-baseline.md`
- `Framer/Basic/standards/layer-naming.md`
- `Framer/Basic/standards/marketplace-guidelines.md`
- `Framer/Basic/patterns/pattern-recipes.md`
- `Framer/Basic/patterns/navbar-footer.md`
- `Framer/Basic/patterns/motion-design.md`
- `Framer/Basic/workflows/build-checklist.md`
- `Framer/Basic/workflows/preflight-audit.md`
- `Framer/Basic/workflows/image-workflow.md`
- `Framer/Basic/workflows/token-saving.md`
- `Framer/Basic/workflows/change-control.md`

---

All repair, deletion, record and history instructions below are conditional on authorization. Audit only returns findings and proposed remedies. Keep evidence in the report unless the user requests a saved record.

## Project-Level Checklist Folder Specification

[Change control — Project-Level Checklist Folder Specification](Basic/workflows/change-control.md#project-level-checklist-folder-specification) governs page / request contract creation, directory structure, mandatory responsibilities, and confirmation conditions. Build against that contract first, then use this file to evaluate each Part through its route. Do not use the evaluator to reopen the decision to start work.

For authorized record changes follow the [current state contract](../Content_Library/README.md#current-state-contract). For an [audit or records-only sync](../Content_Library/README.md#review-or-sync), keep the site unchanged.

---

## 0. How to Use This Evaluator After Implementation

Follow this cycle once the current Part has been implemented.

```text
Complete one Part
→ Find the applicable Checklist in the routing table
→ Targeted readback / Preview
→ Mark Pass / Fix / Blocked
→ Repair similar issues in batches
→ Recheck only the affected scope
→ Update the existing STATUS / RECOVERY owners within scope
→ Continue independent work in scope
→ At task close, write and read back one eligible observation and its receipt
```

Apply the mandatory checks below to the requested outcome and affected dependencies. The [authorization table](Basic/workflows/change-control.md#authorization-and-task-mode) governs every repair instruction. In read-only mode, report findings and leave the site and records unchanged.

- [ ] Open and read the applicable portion of this file each time. Do not rely on memory.
- [ ] A single Part may trigger several Checklists, such as Component + Responsive + Image.
- [ ] If any mandatory check fails, mark the current Part `Fix Required` and do not report completion.
- [ ] Directly repair issues that can be fixed within the current authorization. Never leave basic defects for the user.
- [ ] When facts, permissions, or assets are missing, mark the affected work `Blocked` and continue work that does not depend on the blocker.
- [ ] When the user asks to “finish,” “complete everything in one pass,” or complete the current Part, classify each item in scope as `Pass`, `Fix Required`, evidence-backed `Blocked` or explicitly user-authorized `Deferred`. Resolve authorized fixes before claiming completion. Do not finish with unclassified `[ ]` items.
- [ ] When creating, duplicating, or changing reusable Component responsibilities, confirm that the `Component Requirement Contract` was `Ready` before implementation. Afterward, record Implementation status, Verification status, and `Pass / Fix Required / Blocked` evidence in the same contract.
- [ ] For a new Page, a major Section redesign, cross-page differentiation, or a “different layout” request, confirm a `Ready` `Visual Direction Contract` was in place before implementation. Afterward, check the result against the same contract and record Structural status and Visual status separately.
- [ ] Assess cross-page differences from the distribution of layout families across the site. Individual Sections need not be unique. Contact / CTA / Form areas with the same function and shared systems may be reused for good reasons. Fail a site-wide pattern of using the same Hero or complete page composition on every sibling page. Example counts are illustrative and impose no hard quotas.
- [ ] Preserve explicit design intent over general style preferences. Flag hard constraints separately. For authorized record updates, store lasting decisions in `DECISIONS.md` or the Decisions / Exceptions section of PROJECT.
- [ ] Recheck only the current Part and affected shared dependencies. Avoid unnecessary rereads of the full page or site.
- [ ] Before the final reply for an eligible task, complete [observation closeout](../History/workflow-observations/README.md#closeout) once. Read back the entry and Current Status receipt, including implemented Partial / Blocked results.

### Efficient Review by Risk

Verify every change. The need for screenshots or full Preview depends on risk.

| Risk | Required review | May be omitted |
|---|---|---|
| Rename, copy, Link, Property, nonvisual structure | Targeted readback, counts, and actual values | Screenshots, Preview across all breakpoints |
| Fill, Border, Typography, Layout, Breakpoint | Targeted readback + one target node screenshot at the affected breakpoint | Full-page screenshots, repeated inspection of unaffected adjacent states |
| Hover, Cursor, Overlay, Scroll, Lightbox | Structural readback + one real key interaction path | Repeating the action on every instance, repeated screenshots of the same state |
| Page / Website completion | Preflight for the current scope + representative widths and paths | Site-wide re-audits unrelated to this round |

- [ ] After modifying a shared component, check structural values on every affected instance. For visual spot checks, select a representative instance of each state type. For [batch changes](README.md#bounded-implementation), compare exclusions and confirm a second pass proposes zero changes. The sampling allowances above cover representative checks only. A claim that every instance works requires runtime evidence for every applicable instance and state.
- [ ] When inheritance is clear and dimensions are unchanged, check the primary breakpoint and breakpoints with overrides. Skip routine recapture of all breakpoints.
- [ ] Stop once one authoritative piece of evidence answers the question. Avoid repeating the check with a second or third tool.

### Part Routing Table

| Part completed this round | Mandatory sections |
|---|---|
| Any implementation change | Applicable checks in 1, 2 and 18, using the evidence required for the specific change |
| New or modified Section | 1, 3, 4, 4A, 6, 8. Add 5, 7, 9 as needed |
| Layout Template / page structure / shared structure | 4A, 5, 8 |
| Text / Color Styles | 3 |
| Layer Tree / naming | 4 |
| Component / Variant / Property | 5, 8 |
| React code component | §5 and §8, plus §7 for images and §9 for motion. Run the affected [code component verification cases](Basic/standards/website-baseline.md#code-component-verification). |
| CTA / Link / Contact | 6 |
| Images, Gallery, covers, Cursor Preview | 7, 8. Add 9 for interactions |
| Desktop / Tablet / Phone | 8 |
| Motion / Hover / Overlay / Lightbox | 9 |
| Navbar | 5, 6, 8, 9, 10 |
| Footer | 5, 6, 8, 11 |
| Page completion | 12, 17 |
| CMS | 13 |
| Form / Input / Submit | 6, 8, 13A, 14 |
| Accessibility | 14 |
| Performance / Framer Review | 15 |
| Template packaging | 16 and 18. Use §17 only for separately requested website QA. |
| Session, long task, or image inspection interruption | 18 |

---

## 1. Scope, Content, and Facts

- [ ] The current scope is clearly defined as Section / Component / Page / Website / Audit.
- [ ] Read the current project manifest and only the linked sources needed for this task.
- [ ] Confirm the target audience, content purpose, and primary action for this Part.
- [ ] Distinguish Approved / Draft / Missing / Demo content.
- [ ] All new or revised visitor-facing copy serves visitor goals and excludes operational instructions for templates, editors, buyers, or Agents. Keep preparation or next-step guidance that genuinely helps visitors.
- [ ] No addresses, prices, opening hours, personnel, contact details, or other brand facts have been invented.
- [ ] No core user asset has been deleted or replaced without explicit authorization.
- [ ] Exclusions for this round are clear and the scope has stayed intact.

Make the following repairs as needed.

- When facts are missing, stop writing production content, mark `Missing`, and complete structural or style work first.
- For off-brand copy, check the brand voice source linked by the project manifest and correct the current Part's text in a batch.
- If scope expands, pause the additional work, report the impact, and obtain confirmation first.

---

## 2. General Completion Criteria for Every Part

Check only affected properties and the dependencies needed to verify them. The full set applies to a complete build. A display-name edit needs a before-and-after comparison, reference checks and counts. Skip visual checks when appearance is unchanged.

- [ ] This Part uses real content or clearly identified Draft / Demo content.
- [ ] Styles, semantics, links, and content entry points are correct.
- [ ] Determine whether each repeated structure belongs in a regular Frame, Component, Property, or CMS.
- [ ] For a complete build, cover Desktop, Tablet, Phone and project-specific layouts. For a scoped adaptation, change only the delegated layouts and check protected ones for inherited effects.
- [ ] For visible design changes, inspect the affected composition on the target Canvas or a screenshot. Verify changed interactions through structural readback and the runtime paths required by [evidence selection](Basic/workflows/image-workflow.md#evidence-selection). Clearly scoped user confirmation can support the observed behavior where allowed. Settings alone cannot prove behavior.
- [ ] Newly added Layers, Components, and Variants have no default names.
- [ ] Confirm actual values through targeted readback. A successful command alone cannot establish completion.
- [ ] Resolve Errors introduced this round and determine whether each Warning signals a problem or reflects explicit design intent.
- [ ] Record the applicable result as `Pass`, `Fix Required` or `Blocked` with evidence.

Make the following repairs as needed.

- Fix similar issues in one batch per type, such as one each for Alt, Link, and naming.
- Retest only affected breakpoints, instances, or interaction paths.
- If a repair touches a shared Component, recheck all affected Page Instances.

---

## 3. Style System and Typography

### Text Styles

- [ ] Create only the needed display, heading, body, caption and control styles. Apply the [essential design rule](../.agents/skills/design-taste/SKILL.md#essential-design-rule) to visible copy across layouts and states.
- [ ] Reuse the same Text Style for the same semantic role.
- [ ] Evaluate HTML Heading semantics independently of visual Style.
- [ ] Use `h1` for the main page heading, `h2` for main Sections, and `h3` for subordinate content.
- [ ] Eyebrows, prices, and labels have not been tagged as Headings merely because they stand out visually.
- [ ] When matching reference typography, read actual node attributes. Avoid guessing from screenshots or impressions.
- [ ] Check font sizes and text wrapping separately for Desktop, Tablet, and Phone.

### Color Styles / Variables

- [ ] Core colors such as Background, Surface, Text, Accent, Border, Hover, and Focus use Styles / Variables.
- [ ] Name colors by semantic purpose. Avoid names based on temporary color values or a single page.
- [ ] Navbar, Footer, Button, Overlay, and Link State use the correct semantic colors.
- [ ] Hover and Focus retain sufficient contrast on their backgrounds.
- [ ] Direct local styling is limited to a few justified exceptions.
- [ ] Retain approved color roles across pages. Use the Section sequence of light and dark, accent density, and image tones to achieve the Colour rhythm approved in the contract. Avoid duplicating a sibling page's entire sequence of color blocks.

Make the following repairs as needed.

- For multiple direct styles serving the same role, create or reuse a Style and replace them in a batch.
- For crowded Phone text, check the width chain and parent layout before adjusting the responsive Style.
- For inconsistent typography, read back the correct reference node's font, weight, size, line-height, letter-spacing, and color, then synchronize those attributes.

---

## 4. Layer Tree and Naming

- [ ] Name each Page, Section, Container, Stack, Row, Grid, Frame, Text, Image, and Button by purpose.
- [ ] Use the shortest distinguishable name in the current parent's context without repeating ancestor or Section prefixes.
- [ ] Use the [packaging review](Basic/standards/layer-naming.md#packaging-review) to verify web page layers, component variants and nested Design Page frames separately. Check inherited labels and name-based dependencies before any repair.
- [ ] Section names identify the topic. Include the layer type when it helps distinguish siblings.

- [ ] Stack / Row / Grid names describe content and layout responsibilities.
- [ ] Text names describe semantic roles such as Heading, Description, Label, and Caption.
- [ ] Button names describe the action's result, such as `View Project Button`.
- [ ] Stack, frame, and component display names follow the [Framer name format](Basic/standards/layer-naming.md#name-format).
- [ ] Check [device names and numbered slots](Basic/standards/layer-naming.md#device-and-slot-names) against controls and state targets. Verify that image stack names survive photo replacement across all variants and breakpoints.
- [ ] Apply [Scroll Section naming](Basic/standards/layer-naming.md#scroll-section-naming) to every enabled target. Check the frame name against its ID, uniqueness in each layout and consistency across breakpoints. Verify link, effect and variant targets after edits.
- [ ] Apply [Styles, CMS and variable naming](Basic/standards/layer-naming.md#styles-cms-and-variable-naming) to Text Styles, Color Styles, CMS collections/fields/items and Component Variables when auditing or cleaning up naming beyond Canvas layers. Preserve bindings, published slugs, React prop keys and instance overrides.
- [ ] When editing an existing page, retain its naming system. Do not introduce a parallel vocabulary of near-equivalents.

Make the following repairs as needed.

- Perform a targeted read of the current Part's Layer Tree.
- Rename default layers in a batch using one consistent naming pattern.
- Preserve hierarchy, position, Effect targets, and layout properties during naming repairs.

---

## 4A. Layout, Sections, and Shared Structure

- [ ] The Section order supports the brand narrative, page purpose, and primary action. Avoid mechanically copying a Hero + Cards + CTA template.
- [ ] This Part has a clear visual hierarchy, reading order, and one primary focal point.
- [ ] Build a stable layout with Stack / Grid. Reserve Absolute positioning for deliberate overlaps, motion, or special compositions.
- [ ] Clarify width ownership among the Section, Container, Row/Grid, Component, and content layers.
- [ ] Apply `max-width` only to the deepest valid max-width owner that needs a line length or geometry limit. Keep the Page root, full-bleed Sections, and senior structural parents that distribute width at Fill / `1fr`. An approved bounded-canvas exception requires a separate full-viewport background owner and evidence at all breakpoints.
- [ ] Gap, Padding, and Section rhythm follow a stable system. Avoid arbitrary adjustments layer by layer.
- [ ] Text clears the edges of the visible container. The outer visible container supplies the required padding.
- [ ] Layout expands naturally with additional content, longer headings, and changing image ratios.
- [ ] Choose and record the Shell strategy. For a stable shared Shell, use `Layout Template → Navbar → Content Placeholder → Footer`. Otherwise, place shared Navbar / Footer Component Instances at page level.
- [ ] The Page has no duplicated bare Navbar / Footer Frames. With a Template, maintain only Content. With the page-level strategy, maintain only instance position, width, and current route state.
- [ ] Check every affected page after changing shared structure.
- [ ] Motion Triggers, Absolute Layers, and hidden layers cause no unexpected Section height, clipping, or overlap.
- [ ] Page visuals retain the project's distinct character without flattening different Sections into the same container template.

Make the following repairs as needed.

- For structural instability, fix the highest affected Stack/Grid, width, max-width, gap, and padding before child layers.
- If added content breaks a layout, remove unnecessary fixed heights and use content-driven height or a reasonable minimum.
- Consolidate bare copies of shared structures into a Component. Adopt a Layout Template only when the shared Shell is stable and suited to centralized maintenance, then recheck instances.
- For Absolute / Scroll Sections already tuned by the user, record Rect, position, and Effect targets first. Avoid moving them unless clearly necessary.

---

## 5. Components, Variants, Properties, and Instances

- [ ] For an image component, measure the visible media viewport and the allocated layer separately in a Stack. Try Fill width with Fit height, a bounded crop and a portrait replacement. Compare edge coverage, intrinsic ratio, heading gap and release clearance with the [sizing rules](Basic/standards/website-baseline.md#code-component-sizing).
- [ ] For a code component, compare the standalone instance with the actual page Stack using [the applicable cases](Basic/standards/website-baseline.md#code-component-verification). Record Canvas measurements and native Preview results separately, including any blocked checks.

### Before Creation

- [ ] The structure genuinely recurs across pages or at high frequency. Exclude one-off content.
- [ ] Handle content differences with Property, Fill, or CMS.
- [ ] Variants express only state or structure, such as breakpoint, arrangement, Light/Dark, or Open/Closed.
- [ ] No separate Variant has been created for each different image or piece of text.
- [ ] Project rows or cards avoid duplicating Desktop / Phone / Hover Variants per record. Set content and Fill through Instance Properties.
- [ ] No two Properties express the same content responsibility.
- [ ] Determine whether the issue belongs to the Component Definition, Page Instance, or Breakpoint Override.

### Mandatory Return to Page Instances After Creation

- [ ] Each Instance selects the correct Variant.
- [ ] Each Instance has its own text with no defaults left.
- [ ] Each Instance has its own image and Alt with no defaults left.
- [ ] Retain the Link or set it to the correct real destination.
- [ ] The Effect's Scroll Target remains valid. Keep the Scroll Section outside the component and reference it from inside so moving it into the component cannot break it.
- [ ] Hover Effect or the shared Gesture Variant still works in Preview.
- [ ] Cursor / Custom Cursor is still present and points to the correct Variant.
- [ ] Tablet / Phone select their respective Variants.
- [ ] Hide or disable metadata, status, and cursor where Phone does not need them.
- [ ] Instance width, height, max-width, and the relationship with its parent Stack are correct.
- [ ] Spot-check all page instances affected by the shared component.
- [ ] Remove unused variables, test Variants, and empty Components.

Make the following repairs as needed.

- If default content remains, batch-write actual Properties by instance.
- If a motion target is lost, prefer placing the trigger within the same reusable Scope. Never silently substitute different motion.
- If Hover is missing, first identify whether the current pattern uses an Instance Effect or a shared Gesture Variant, then repair that layer. Avoid creating a dedicated Gesture Variant for a record's content.
- For a breakpoint error, repair the corresponding breakpoint override. Preserve the Component's primary Variant when fixing Phone.
- If conversion to a component would alter behavior, stop the replacement, restore the page state, and report the structural limitation.

---

## 6. Links, CTAs, and Conversion

- [ ] The Logo links to `/`.
- [ ] Navbar, Footer, and primary CTAs have real destinations.
- [ ] No links point to nonexistent, Draft, or unrelated pages.
- [ ] Phone uses `tel:`, Email uses `mailto:`, and addresses use map links.
- [ ] Social links use real external URLs and open in new tabs when needed.
- [ ] Button / Link copy describes the action's result.
- [ ] The main content also provides core actions so users can act without going to the Footer.
- [ ] No empty links, unrelated anchors, or test links remain.
- [ ] Use Link Style / native states for the Current state without duplicating navigation sets.
- [ ] Hover neither scales nor pushes adjacent content aside.

Make the following repairs as needed.

- When real facts are missing, mark `Blocked` and avoid inventing destinations.
- Group scattered links by Navbar, main CTA, and Footer for batch repairs.
- After repair, actually click through one internal path, one primary CTA, and relevant external/protocol links.

---

## 7. Images, Gallery, and Visual Assets

### Before Viewing Local Assets

- [ ] No visual inspection tool has been called directly on an unknown directory or multiple original-resolution images.
- [ ] Check filenames, logical sizes, `ls -lO@` flags, and individual pixel dimensions.
- [ ] Stop reading dataless / offline / cloud-only files. Download them or mark them Blocked.
- [ ] Estimate total pixel count and decoded memory footprint alongside compressed file sizes.
- [ ] Generate a contact sheet with a longest side of at most 1200px, JPEG quality around 50–60%, and preferably a size below 1MB.
- [ ] View at most one verified contact sheet this round.
- [ ] Write an Image Review Plan. Keep each Part within the visual budget of “one contact sheet or three individual images.”
- [ ] Avoid repeated inspection of the same asset or screenshot URL. Allow at most two attempts across all tools.
- [ ] Preserve original assets and save versioned outputs in a separate directory.

### Framer Canvas Checks

- [ ] Prefer a Framer on-demand screenshot of the target node or Variant.
- [ ] Inspect only one necessary node or one Variant at a time.
- [ ] Do not print raw screenshot Buffers.
- [ ] After screenshot failure, switch to a structural audit of Rect, Fill, Style, Link, and Effect targets. Avoid unlimited retries.

### Web Use

- [ ] Web export dimensions match the container. Avoid serving unnecessarily large originals directly.
- [ ] Crops preserve key visual information without forcing uniform cells.
- [ ] Prefer original ratios / `fit-image` for portfolio, photography, and case study covers.
- [ ] Reserve fixed-ratio cover for an explicitly uniform card matrix.
- [ ] Check ratio, focal point, and height separately for Desktop, Tablet, and Phone.
- [ ] Informative images have brief, specific Alt text.
- [ ] Decorative images have explicitly empty Alt.
- [ ] No Alt value is undefined.
- [ ] No map UI, black blocks, corner controls, or screenshot artifacts remain.
- [ ] The `Asset usage ledger` records each candidate asset's narrative qualities, Approved role, Current use, Reuse decision / reason, crop focal point, and allocated / used / reassigned / blocked status.
- [ ] Approved assets in the user's content library suited to the current narrative have been used, explicitly reassigned, or marked Blocked with evidence. Never reuse an image without justification merely because it is convenient on a neighboring page.
- [ ] Every image has a clear role in relation to the content. Changes to headings, colors, or layout cannot justify narratively unrelated images.

### Gallery / Hover

- [ ] Image Hover uses “Outer Frame + Inner Image” and scales only the image content layer.
- [ ] Simple enlargement uses a Lightbox Effect.
- [ ] No separate Overlay or content Variant has been created for each image.
- [ ] The Lightbox has a smooth transition, reasonable max-width, margins, Backdrop, and a way to close.
- [ ] Actually open and close it once on each of Desktop, Tablet, and Phone.

Make the following repairs as needed.

- If image inspection returns no output, stop immediately and check flags. Retry once with a smaller contact sheet. If that fails, fall back to structural audit and mark visual judgment Blocked.
- For incorrect cropping, adjust the focal point or container ratio before considering a replacement image.
- If Hover is clipped, remove outer frame scaling and apply it to the inner image layer.
- If images are mixed up, return to each Component Instance and reset Image Property and Alt.

---

## 8. Responsive Behavior and Width Ownership

For full responsive acceptance check at least 320 / 390 / 810 / 1200 / 1440+. For a narrower change test the affected range and inherited dependencies. A Phone-only adaptation includes 320 and 390 plus regression checks of protected layouts. Report actual coverage.

### Common Checks

- [ ] Map the width chain from Section → Container → Row/Grid → Component → Text/Image.
- [ ] Specify which layer owns fixed width, `1fr`, `100%`, max-width, and visibility rules respectively.
- [ ] Keep the Page root, full-bleed sections and senior structural parents fluid. Use the deepest valid max-width owner for local caps. Apply the [bounded-canvas exception](Basic/standards/website-baseline.md#max-width-ownership) only with explicit design approval, a separate full-viewport background owner and evidence across breakpoints.
- [ ] Avoid shrinking typography to hide a parent width error.
- [ ] No horizontal overflow, negative width, visible layers with zero dimensions, or unexpected clipping.

### Desktop

- [ ] Compare normal and wide Desktop layouts. Verify each cap against the width rule above, including the evidence for any bounded shell.
- [ ] Composition, whitespace, proportions of large images, and Section rhythm work well.
- [ ] The Navbar fits on one line and Sticky works correctly.
- [ ] The brand system under Preserve and the page composition under Transform both hold. The masthead, Section order, image-to-text ratio, and most memorable visual elements differ coherently from the sibling page as the contract specifies.

### Tablet

- [ ] The Tablet layout adapts beyond simply scaling Desktop.
- [ ] Reassess Grid, Row, spacing, typography, and image focal points.
- [ ] Navbar, Footer, and CTA have enough room.

### Phone 320 / 390

- [ ] Convert Row/Grid to a natural Stack or reduce secondary information appropriately.
- [ ] Content order follows reading and action priorities.
- [ ] Headings, email addresses, prices, dates, and metadata wrap without disruptive breaks.
- [ ] Touch targets are approximately 44×44px or larger.
- [ ] Core navigation works independently of the Footer.
- [ ] Reset image ratios, focal points, and heights.
- [ ] No tiny text or horizontal overflow.

Make the following repairs as needed.

- Fix the highest affected width owner before its children.
- Use breakpoint overrides for device-specific differences without affecting other breakpoints.
- After repairing, recheck only the affected width and one adjacent width.

---

## 9. Motion, Hover, Overlay, and Lightbox

- [ ] Motion supports the brand atmosphere, reading rhythm, state feedback, or spatial hierarchy.
- [ ] Prefer native Framer Effects, Variants, Overlays, and Lightbox.
- [ ] Avoid introducing Custom Code for simple effects.
- [ ] Start default Spring Physics at stiffness 250. Keep animation restrained and smooth, without exaggerated bounce.
- [ ] Read back target, viewport, transition, and section values for Scroll / Appear Effects.
- [ ] Save target values before editing motion and compare them individually afterward.
- [ ] Hover preserves layout dimensions in dense Rows, Navbar, Footer, Menu, Buttons, and Cards.
- [ ] For Dense Row Hover, use a Component Gesture Variant only when all instances share the same state style. Use an Instance Property / Effect for record-specific Hover Fill. Avoid duplicating Gesture Variants for individual records.
- [ ] Button Hover maintains contrast and avoids scaling by default.
- [ ] Overlay / Lightbox has no abrupt flash and provides a clear way to close.
- [ ] With Reduced Motion enabled, information remains clear without large displacements, strong scaling, parallax, or continuous motion.

Select patterns as follows.

- [ ] Follow [canonical selection](Basic/patterns/navbar-footer.md#responsive-variants) for the Navbar Menu model. Use Closed/Open Variants for an integrated drawer and a Relative Overlay for an anchored panel.
- [ ] Simple image enlargement → Lightbox Effect.
- [ ] Complex page-level Modal → Fixed Overlay.
- [ ] Disclosure → Open / Closed Component Variants.
- [ ] Same structure with different content → Property / Fill / CMS.

Make the following repairs as needed.

- If the interaction structure is wrong, stop extending the event chain. Rebuild the minimal native structure according to the Pattern Recipe.
- If Effect targets are incorrectly chained, restore the original target or place the target and animated element in the same reusable Scope.
- When Hover is absent from Preview, check the component's specified Instance Effect or shared Gesture Variant. Never mix both patterns or duplicate a Hover Variant for each record.
- After editing, exercise the actual Open → Close / Hover → Leave / Scroll enter path once.

---

## 10. Navbar

- [ ] Navbar, Footer, and Content follow the selected Shell strategy, using a shared Layout Template or page-level shared Component Instances.
- [ ] The Navbar is a shared Component with no independent copies per page.
- [ ] Desktop uses a single line with a height that satisfies the Logo, content, and hit-area contract. Use 80px as a compact reference without imposing a hard cap.
- [ ] The chosen Fixed / Sticky behavior, top, and z-index work correctly. Page content allows clearance according to the contract.
- [ ] Check that page instances of a Fixed / Sticky Navbar have an explicit stacking level above content on Desktop, Tablet, and Phone. Checking the Component Definition's z-index alone is insufficient.
- [ ] When scroll-based hiding is used, the Navbar hides on downward scroll and reappears on upward scroll without changing page layout height.
- [ ] Logo, all navigation, and CTAs use real links.
- [ ] Where a matching destination exists, the visible Navbar / Footer branch at each breakpoint displays the correct Current state. Detail pages highlight their parent. Home may omit Current when there is no corresponding menu item. A configured property value cannot replace evidence of binding and rendered output.
- [ ] Desktop / Tablet / Phone Variants are clear and applied to page instances.
- [ ] Tablet uses a clear single line or Closed/Open Drawer according to the space and input contract.
- [ ] Phone retains only the Logo and necessary entry points. Core navigation works independently of the Footer.

### Drawer, Dropdown, and Repeated Rows

- [ ] Distinguish overall Navbar state, independent Menu disclosure state, Row feedback, and the page's current-route configuration. Avoid duplicating Navbar Variants for combinations of content.
- [ ] Configure Row Content, Link, Icon/visibility, Padding, and Gesture styles through actual Properties/Instances. A CMS list repeats only one Row template, with the Archive link separate.
- [ ] Variables, controls lookup, and actual bindings agree. Nested Component Triggers retain valid Event interfaces, and the state action is on the correct owner.
- [ ] Check text, Link, visibility, and CMS overrides in the primary and affected replicas. Do not overwrite the Open state with hidden default values.
- [ ] The shared Navbar contains the Menu Trigger. Its touch target satisfies the approximately 44px contract. Tablet has an appropriate trigger when using a Drawer.
- [ ] Verify a visibility-toggle Drawer against the direct expansion contract. A continuous height reveal keeps the same content, bounded Closed height, clipping in both states, and auto height on the outer instance.
- [ ] Attach a Relative Overlay directly to the Trigger when used. The panel retains margins, collision handling and closing work correctly, and the trigger→panel gap does not cause premature dismissal.
- [ ] Core pages and CTAs have real destinations, and Close is reachable. A Drawer with long content has a usable viewport and scroll path independent of the Footer.
- [ ] Complete the overall sequence in Preview — Open → Close → Open → disclosure Open/Close → real child link. Check root tap, child link, and nested Event propagation.
- [ ] Verify first, last, and longest CMS titles, 320px and wide screens, keyboard/focus, touch, and reduced motion as applicable. Explicitly mark unperformed checks Blocked.

Make the following repairs as needed.

- For a model mismatch, follow the [Navbar owner](Basic/patterns/navbar-footer.md#responsive-variants) to repair the appropriate drawer, anchored panel, or modal mechanism. Avoid converting everything to a Relative Overlay.
- If links or scroll behavior disappear after conversion to a component, check definition→instance→breakpoint bindings and state-specific overrides.
- If Current exists only on a hidden branch, a CTA lacks a valid link, or nested taps conflict, repair the actual owner and recheck affected states. A property's presence alone cannot establish Pass.

---

## 11. Footer

- [ ] The Footer is a shared Component serving all pages through the selected Shell strategy.
- [ ] Include the Brand, tagline, navigation, CTA, and necessary supporting information confirmed for the project.
- [ ] Add address, hours, phone, Email, and Social only when factual information exists.
- [ ] Phone, Email, maps, and external links use real protocols and destinations.
- [ ] Copyright and Demo declarations match project status.
- [ ] Leave sufficient whitespace above and around the content. Avoid edge contact or a crowded first row.
- [ ] Column counts or reading structures on Desktop / Tablet / Phone fit the actual content.
- [ ] If the user explicitly specifies a special Phone style, record it in Decisions and ensure there is no overflow.
- [ ] Separate links into individual Layers so Link, Hover, and spacing can be set independently.
- [ ] Footer Hover does not scale, get clipped, or displace adjacent content.
- [ ] All page instances use the correct Footer Variant, colors, and links.
- [ ] In Preview, click at least one page link, one CTA, and one external/protocol link.

Make the following repairs as needed.

- If facts are missing, omit invented contact information and keep only confirmed navigation and CTAs.
- Consolidate bare copies across pages into a shared Footer Component. When the Shell is stable, consider centralizing it further in a Layout Template.
- For crowding on Phone, adjust content order, column count, and gap. Shrinking the font alone is insufficient.

---

## 12. Page, SEO, and Semantics

For template delivery, use the [SEO verification procedure](Basic/workflows/preflight-audit.md#template-seo) to distinguish draft configuration from published output.

- [ ] The Page has a clear purpose and primary CTA.
- [ ] Unique Page Title.
- [ ] Distinct Meta Description.
- [ ] Exactly one primary `h1`.
- [ ] Appropriate `h2` tags for main Sections and `h3` tags for subsections.
- [ ] Page paths are clear and production navigation avoids Draft pages.
- [ ] The favicon, Open Graph, and necessary sharing information are configured.
- [ ] No Lorem Ipsum, unexplained placeholders, or unsourced facts.
- [ ] Navbar, Footer, CTA, and Contact / Visit information are actionable.
- [ ] Decide how to handle Alt for every image.
- [ ] Check 320 / 390 / 810 / 1200 / 1440+.
- [ ] Complete at least one targeted Preview.

Make the following repairs as needed.

- Batch repairs by category for Metadata, Heading, Alt, and Links.
- Font size cannot substitute for HTML Heading semantics.
- The Page cannot reach Done until it passes this section.

---

## 13. CMS

- [ ] Use CMS only when frequent additions, removals, reordering, structured fields, categorization, or detail pages are needed.
- [ ] Avoid forcing small amounts of static content into CMS for an impression of professionalism.
- [ ] Field names are clear, default content is complete, and no test fields or records remain.
- [ ] Categories, sorting, and editing entry points are understandable.
- [ ] Long titles, different image ratios, and missing optional fields preserve the layout.
- [ ] Content matches brand facts.
- [ ] Marketplace projects include brief editing instructions.

Make the following repairs as needed.

- For repeated structures without a need to add or remove records, switch to Component + Properties.
- If CMS overhead outweighs maintenance value, keep the static structure and record the decision.

---

## 13A. Forms

- [ ] The Form collects only information necessary to fulfill the user's goal. Omit unnecessary fields.
- [ ] Every input has a visible, clear Label associated with its control.
- [ ] Placeholder text never replaces a Label.
- [ ] Email, Phone, URL, and other fields use the correct input types.
- [ ] Required, optional, error, submitting, success, and failure states are clear.
- [ ] The Submit Button uses a maintainable shared Button Component / corresponding state Variant.
- [ ] Keyboard order, Focus, Enter submission, and the return path after errors work.
- [ ] Phone inputs and Submit have appropriate touch target sizes without horizontal overflow.
- [ ] Privacy, data destinations, and third-party dependencies match project facts.
- [ ] Actually complete one successful submission in Preview. If a real submission is unavailable, explicitly mark it Blocked and do not claim it passed.

Make the following repairs as needed.

- For missing Labels or incorrect semantics, correct fields in batches. Visual changes alone are insufficient.
- For incomplete Submit states, add Pending / Success / Error / Incomplete Variants or clear feedback.
- For an unauthorized external service, retain a reviewable structure, record Blocked, and avoid connecting a fictitious endpoint.

---

## 14. Accessibility and Focus

- [ ] Body text size and color contrast support comfortable reading.
- [ ] Focus states are visible.
- [ ] Keyboard order matches the visual order.
- [ ] Hover information remains available through touch and keyboard.
- [ ] Button / Link names describe the outcome of the action.
- [ ] Overlay, Lightbox, and Form preserve focus.
- [ ] Overlay / Lightbox has a clear Close control and native exit path.
- [ ] Reduced Motion preserves content, navigation, and feedback.
- [ ] Decorative images have empty Alt and informative images have meaningful Alt.

Make the following repairs as needed.

- For insufficient contrast, repair the semantic Color Style. Avoid ad hoc color changes on individual nodes.
- For information available only on Hover, add a clickable, focusable, or persistent presentation.

---

## 15. Performance, Maintenance, and Framer Review

- [ ] Image dimensions match actual containers.
- [ ] Animation is restrained and continuous movement serves a clear purpose.
- [ ] No unused Code, duplicate Components, duplicate Variants, or test CMS fields.
- [ ] Adding one item requires only duplicating an Instance and changing Properties, with no expansion of the component Variant set.
- [ ] Core visuals are editable through Styles.
- [ ] Core content is editable through Properties / CMS / Fill.
- [ ] Core structure is editable through shared Components.
- [ ] Third-party dependencies and permissions are clear.
- [ ] Resolve invalid / rejected attributes, visible zero-size layers, unexpected overlap, and hover clipping introduced this round.
- [ ] Assess and record Warnings such as intentional sticky overlap. Avoid clearing them mechanically.

Make the following repairs as needed.

- Prioritize new errors. Address existing Warnings only when they affect the current scope.
- Remove temporary components, empty variables, and test content.
- Preserve explicit design intent when addressing Warnings.

---

## 16. Marketplace Template

Use [Template packaging](Basic/workflows/Template_Packaging.md) for ownership and [packaging scope](Basic/workflows/Template_Packaging.md#choose-the-scope) for permission. Apply only requested rows. Treat edit instructions as review criteria in audits and as proposed values in preparation-only work. A guide-only revision stays on the existing Design Page.

- [ ] Verify [text SEO](Basic/workflows/preflight-audit.md#template-seo) for draft settings, page overrides and CMS samples. The owner handles artwork and uploads.
- [ ] Write and verify image alt text across pages, component sources and overrides, CMS fields and galleries. Confirm meaningful alternatives, intentional decorative uses and unchanged sources and bindings.
- [ ] Proofread visitor text, CMS samples, component labels and guide instructions. Correct clear spelling errors and preserve approved names and copy.
- [ ] Run §4 separately for web pages, internal stacks in local component definitions and variants, and every nested Design Page stack. Verify numbered image siblings in each guide step.
- [ ] Report [Scroll Section coverage](Basic/standards/layer-naming.md#scroll-section-naming) separately, including targets referenced only by effects and any unresolved ID or link mismatches.
- [ ] Audit [Text Styles, Color Styles, CMS (collections, fields and items) and Component Variables](Basic/standards/layer-naming.md#styles-cms-and-variable-naming) separately from layer names. Confirm clear buyer-facing names with no defaults, placeholders, duplicates or code-like abbreviations; preserve bindings, published slugs, React prop keys and instance overrides, and recheck affected SEO or guide references (report `N/A` if a template has no CMS).
- [ ] Put all component category folders inside one Assets folder named `Component`. Keep primary text styles in `Text` and primary color styles in `Color`. Preserve bindings, references, instances, exports, breakpoint variants and external-library folders, then read back the nested folder coverage.
- [ ] For full packaging, verify the [shared draw.io sitemap](Basic/workflows/Template_Packaging.md#shared-drawio-sitemap). Confirm one matching tab, current Canvas pages, CMS hierarchy, section order, legibility and unchanged unrelated tabs. Report the file and tab.
- [ ] For a full package, verify the [Home side cards](Basic/workflows/Template_Guides.md#home-side-cards), their separate destinations and placement outside public breakpoints. For preparation alone, supply proposed text, links and placement.
- [ ] Check the [five Design System boards](Basic/workflows/Template_Guides.md#design-system) against the current Canvas. Verify title-only headers, the template’s own visual language and linked component instances. Follow [guide acceptance](Basic/workflows/Template_Guides.md#acceptance) for editable instructions, screenshot spaces and unchanged public routes.
- [ ] Check [Price, Link and Byline](../.agents/skills/project-description/SKILL.md#description-file-format). Preserve owner entries and leave new owner fields blank. For a standalone component, verify the Component URL against the source export.
- [ ] Omit social media drafts from project, template and component descriptions. For websites and templates, verify that the [Ken Studio Overall Introduction](../.agents/skills/project-description/SKILL.md#ken-studio-web-design-detail-page) matches the first Overview paragraph exactly.
- [ ] Verify the requested descriptions, claims, output locations and support details. Check [remix link delivery](../.agents/skills/project-description/SKILL.md#remix-link-delivery) in each applicable Stripe and Marketplace description, then recount the final copy.
- [ ] Check each Stripe section for a separate [payment confirmation](../.agents/skills/project-description/SKILL.md#stripe-payment-confirmation). Match the name, remix URL and support email to the product. Flag missing or inactive delivery details and exclude the message from public copy and its character count.
- [ ] Read back authorized non-image settings and check edited text and link targets against approved values.
- [ ] Close with §18. Keep [owner work](Basic/workflows/Template_Packaging.md#owner-responsibilities) separate from the agent result.

The [Marketplace standard](Basic/standards/marketplace-guidelines.md#quality-review) and §17 remain available for separately delegated release and website audits.

---

## 17. Part / Page / Website Preflight

### Section Done

- [ ] Complete Styles, Component decisions, images, Alt, Links, and Headings.
- [ ] Desktop, Tablet, and Phone all work.
- [ ] Complete necessary Motion / Interaction.
- [ ] Targeted readback reveals no structural omissions.

### Page Done

- [ ] Content and primary actions are complete.
- [ ] Metadata, one h1, and main h2/h3 headings are complete.
- [ ] Navbar, Footer, CTA, and Contact / Visit are actionable.
- [ ] Image Alt is complete.
- [ ] Behavior is appropriate at 320 / 390 / 810 / 1200 / 1440+.
- [ ] Targeted Preview has passed.
- [ ] Where applicable, verify the result against the `Visual Direction Contract` and move it from `Ready` to `Pass`. Structural status and Visual status must each be `Pass`.
- [ ] The Page has representative static whole-page visual evidence for Desktop / Tablet / Phone to assess composition, color rhythm, asset allocation, and sibling-page differentiation beyond structural values.

### Website Done

- [ ] Layout Template, Navbar, Footer, Buttons, and core Styles work as intended.
- [ ] All production pages appear in the Build Status Matrix maintained by the project's current status owner.
- [ ] Complete favicon, Open Graph, Links, Accessibility, and Performance.
- [ ] Actually verify key interactions such as Sticky, Overlay, Lightbox, and Form.
- [ ] Run `Framer/Basic/workflows/preflight-audit.md`.
- [ ] Record Exceptions and Missing items.

Use this required review output format.

```text
Scope: Section / Component / Page / Website
Status: Pass / Fix Required / Blocked
Structural status: Pass / Fix Required / Blocked
Visual status: Pass / Fix Required / Blocked / N/A — reason
Pass:
Fix Required:
Blocked:
Verified widths:
Verified paths:
Shared components:
```

---

## 18. Tokens, Sessions, Screenshots, and Recovery

- [ ] Keep the confirmed Framer MCP project and branch throughout the task. Reconfirm them and refresh the targeted read if context is lost.
- [ ] Save Page, Component, Variant, Instance, and target IDs after the first read.
- [ ] Use targeted reads and limit depth and properties to the current decision.
- [ ] Narrow the scope immediately when output begins to truncate. Stop printing the full page tree.
- [ ] Write known structures in one batch without splitting similar changes into many calls.
- [ ] After editing, read back only the target nodes, instances, and breakpoints.
- [ ] Follow [evidence selection](Basic/workflows/image-workflow.md#evidence-selection) to choose structural, static visual, or actual interaction evidence. Avoid repeated checks of unchanged states.
- [ ] If the API times out or a tool returns no output, read the current state first. Do not resubmit the same write.
- [ ] Image inspection has a fallback. Do not let a visual tool block the entire Framer task.
- [ ] Before visual inspection, record one checkpoint in the canonical Recovery owner when persistent updates are authorized. Keep it in temporary context if the audit forbids writes.
- [ ] For authorized project updates, keep one Recovery checkpoint covering the project, branch, page, component, variant, instance, breakpoint and completed scope as applicable.
- [ ] For authorized record updates, synchronize the manifest and its existing Status and Recovery owners. Record durable decisions once. For [Code Component Lab](README.md#code-components), finish the manifest’s “Update the project” steps even when only a page, sample or shared setting changed.
- [ ] For eligible implementation work, use the project’s own repository and save its [closeout receipt](../History/workflow-observations/README.md#closeout) in Current Status.

Use this recommended unit of work.

```text
1 targeted read
→ 1 batch apply
→ 1 targeted review
→ User visual confirmation or 1 necessary key Preview
→ Self-review and repair for the corresponding Part in this file
```

---

## Final Principle

The Checklist keeps fundamental requirements from slipping away in a long context. It should add no unnecessary length to the report.

Within current authorization, the Agent should complete the following cycle beyond simply listing outstanding problems for the user.

```text
Identify the issue
→ Locate the responsible layer
→ Repair in batches
→ Recheck the affected scope
→ Record the result
```

Proceed to the next Part or report completion to the user only after passing the Checklist applicable to the current Part.
