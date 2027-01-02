# Framer website baseline

This document defines the minimum completion standards for every Framer website. It applies to a Section, a Page or a full Website.

It leaves the visual style open and preserves each project's Brand Voice, Style Guide and Inspiration. It ensures that a visually successful site also has a coherent system, responsive layouts, interactions, semantics, accessibility and a maintainable structure.

## Related guidance

- Find project facts and scope in `Content_Library/<project>/PROJECT.md`.
- Follow the execution sequence in `Framer/Basic/workflows/build-checklist.md`.
- Find default structures in `Framer/Basic/patterns/pattern-recipes.md`.
- Check for omissions before completion with `Framer/Basic/workflows/preflight-audit.md`.
- Apply additional Marketplace requirements from `Framer/Basic/standards/marketplace-guidelines.md`.
- Start at `README.md` for specialist guidance by task.

Include the baseline in the Definition of Done during the initial build. Do not wait for final polish to check it.

---

## 1. First principles

A finished website must satisfy all of these requirements together.

```text
Visual layer: brand, composition, typography, images and content narrative
System layer: Text Styles, Color Styles, Components, Variants and CMS decisions
Interaction layer: Links, Hover, Sticky, Overlay, Lightbox and Forms
Semantic layer: Metadata, Headings, Alt, button and link semantics
Responsive layer: genuine adaptation to Desktop, Tablet and Phone
Delivery layer: naming, performance, QA, maintenance instructions and release preparation
```

The visual layer alone cannot establish completion.

Answer these questions before starting.

- Who is the intended user?
- What does the site help them understand?
- What is the site's most important action?
- What purpose does each page serve?
- Are the brand facts, content and assets sufficient?

Mark absent factual content `Missing`. Never invent addresses, prices, opening hours, personnel or contact details.

---

## 2. Brand and visual quality

Define a clear Brand Direction covering the following areas.

- Brand personality
- Core concept
- Visual memory point
- Typography direction
- Color direction
- Image strategy
- Motion character

Avoid these pitfalls.

- A mechanical template structure of Hero + Cards + CTA.
- Changing only images, colors and text.
- Averaging all Inspiration into a single undifferentiated direction.
- Trendy visual language unrelated to the project.
- Flashy motion that masks content and hierarchy problems.

Organize the page to serve the brand narrative and conversion. Avoid adding a Section solely because other sites usually have one.

---

## 3. Style System

Minimum Text Styles

- Display / H1
- H2
- H3 (when needed)
- Body Large
- Body
- Caption
- Functional labels where needed. Follow the [essential design rule](../../../.agents/skills/design-taste/SKILL.md#essential-design-rule).
- Button Label

Minimum Color Styles / Variables

- Background / Base
- Background / Inverse
- Surface
- Text / Primary
- Text / Secondary
- Accent / Primary
- Border / Divider
- State / Hover
- State / Focus

Requirements

- Establish Styles before building pages in batches. Avoid retrofitting them all at the end.
- Name Styles by purpose. Avoid temporary color values and page names.
- Reuse a single Text Style for the same semantic role on page text outside components. Inside reusable components, do not bind text layers to a Text Style preset—match the style's parameters explicitly per device variant per [Component text contract across three devices](#component-text-contract-across-three-devices).
- Prefer Color Styles/Variables for page backgrounds, primary text, brand colors, buttons, Navbar, Footer, Overlay and Link States, and Text Styles for ordinary page text outside components.
- Allow a few justified local exceptions. Direct styling must never become the primary system.
- When an equivalent named Color Style / token exists in the project, reference that token. Never enter the equivalent hex or RGB value directly. For example, use the project's `Pure White` for `#FFFFFF` and `Deep Navy` for `#172B3A`. Later color changes then require only a system definition update, which existing instances inherit together.
- Before adding, replacing or extending project colors, explain the purpose, affected surfaces/states and why existing tokens are unsuitable. Obtain explicit user permission. Never create a new color for a local effect without permission.

Assess Heading semantics separately from visual Style.

- Use `h1` for the page's main heading when the content relationship supports it. The largest H1/Display Style is optional.
- Use `h2` for major Section headings when hierarchy warrants it. A more restrained existing visual Style may suit the composition.
- Use `h3` for genuinely subordinate content. Never promote an ordinary label or project name to a Heading just to complete a Checklist.
- Visual prominence alone never makes an Eyebrow, price or label a Heading.

Apply semantics with purpose and protect the page from unsuitable semantic presets.

- Determine the content's role before choosing a tag. If the page has no genuine main heading, do not tag unrelated text as `h1` simply to supply an `h1`.
- Decide tag, font role, size and line height independently. `h1` does not mandate the largest site-wide font size, and `p` permits more than the smallest body style.
- If an H1/H2/P preset causes overlap, clipping, disruptive wrapping or imbalance against an image, first select a suitable existing visual Style or local responsive value. Avoid retaining an unsuitable preset by habit.
- Never avoid hierarchy by demoting everything to `p`. The final criteria are correct content relationships, sound visuals and a sequence that makes sense to screen reader users.

### Heading footprint and visual weight take priority over preset size

Evaluate a heading's HTML semantics, Text Style and final visual size independently. `h1` identifies the main heading's relationship to the page. Its visual area can vary across the site. Treat Display or H1 Style as a reusable starting point that permits layout overrides.

- Before placing a Desktop heading, assess character count and word length, expected line breaks, available container width, actual footprint of the heading Frame in the Section, and the weight of adjacent images/body copy. Also determine whether the heading opens the page, marks a Section transition or anchors the composition with a single word.
- A short heading, especially a single word, can occupy too little area at the default H1 size to carry the opening. Keep the `h1` tag and increase local font size or adjust width or tracking to give the heading the space it needs.
- At the same H1 size, a longer title may fill the first screen across several lines, crowd images or body copy and disrupt whitespace. Keep the correct `h1` tag. Restore balance according to the container and narrative role by reducing the local font size, narrowing the Frame, adjusting line height or setting a reasonable max-width.
- Two headings tagged `h1` can have different sizes. An existing shared Text Style never removes the need to account for title length. Compare actual space occupied and weight relative to adjacent elements before relying on CSS/Framer font sizes alone.
- Follow this order. Confirm text role and tag → check Frame width/max-width and expected line count at the current breakpoint → evaluate visual footprint and weight of nearby content → select a local font size, tracking, line-height or width override. Never compensate for an unbalanced heading with an incorrect tag, absolute positioning, clipped text or arbitrarily smaller body copy.
- Reassess every Desktop adjustment on Tablet and Phone. When heading length, line breaks and available width change, avoid blindly inheriting the Desktop size or footprint ratio.

In AURELIA, the one-word heading `menu` on `/menu` is an `h1` set at 200px on Desktop to anchor the opening. The longer `A meal begins long before the table.` on `/about` retains `h1` semantics and uses 96px at 70% width for a balanced first screen. Each choice works because of its total weight in the composition. A shared visual H1 size is unnecessary.

Define an explicit responsive type strategy. Avoid shrinking Desktop sizes ad hoc for Phone on each page.

---

## 4. Components, Variants and Properties

Prioritize Components for structures shared across pages or repeated frequently.

- Navbar
- Footer
- Buttons
- Product / Menu / Project Cards
- Contact Info Rows
- Form Fields
- Other structures that actually repeat

Use Variants to represent state or structure.

- Desktop / Tablet / Phone
- Light / Dark
- Default / Hover / Active / Disabled
- Compact / Expanded

Use a Property, Fill or CMS for content differences.

Within the same row, card or project template, prefer exposing editable content such as title, number, Meta, status, image, base Fill, Hover Fill and Link as Component Properties / Variables. Set their values on the page Instance. Avoid duplicating each project as a content Variant.

Recommended structure

```text
ArchiveOptionRow
├── Desktop
├── Phone
└── Desktop Hover

Instance Properties
├── Number
├── Title
├── Meta
├── Surface
└── Hover Surface
```

By default, `Desktop Hover` is the only pointer hover state. Unless project evidence calls for a different input model, use Hover for Desktop and Tablet pointer feedback and Press / Tap for Phone touch. Avoid automatically duplicating the Hover Variant. If a particular project requires an external pointer state on Phone, first prove the need in an actual Preview and add only the minimum necessary variant.

### Interactive row default surface

For every visible Row / Stack that changes background on Hover or Press, first explicitly assign the row container in Default the same named Color Style / token as its immediate parent surface. Never rely on transparency looking identical. Hover / Press should change only from this explicit Default surface to the feedback color while preserving the existing geometry. When the pointer leaves or the press ends, Framer returns to the same defined surface, preventing flashes as transparent layers reveal what is beneath. For example, the Default fill of `Services All Row` on a Pure White menu should reference the `Pure White` token and switch to the Slate Blue token only on Hover. If the parent surface color later changes, update the interactive row's Default fill at the same time.

### Card surface, padding and external colour controls

When a reusable card can sit on a background different from its own surface, the Component Definition owns the complete inner edge: apply one intentional padding value to the visible card surface so its image and text content share the same inset. Do not leave a text stack flush against a distinct card fill merely because the default surface happens to match the surrounding page.

- Expose the card's `Surface Color` and the independently meaningful text colours (for example Label, Title and Meta) as Component Properties / Variables when buyers or page Instances may need to adapt the card to a different background.
- Keep CMS responsible for record content and images; it should not be the workaround for a presentation-only surface or text-colour decision.
- If the image is intentionally full-bleed, make that a deliberate media-frame contract and give the text surface its own explicit padding. The image/text edge relationship must still be visually intentional.
- Keep Default, Hover and other visible variants on the same padding and colour-variable contract unless their state specifically requires a documented contrast change. Do not solve a hover mismatch by creating a content-specific Variant.

Failure mode: a card appears aligned only while its surface blends into the parent, then looks broken as soon as its fill changes. Repair the Definition rather than each CMS Instance: add the visible-surface padding, bind the root fill and relevant text nodes to exposed colour variables, then verify a Default sample, any visible state, and one page Instance with a contrasting surrounding background.

Verified project-derived example: Summit Roofing Project Card, 2026-10-04. Its unpadded dark root made the CMS text visually flush when placed on a different background; the repair added 20px root padding and external Surface / Label / Title / Meta colour controls while retaining CMS image and text bindings. This is evidence for the decision rule above, not a required universal 20px value.

Reserve Variants for actual structural or state differences such as Desktop / Phone and Default / Hover. Adding a project usually requires just one Instance with the corresponding content. Avoid adding a set of content Variants.

Prohibited practices

- Meaningless names such as `Variant 2` and `Copy`.
- Creating a Variant with the same structure for each different photo.
- Duplicating Desktop, Phone and Hover content Variants for every project record.
- Retaining two duplicate Properties for the same title or state.
- Creating dozens of states for a simple effect.
- Turning a one-off Section into a component just to increase the component count.

After creating a component, return to its instances to check Variant, Properties, Link, Effect, Hover, Cursor and overrides at each breakpoint.

### Sizing contract between component internals and external instances

#### Code component sizing

Use this when building or repairing a Framer React code component. Start with a single instance in its intended Stack. Check its static bounds, heading gap and following sibling before adding motion. For a repair, reproduce the failing combination first. Keep the original settings for comparison.

**Property controls.** Leave out helper text beneath Framer code component settings unless the user explicitly requests it for those controls. When creating or editing a component, check `addPropertyControls` and omit unrequested `description` fields, including those on nested controls. Keep labels concise and show units where useful. When removing help text, verify that control keys, labels, values, defaults and behavior stay unchanged.

**Separate three decisions.** The Stack allocates space and owns the gap. Framer Size sets the layer’s width and height modes. Image Fit (contain the whole photo) and Fill (cover and crop) control the pixels inside that layer. Neither determines the layer’s Fit Content height.

| Symptom | Check first | Repair and verify |
|---|---|---|
| Fill outlines the correct frame but the photo is smaller | Measure the Stack, selected layer, inner photo viewport and visible pixels separately. Look for hidden percentage limits, a saved design height, viewport caps, a contain crop or guide space charged twice. | Use the full content width for the photo. Let the source ratio resolve a Fit axis. Keep overlays and motion travel independent. Check the four edges at full reveal. |
| Fit Content disappears or reads 0 × 0 | Which in-flow child supplies each axis? Look for absolute overlays, size containment or a percentage child waiting for an auto parent. | Supply a measurable in-flow box. For Fit × Fit give it a preferred width constrained by the available space and a ratio or other independent height. An aspect ratio alone cannot resolve two unknown axes. Test before and after image load. Switching to Fill only masks a broken Fit path. |
| Phone inherits a tall Desktop box | Compare actual inner width, image ratio and insets with saved heights, minimums and viewport units. | Derive Fit height from the width the Stack actually grants. Remove stale minimums and legacy height caps from native image Fit calculations. Keep explicit Fixed height authoritative. Retest a narrow Stack on a wide screen. |
| The frame matches but the image jumps in Preview | Compare the artwork rectangle, crop, focal point and guide insets at the same viewport, layer width and progress. | Use the same geometry in static and live rendering. Limit the artwork only where the available space requires it. Keep the scroll distance out of the artwork calculation. |
| A heading gap grows or the next item overlaps | Measure heading bottom to **layer top** before pinning, then layer top to **artwork top**. Inspect the next sibling after release. | Preserve normal flow on entry. Apply a sticky offset only when the layer reaches it. Reserve travel once in the layout, outside the visible frame. Avoid centering a short frame inside a full-screen spacer on entry. |
| Pinning fails only inside a Stack or only at Fixed height | Inspect the actual scroll container, ancestor overflow, wrapper height, available travel and sibling positions. | Separate visible height from the scroll range. A short Fixed frame must still scrub the requested distance. For clipping without scrolling, consider [Clip](https://www.framer.com/help/articles/overflow-clip/) on the owning layer when in scope. Preserve intentional scrollers. Verify that forward and reverse travel reach both endpoints with the heading and next item present. |

**Implementation order**

1. Declare both `@framerSupportedLayoutWidth` and `@framerSupportedLayoutHeight` for the modes actually supported. Use `any` or `any-prefer-fixed` only when both paths work. Intrinsic annotations set insertion dimensions. Confirm that the rendered root still measures on Fit. Merge Framer's `style` on that root and honor the assigned axes, including a percentage inside a sized wrapper. See [Framer auto-sizing](https://www.framer.com/developers/auto-sizing).
2. For a width-driven, uncropped photo, start with `imageWidth = availableWidth − left − right` and `imageHeight = imageWidth × sourceHeight / sourceWidth`. Add vertical insets and any in-flow caption once. Use the same crop and coordinate transform for the photo, mask, strokes and reveal. Constrain excessive padding so a narrow layer remains drawable. Preserve the agreed crop for bounded frames.
3. Give unloaded or missing media a stable fallback. Prefer normal layout. If measurement is needed, observe the component's own box, avoid feeding its calculated height back into width, and disconnect observers on cleanup. Recalculate after resize, image replacement and changes to labels or asymmetric padding. Try zero and asymmetric padding. Replace the preset with both portrait and landscape photos. Confirm paths and masks update with the image and alignment survives a resize.
4. Keep one shared export and stable control keys. Use Framer Size for dimensions. Keep runtime fallbacks in sync with supported [property controls](https://www.framer.com/developers/property-controls). Compare a fresh insertion with customized instances, including inherited values that may follow changed defaults. Check the displayed fallback image and the picker separately.
5. For animated work, use [useIsStaticRenderer](https://www.framer.com/developers/components-reference) for an inspectable still. Share the artwork calculation with Preview. Test the selected trigger, mode changes and reduced motion. Remove stale scroll space and listeners on mode change or unmount. For interactive controls verify touch and keyboard access where applicable.

**Image components in Stacks**

Follow [Framer’s Fill and Fit lesson](https://www.framer.com/academy/lessons/framer-fundamentals-sizing-to-fill-and-fit-content) for space allocation. The following implementation rules apply to components that should edit like a native image. Compute from the space actually allocated by the parent, including its padding, siblings and gaps. A Fill axis needs a parent able to allocate it.

| Framer Size | Image behavior |
|---|---|
| Width Fill or Fixed, Height Fit | Use the assigned content width. Derive the natural height from the decoded image ratio. Only real in-flow insets and captions add height. |
| Width Fit, Height Fixed or Fill | Derive preferred width from the assigned height and ratio. Respect the available width, then apply the requested crop if constrained. |
| Fit on both axes | Supply a nonzero preferred width with a parent limit and an in-flow ratio box. Keep a stable loading fallback. Measure again on replacement. |
| Both axes assigned | Honor both dimensions. For an image crop control, default to Fill (cover). Offer Fit (contain) to show the entire photo where useful. Preserve proportions. |

Use [responsive images](https://www.framer.com/developers/property-controls) with alt text and available source variants. [Object fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit) determines how pixels occupy the media box. [Aspect ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio) can resolve an automatic dimension. A larger moving image may be clipped by a stationary viewport. Check effective coverage after clipping throughout travel. Keep decorative bleed outside the calculation of the media rectangle. An SVG image, its tracing and its mask must share the same scale, alignment and crop.

#### Code component verification

Use the affected rows during implementation and again after the fix. For a new component exercise every supported axis combination. For a narrow repair include the failing case, the adjacent working mode and any shared paths touched.

| Test | Expected evidence |
|---|---|
| Fit × Fit, Fill × Fit, Fixed width × Fit | Nonzero bounds in isolation and in a Fit-height Stack. Resize through the target breakpoints and a narrow parent. No inherited blank height or horizontal overflow. |
| Image inside a Stack | Compare the actual photo viewport against the assigned content box within 1 CSS px. Test landscape and portrait, Fit width × assigned height, both axes assigned, and a narrow Stack on a wide screen. At full reveal, Fill covers all edges and Fit shows the entire source. Vary guide extent, crop, and scroll progress without changing the box. |
| Same width, change Fit height to its measured Fixed value and back | Frame, artwork, crop and pre-pin gap agree within pixel rounding. Test a deliberately shorter Fixed height too. The frame honors the new value and the trigger still works. |
| Replace content or change defaults | Inspect the shared source, fresh instance, existing overrides and breakpoint inheritance. Check padding, labels, alt text and replacement geometry. Preserve unrelated photos and settings. |
| Pinned or interactive | In real page Preview check entry, middle, completion, release and reversal. Include a preceding heading and following sibling. Record any unsupported or unobserved state. |

For each case record viewport, parent width, sizing modes, layer and artwork bounds, relevant gap, state and evidence source. Follow [evidence selection](../workflows/image-workflow.md#evidence-selection). A clean compile and Canvas readback prove only the properties observed there. Report a reproduced failure as **Fix Required**. Label local browser results separately. If live behavior cannot be observed, accept explicit user confirmation only for the path they actually checked. Mark remaining required Preview checks **Blocked**.

**Regression example · Code Component Lab, Draft Reveal, 2026-12-28.** The user's screenshots and the project's workflow observations document a collapsed Fit × Fit image and a Phone layer inheriting 573 px. In the local 390 × 844 browser test, a 366 px layer with 64 px guide padding and labels off measured 286.64 px on Fit. Fixed stayed at 225 px. The initial gap fell from 341.5 px to the configured 32 px. Framer Canvas confirmed the Fixed layer and gap. Native Preview playback remained unverified. These measurements describe an earlier fixture only. The later full-width repair separates guide extent from photo size. For a 3200 × 2133 image at 1136 px content width with no caption, Fit height is about 757 px. Test the rendered image as well as the layer.

### Width ownership for bordered rows

When long bordered components such as FAQs, expandable story rows and chapter rows should follow the available page width, avoid arbitrary `max-width` limits on the component root, external Instance or containing List just for visual neatness.

- Available space in the parent Section and Fill on the Instance determine width. The component controls horizontal Padding, borders/dividers, touch areas and relationships among internal content.
- Reserve `max-width` for an internal text Wrapper that genuinely needs line-length control or a verified fixed geometry contract. Never use it to set the width of the entire bordered row.
- If the border stops responding when Preview widens, inspect width ownership in order through the component root, page Instance, nearest parent List/Stack and Section. Never compensate by stretching images, fixing widths in pixels or using Absolute positioning.
- At minimum, check border continuity, legibility and image proportions in collapsed and expanded states on Desktop, Tablet and Phone and in narrow and widened Preview.

This sizing principle permits different internal structures across components. AURELIA's `EveningChapterRow` and `FAQ Row` provide corresponding evidence in the current project.

### Component text contract across three devices

Do not bind text layers inside a reusable component to an established `Text Style` preset. Framer has a platform limitation/bug where responsive breakpoints defined on a `Text Style` (Desktop / Tablet / Phone) do not switch inside Component Editor variants: the Component Canvas renders Text Styles at their default Desktop size while Page Breakpoints apply the smaller Tablet / Phone sizes at runtime. This causes silent height and offset mismatches between the component editor and live pages (for example, clipping an offset-positioned Phone menu pill above the viewport).

- **Inside components:** Detach or omit `Text Style` presets on every text layer. Use the project's Text Styles strictly as the visual reference and enter the matching font family, weight/axes, size, tracking, line height, paragraph spacing, color token and casing directly on the text layer, overriding sizes per responsive component variant (`Desktop` / `Tablet` / `Phone`) so they follow the style's breakpoint values. Avoid ad hoc font changes or a separate type system.
- **Outside components (on page breakpoints):** Keep using shared `Text Style` presets normally—responsive Text Style breakpoints work as expected on page text outside components.
- Every component with responsive text must keep matching device variants (such as `Desktop`, `Tablet` and `Phone`) and explicitly override text values and available width for each device inside its Variant.
- The Page Instance must select the Component Variant matching its page breakpoint. Never let Phone continue inheriting Desktop text sizes.
- Text Style remains the single source for ordinary page text and system reference. The project's current manifest, active decision or component record must trace manually entered component values to the corresponding Style's L / M / S parameters.
- Handle text size separately from HTML semantics. A page can have only one `h1`. Components may use H1 visual proportions, but must retain the correct `h2` / `h3` semantics when they do not serve as the page's main heading.
- **Verification:** Confirm zero `textStylePreset` bindings remain on text nodes inside the component's Primary and Replica variants, verify font/size overrides match the referenced Text Style on every device variant, and check rendered appearance both in the Component Editor and on page breakpoints.

A component must function in the context of its page. Whenever it contains fixed coordinates, clipping windows, horizontal or vertical tracks, Absolute content or pixel-based motion, first define and maintain the relationship between internal component dimensions and the available size of the page instance.

- Match Desktop, Tablet and Phone Component Variants one-to-one with the breakpoints selected for external Instances. Never retain a Desktop Variant on a Phone page or let a Tablet Instance inherit incompatible fixed dimensions.
- The external Instance's `width`, `height`, `max-width` and parent Stack allocation must accommodate key internal Fixed containers. Internal dimensions can be fixed. The external root can use Fill / Fit / an explicit max-width according to content. Both must follow the same sizing model.
- When internal elements such as an Image Viewport, slide, number reel or text reel use pixel coordinates, changes to the available external width or height require recalculating internal Fixed values, pitch, clipping windows and state offsets together or switching to the corresponding Variant.
- A correct appearance on the Component Canvas is insufficient. Put the instance back in the actual Section. In external Preview on Desktop, Tablet and Phone, check the first, middle and last items and alignment after changing the parent width.

### Padding owned by the component

- A reusable component owns its horizontal Padding. Whenever that Padding determines visible bounds, the hover/pressed surface, a divider, image crop, touch area or available width for an internal Fixed container, set it on the component's Desktop / Tablet / Phone Variant roots or visible internal Stack. It must work independently of any particular page Section's horizontal Padding.
- The outer page Section owns the background and vertical rhythm. A List / Stack around components handles only order, spacing, alignment and available width. If it also owns every component's left and right insets, the Component Canvas cannot preview the actual result and the sizing contract breaks on reuse elsewhere.
- When a Section combines components with ordinary headings, body text or images, remove the Section's shared horizontal Padding. Components handle their own Padding. Place headings/body copy in a separate Text / Introduction Stack and ordinary images and closing text in a separate Media / Closing Wrapper. This preserves visual alignment for other content and allows independent component previews.
- A one-off ordinary content Section containing no reusable components may keep shared horizontal Padding on its outer layer.

For example, if an external Desktop instance provides a stable 585px of available width for the image crop, the internal Image Viewport, every slide and the horizontal movement pitch must all use 585px as the coordinate basis. If Tablet changes to 500px, use a dedicated 500px Tablet track and matching movement values. Changing only the external Instance or only the internal component will misalign images with the crop window after switching.

Add these checks to the mandatory page instance review after creation.

- [ ] The external Instance matches the current Desktop / Tablet / Phone Variant.
- [ ] The Instance's external width and height model accommodates the internal Fixed Viewport, tracks and clipping windows.
- [ ] Components using fixed coordinates have been rechecked after changing available width in external Preview, with no distortion, exposed gaps or offset.
- [ ] When changed or previewed independently, the component includes its true horizontal Padding and looks correct independently of any page Section's Padding.
- [ ] Mixed Sections assign separate Padding owners to components, headings/body copy and images/closing content. The outer layer retains only the background and vertical rhythm.

---

## 5. Layout and shared structure

Default for multipage sites

```text
Layout Template
├── Navbar Component
├── Content Placeholder
└── Footer Component
```

Requirements

- Each page maintains only its own Content.
- Avoid duplicating the Navbar/Footer on each page.
- Prefer Stack and Grid. Define width ownership explicitly.

### Max-width ownership

- **Max-width ownership rule**. By default, keep `max-width` off Page breakpoint roots, the outermost Page Content, full-bleed Sections and senior structural parents that allocate available width. These layers use Fill / `1fr` to follow the viewport. They own backgrounds, outer composition and width allocation and must leave local content limits to other layers.
- The first one or several structural Stacks directly inside a Section usually still belong to the fluid page structure. Never add `max-width` by default merely to standardize content width. Early constraints can make a Hero, Grid, Navbar, Footer or entire Page Content group behave like a fixed artboard, stopping expansion on wide screens, forcing premature wrapping on narrow screens or leaving uncontrolled side margins.
- Apply `max-width` only to the **deepest valid max-width owner** that genuinely needs to control line length or enforce a component sizing contract, such as a local Content Wrapper, text column, specific Grid, list or component. Trace `Breakpoint → Section → structural Stack → local content owner` level by level. Keep the structure that fills backgrounds and allocates available width separate from the inner layer constraining specific content.
- When the design explicitly needs a bounded canvas / centered shell, a high-level parent may exceptionally own `max-width` only with approval from the project's design language or user requirements, an independent full-viewport background owner outside it and successful verification at 320 / 390 / 810 / 1200 / 1440+. Never treat this exception as the normal responsive default.
- For verification, compare at least Desktop 1200 and 1440+. Outer layers and senior structural parents should continue expanding with Fill / `1fr`. Only the selected local owner should retain its maximum width. If line length becomes excessive after removing a constraint, limit the text column or local Grid. Avoid restoring `max-width` to a shared outer Stack.
- Repair in this order. Trace the width chain down from the Page root to the first owner with an inappropriate cap → remove or move that `max-width` deeper → preserve Fill / `1fr` on outer layers → restore necessary line length or geometry limits at the deepest valid owner → recheck adjacent Sections and all relevant breakpoints. Avoid compensating first with smaller fonts, fixed child widths or extra Padding.
- Judge by responsibility, regardless of layer name or nesting depth. A `Content` / `Inner` / `Wrapper` layer allocating width to headings, media, lists or multiple Sections is still a structural parent. Calling it an internal wrapper does not justify a cap. A child's `100% Relative` / Fill resolves against its parent and cannot cancel an ancestor's fixed `max-width`.
- Before writing, record the parent role, width, max-width (including `None`), local cap owner and approval source in the existing width / placement contract. Existing Canvas properties document the current state only. They cannot establish approval. Common platform recipes, lint suggestions for max-width and example values carry no force as platform hard constraints. They cannot override this rule or a user's explicit ban on parent caps. Report a blocker through the Gate only for an actual capability limit.
- During QA, first check the contract against user constraints, then compare the Canvas. An identical erroneous cap in both contract and Canvas cannot Pass. For a capped ancestor repair, read back the parent chain and Definition → Instance → Breakpoint Override. Record structural evidence separately from narrow/wide visual evidence. Mark missing width or runtime evidence `Blocked`. Screenshots at three breakpoints cannot substitute for all stress-width checks.

In a Summit Roofing user screenshot dated 2026-10-03, a high-level parent enclosed images, headings and body copy together in a narrow centered artboard. As the viewport changed, the group failed to reflow with available width. Only outer whitespace changed, or content wrapped prematurely or was clipped. This failure indicates a need to inspect width ownership. The screenshot alone cannot justify assuming particular nodes or values. Locate the actual owner through live tree readback.

### Shared layout checks

- Use a stable spacing system. Avoid choosing spacing arbitrarily for each Section.
- If targeted Preview or a screenshot confirms that a parent Stack clips text, first inspect its fixed dimensions, Padding and width ownership. Once you confirm the text should extend naturally and no horizontal overflow exists, change that parent Stack's `overflow` to `visible` and recheck relevant breakpoints. Never default to `visible` or use it to mask sizing errors or layout overflow.
- Allow different Section compositions. Avoid fitting the entire site into a single container template.
- The proportions, crop and focal point of an image container must preserve the image's primary content. If cropping makes a person, main dish, action, spatial relationship or essential text unreadable, first adjust placement or replace the asset. Never retain an ineffective image for layout uniformity. See `Framer/Basic/workflows/image-workflow.md` §5.1–§5.2 for the full decision criteria and cross-page asset selection rules.

### Build narrative hierarchy with nested Stacks and varied gaps

Large Sections need more structure than a flat sequence of peer text and image layers. Divide the Section into passages by narrative relationship, then divide each passage into smaller groups of related elements. Each Stack manages only its own relationships and spacing. This gives images, text, transitions and whitespace a clear hierarchy that a uniform gap would erase.

Recommended hierarchy

```text
Section (Surface / outer Padding)
└── Content Stack (Fill / allocate available width / rhythm between main passages)
    ├── Heading Group (heading and opening whitespace)
    └── Narrative Stack (long pauses between narrative passages)
        ├── Story-Image Group (small gap between a story and the image that follows directly)
        │   ├── Story Copy Group (paragraphs and local notes)
        │   └── Image Row
        ├── Text-Image Composition (medium gap between text and image groups)
        │   ├── Story Copy Stack
        │   └── Image Row
        └── Closing Story Group
```

- Padding on the `Section` controls the distance between content and the background edges. Avoid simulating Section whitespace with a gap between children.
- The `Content Stack` owns only the first level of rhythm among headings, major narrative groups or distinct chapters. Its gap can be small or large, but must express chapter relationships. Never make it the default for every distance on the page.
- The `Narrative Stack` uses larger gaps for genuine story transitions, such as the end of an experience, the appearance of an image as evidence or the start of a new narrative phase. The reader should sense the move into a new part.
- The `Story-Image Group` uses a smaller gap to connect text and images with a direct causal or explanatory relationship. Readers should immediately know which passage an image belongs to and avoid mistaking it for a standalone gallery.
- A `Text-Image Composition` can use a horizontal Stack to pair a story group with another image on Desktop. Give the text Stack inside its own smaller gap. Switch to a vertical Stack on Phone, preserving the natural reading order of text → image → text. Simply narrowing the Desktop layout is insufficient.
- Gaps can vary across the site within a limited, explainable hierarchy. For example, space within elements < text to directly related image < within one narrative passage < chapter transitions < Section padding. Define relationships first, then choose a value at each level. Avoid arbitrary values.
- Avoid putting all children in one large Stack with a uniform gap. That erases meaningful distances between the heading, story, images and conclusion, leaving the page without hierarchy or narrative rhythm.
- Before creating or restructuring Stacks, draw the parent-child relationships and identify what each gap separates. Never substitute absolute positioning or empty Spacers for those relationships.

On AURELIA's `/about`, manual refinement divided Cooking and Relationships into heading layers, several Narrative Stacks, story-image groups and paired text-image compositions. Different gaps at the outer, content, paragraph and local group levels connected a long story, two images and closing text while marking transitions. Prefer this structure over placing every node in one evenly spaced Stack.

Give layers, Components and Variants meaningful names. See `Framer/Basic/standards/layer-naming.md` for details.

---

## 6. Page structure and content goals

Every page must have a clear purpose and primary action.

Common page roles

- Home explains the brand, builds interest and guides users to the core action.
- About builds trust through the story, process, team or values.
- Product / Service / Menu clearly presents the available choices.
- Gallery / Work showcases evidence, work, spaces or processes.
- Contact / Visit enables contact, an in-person visit, booking or a quote request.

Build only the pages and sections within the scope of the local project manifest.

Keep these items off final pages.

- Lorem Ipsum.
- Unexplained placeholders.
- Unsourced brand facts.
- CTAs without destinations.
- Core actions reachable only through the Footer.

### Mandatory rule against template or editing instructions in visitor copy

Public website copy must help visitors decide, understand or act. It must never tell editors, template buyers or agents how to operate the site. Instructions such as “Add…”, “Replace…”, “Use this…”, “Update before publishing”, “Placeholder” or “Fill in here” belong only in repository documents, Component / Layer / Property names, comments or editor instructions. Keep them out of public headings, body copy, CTAs, cards, form prompts and status messages.

Guidance that genuinely helps visitors, such as safety preparations, pre-inspection information or next steps, remains appropriate. Judge the copy by the visitor goal it serves, regardless of whether it uses an imperative verb. When official facts or approved Demo content are missing, prefer omission, complete and coherent authorized Demo reference content, or a neutral visitor-facing account of the real limitation. Never fill gaps with public editing instructions. During implementation and QA, check all new or modified visible text. Any template or editing instruction is `Fix Required`.

---

## 7. Links and conversion

Make the following information actionable wherever it appears prominently.

- Logo → `/`
- Phone → `tel:`
- Email → `mailto:`
- Address → Map URL
- Social account → Real external URL
- Booking, purchase, quote request or visit → Clear CTA

Requirements

- Keep key information consistent between main content and Footer.
- Never use empty links in the Navbar, Footer or CTAs.
- Never link to missing, Draft or unrelated pages.
- Open external links in a new tab when appropriate.
- A Contact page without a form must provide a clear alternative contact path.

---

## 8. SEO and page semantics

Every final page must include the following.

- A unique Page Title.
- An individual Meta Description.
- One primary `h1`.
- `h2/h3` headings organized by content relationships.
- A clear page path.

Site-wide requirements

- A favicon.
- An Open Graph image.
- Required social sharing information.

Set Metadata beyond the home page. Never use font size alone to simulate a Heading.

---

## 9. Images and Alt

Images must meet these criteria.

- Support the brand and content goals.
- Use web output dimensions suited to the container.
- Preserve core visual information at each breakpoint.
- Exclude unwanted screenshot UI, black blocks or controls.

Alt decisions

- Give informative images brief, specific, context-relevant Alt text.
- Give decorative images explicitly empty Alt text.
- Never leave Alt undefined.

See `Framer/Basic/workflows/image-workflow.md` for cropping, contact sheets, batch processing and reconnect rules.

---

## 10. Responsive

Minimum widths to check

- 320px Phone
- 390px Phone
- 810px Tablet
- 1200px Desktop
- 1440px+ Wide Desktop

On Desktop, focus on composition, sense of space, large imagery and max-width.

Tablet requires genuine layout adjustments. Simply shrinking Desktop is insufficient.

Check the following on Phone.

- Core navigation is complete.
- Content follows a natural sequence.
- Convert Row/Grid layouts to appropriate Stacks or reduce secondary information.
- Avoid disruptive line breaks in Headings, emails, prices, dates and metadata.
- Aim for touch targets around 44×44px or larger.
- Reset image proportions and focal points.
- Avoid horizontal overflow and extremely small text.

Keep the Phone Footer in a natural vertical reading order.

---

## 11. Motion and interaction

Motion should support the following.

- Brand atmosphere.
- Reading rhythm.
- State feedback.
- Spatial hierarchy.

Prefer Framer's native Effects, Variants and Overlays.

Default patterns

- Sticky/scroll Navbar → Navbar Variants.
- Phone Navbar Menu → Closed/Open Variants for an integrated drawer, Relative Overlay for an anchored floating panel. See [Navbar models](../patterns/navbar-footer.md#responsive-variants) for selection and verification.
- Simple image enlargement → Lightbox Effect.
- Page-level Modal → Fixed Overlay.
- Dense Row Hover → Gesture Variant + color/opacity.
- Image Hover → Outer Frame + Inner Image scale.
- Image-and-text Card Highlight → keep the card geometry stable and apply a brightness filter to the image layer only; use `120%` as a tuning reference when a lighter, not darker, photo response is desired.

### Image-card brightness highlight

For a card that combines an image and adjacent text, a hovered image can signal focus by increasing the image layer's `brightness` (for example, `120%`) instead of placing a low-opacity dark fill over the image. Apply the filter to the image/content layer inside its clipping frame—not to the card root—so the text, card surface, padding and external colour controls do not brighten with the photograph.

- Keep the card's outer geometry, image crop, text placement and row/grid position unchanged. Brightness is a visual highlight, not a layout animation.
- Treat `120%` as a starting point, not a universal number. Tune only enough to preserve photo detail and text/surface contrast; retain a documented project-specific value when current Canvas evidence differs.
- Do not use a dark mask merely to simulate this highlight. A separate overlay remains appropriate only when it is needed for readable over-image text or an intentionally darker art direction.
- Keep the Pointer Hover state separate from the Phone static/touch path, and verify one actual pointer interaction before calling runtime behavior passed.

Verified project-derived example: Summit Roofing Project Card, 2026-10-04. The Hover image layer has no dark-mask override and uses `brightness: 130%`; the user identified `120%` as the reusable tuning reference. The nine CMS-bound instances inherit the same image-only state while their CMS content and card colour controls remain independent. This is project evidence, not a universal requirement.

Prohibited practices

- Hover scaling on dense links, whole rows or entire cards.
- Overlays/Lightboxes that flash into view.
- Excessive bounce, rotation or purposeless animation.
- Introducing Custom Code for simple native effects.

See `Framer/Basic/patterns/motion-design.md` and `Framer/Basic/patterns/pattern-recipes.md` for details.

---

## 12. Accessibility and Reduced Motion

Check the following.

- Color contrast and body text size.
- Visible Focus states.
- Keyboard order matches visual order.
- Hover information is accessible by touch and keyboard.
- Button and link names describe the result of the action.
- Overlays, Lightboxes and Forms preserve focus.

With Reduced Motion enabled, apply the following rules.

- Remove large movements, strong scaling, parallax and continuous automatic motion.
- Brief opacity changes can remain.
- Preserve content, navigation and feedback.

Avoid mandating Custom Code for simple projects. Prefer native Framer and system behavior.

---

## 13. CMS decisions

Evaluate CMS first under the following conditions.

- The same structure repeats many times.
- Users need frequent additions, removals and reordering.
- Content has clear fields.
- Filtering, categories or detail pages are needed.

Do not move a small amount of static content into CMS just to look professional.

CMS must have clear fields, complete default content and no test data. It must handle long titles, different image proportions and missing optional fields.

---

## 14. Performance and maintenance

- Image dimensions match their containers.
- Use animation sparingly.
- Keep no purposeless Code, Components, Variants or CMS fields.
- Core visuals are editable through Styles.
- Core structures are editable through Components/Properties.
- Layers and content entry points are clear.
- Third-party dependencies and permissions are clear.

Subsequent changes should be simpler than the initial build.

---

## 15. Definition of Done

### Section Done

- Correct Text/Color Styles are in use.
- Repeated structures use appropriate Components/Properties/CMS.
- Images, Alt, Links and Headings are complete.
- Desktop, Tablet and Phone all work.
- Required Motion and Interaction are complete.
- Targeted readback reveals no structural omissions.

### Page Done

- Content is complete and fulfills the page purpose.
- Metadata, one h1 and primary h2/h3 headings are complete.
- Navbar, Footer, CTAs and Contact/Visit information are actionable.
- Every image has an explicit Alt decision.
- Behavior is appropriate at 320/390/810/1200/1440+.
- One targeted Preview check is complete.

### Website Done

- The Layout Template, Navbar, Footer, Buttons and core Styles are in place and working.
- All final pages appear in the Build Status Matrix in `STATUS.md` or PROJECT Current Status.
- Favicon, Open Graph, Links, Accessibility and Performance are complete.
- Key interactions such as Sticky, Overlay, Lightbox and Form have undergone actual verification.
- The site passes `Framer/Basic/workflows/preflight-audit.md`.
- Record lasting exceptions in `DECISIONS.md` or PROJECT Decisions. Record current Missing / Blocked items in Status and the current facts source.

---

## 16. Avoid concentrating work in final polish

Avoid this sequence.

```text
Complete the visuals for every page first
→ Add Styles, Phone, SEO, Alt, Links, Components and QA all at the end
```

Complete each Section/Page through all stages.

```text
Content
→ Visuals
→ Styles
→ Components
→ Links and semantics
→ Responsive
→ Motion
→ Targeted Preview
→ Done
```

If final polish still requires adding Metadata, Headings, Alt, Phone Navigation, shared Components or core Styles, the initial build missed the baseline.

Final polish should focus primarily on these tasks.

- Minor spacing and line-break adjustments.
- Image focal points.
- Hover contrast.
- Animation rhythm.
- A few copy corrections.
- Pre-release click spot checks.

---

## Final standard

Visually, the site feels like a real, recognizable brand.

Structurally, it is an understandable and maintainable system.

In use, visitors can understand the content and complete their actions.

At delivery, foundational capabilities and structural debt have already been addressed before final polish.
