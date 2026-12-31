# Motion and interaction requirements

Add restrained, polished interactions to bring the site beyond a stack of static content.

Motion direction

Aim for the overall feel of
a high-quality Framer Showcase site, an Awwwards site or a boutique restaurant brand.

Avoid excessive ornamental animation.
Avoid making the page look like a SaaS landing page.

For a gentler, smoother transition, choose Spring physics with stiffness 250.

Animation should enhance the following qualities.
- Brand atmosphere
- Reading rhythm
- Sense of space
- Sense of refinement

## Ownership of transition parameters

- Start by reading the current project's `PROJECT.md`, `DECISIONS.md` and accepted components. If a project motion contract already exists, reuse its parameters and avoid guessing new values.
- Use `Spring physics stiffness 250` as an initial proposal when the project has no motion contract yet. Complete and record the actual damping, mass, delay and other parameters within the project before reusing them there.
- Never elevate one project's values to mandatory defaults for every site. AURELIA's `spring-physics 250 30 1 0s` is approved evidence for that project. Other projects can use different values.
- Use the same transition by default for related states of a component such as Default, Hover, Open and Closed. Split transitions only when state semantics or an actual Preview demonstrate the need.
- Keep Press feedback restrained and just noticeable. Avoid visibly shrinking a whole row or primary action on click.
- Height reveal can interpolate only continuous geometric or visual properties. `visible` is a binary switch. Setting the Drawer to `visible: false` in Closed makes it appear abruptly in Open and cannot produce a smooth entrance. To expand within a Navbar, keep the same Drawer in both states and control its visible area through the outer height and `overflow: clip`. For a floating panel, use the Overlay's opacity / position enter transition.


## Page entrance animation

Each section should appear naturally as it enters the viewport.

Examples

- Content fades in from slightly below.
- Images reveal slowly.
- Headings and body copy appear with a slight stagger.
- Cards appear in sequence.

Avoid these effects.
- Abrupt appearances
- Every element popping in at once
- Excessive bounce


## Hero motion

Give the Hero an opening sequence.

Suggestions

- Use a slow zoom-out / scale animation on the background image.
- Bring in the heading and CTA in stages.
- Reveal the small label first.
- Follow with the main heading.
- Show the description and buttons last.


## Image interactions

Give images an interactive role beyond static display.

Add effects such as these.

- Slight scaling on hover
- Gallery image reveals
- Mask reveals as images enter

Keep movement natural.

Apply hover scaling only to the image content layer. Keep the outer border, card bounds and layout container at their original size.

Recommended structure

```
Product Image Frame
└── Product Image
```

- `Product Image Frame` owns the fixed dimensions, corner radius, overflow clipping, border or card structure.
- `Product Image` owns hover scaling.
- Enlarge only the image content inside the frame on hover. Keep the outer dimensions and bounds stable.

This gives the image a refined camera push-in effect and avoids a distracting bounce of the entire card.

## Gallery Lightbox design principles

Prefer Framer's native **Lightbox Effect** for enlarged Gallery images.

A large image count alone never justifies defaulting to the following approaches.

- Multiple Fixed Overlays
- One Overlay per image
- One Component Variant per image
- Custom Code for simple enlargement

Native Lightbox already handles opening, closing, a backdrop and responsive adaptation. For a Gallery that only needs click-to-enlarge, it is lighter, easier to maintain and better suited to Framer template editing than an Overlay.

### Recommended hierarchy

Simple Gallery

```text
Gallery Grid
├── Gallery Image 01 + Lightbox Effect
├── Gallery Image 02 + Lightbox Effect
└── Gallery Image 03 + Lightbox Effect
```

Keep images as direct children of the Grid / Stack. On Desktop, an editorial layout can span columns and rows. Simplify to two columns on Tablet and usually a single column on Phone.

### Lightbox transitions

Avoid an abrupt flash when the user clicks to open a Lightbox.

Set `lightboxEffect.transition` explicitly for a continuous, perceptible transition from the thumbnail to the enlarged image without excessive delay.

Recommended setting

```text
spring-duration 0.55s 0.18 0s
```

Adjustment ranges

- Duration around `0.45s–0.60s`
- Bounce around `0.12–0.22`
- Delay typically `0s`

Aim for these qualities.

- The image expands naturally from its original position without a sudden switch.
- A slight sense of movement in space comes through without exaggerated bounce.
- Closing feels equally continuous.
- The animation clearly signals that the image has entered an enlarged viewing state.

For Spring Physics, follow the overall motion rules and start around `stiffness 250`. If the Lightbox currently uses Time Based Spring, adjust Duration and Bounce first. Avoid mixing incompatible parameter formats.

### Lightbox dimensions

Enlarging an image need not fill the screen.

In restaurant, brand and editorial Galleries, leave space around the image on the backdrop so visitors can still perceive the layering of page and image.

Recommended starting values

```text
Desktop maxWidth: 820–900px
Desktop padding: 40–56px
Phone padding: 24–32px
Backdrop opacity: 0.78–0.84
```

Settings that worked for Morrow & Grain

```text
maxWidth: 860px
Desktop padding: 48px
Phone padding: 28px
backdrop: rgba(28, 23, 19, 0.82)
transition: spring-duration 0.55s 0.18 0s
```

Avoid defaulting to a Lightbox nearly as wide as the viewport. Oversized images can feel overwhelming and diminish the whitespace and restraint a boutique restaurant site needs.

### When to use Components and Variants

Do not create 20 image Variants just to populate a Gallery with different photos.

If an image card genuinely needs to be a Component, prefer an editable Image / Fill property so each Instance can replace the photo directly.

```text
Gallery Photo Component
└── Image Layer
    └── Fill / Image Property
```

Reserve Variants for genuine differences in state or structure, such as the following.

- Landscape / Portrait
- Default / Featured
- With Caption / Without Caption
- Hover / Pressed Gesture Variant

Different photos usually represent content differences alone. Avoid automatically turning them into 20 Variants.

If each image in the current Gallery is a standalone layer and the layout relies on different grid spans, applying the Lightbox Effect directly to each image layer is often clearest.

### When to use an Overlay

Use a Fixed Overlay only when native Lightbox cannot meet content and interaction requirements.

Examples

- The enlarged image needs an adjacent title, description, price or project information.
- Custom previous / next navigation is required.
- Each image needs a different CTA or interactive control.
- The experience requires video, audio or mixed media.
- The opening and closing animations must be fully custom.

If you choose an Overlay, first assess whether one reusable Overlay with dynamic content could serve all 20 images before creating 20 separate Overlays.

### Gallery Hover and Lightbox

Lightbox images can signal clickability without scaling the whole image block on hover.

Prefer the following cues.

- `cursor: zoom-in`
- Slight opacity or tone changes
- Restrained scaling of the image content layer

If the Gallery Grid uses `overflow: clip`, scaling the entire outer image layer can cause clipping at the grid edges. When Framer review flags overflow clipping, choose one of these fixes.

- Remove the outer scale effect entirely, or
- Use an outer frame with an inner image layer and enlarge only the inner image.

Do not switch the whole Gallery container to uncontrolled overflow visible just to retain hover scaling.

### Lightbox checklist

Before delivery, use [evidence selection](../workflows/image-workflow.md#evidence-selection) and actually click through the applicable paths. If Preview is unavailable, record a clear user observation or mark the check Blocked.

- Do all 20 images open?
- Do both opening and closing use continuous transitions without flashing?
- Is the enlarged image oversized or too close to the screen edges?
- Is the subject complete and free of unintended cropping?
- Does the Backdrop separate the image from the page enough while preserving the brand atmosphere?
- Are margins appropriate on Desktop, Tablet and Phone individually?
- Can users exit by clicking the background or the close control?
- Do page scrolling, the Navbar or other high-stacking elements pass through the Lightbox?
- Did Framer accept the Transition parameters correctly, or did a formatting error cause a fallback to defaults?

Findings for this Morrow & Grain implementation

```text
20 image Variants + 20 Overlays
→ Complex structure and high maintenance cost, unsuitable for a simple Gallery

Regular image layers + native Lightbox Effect + explicit Transition
→ Lighter, more stable and better suited to a Marketplace Template
```

## Building the Phone Navbar Menu Overlay in one pass

### Why this implementation took extra time

The Morrow & Grain mobile menu needed several revisions because the initial choice of native Framer interaction was wrong. The visual design itself was straightforward.

```text
Mobile navigation menu
→ Incorrect starting point: page-level Fixed Overlay + Component Event Variable
→ Result: forwarding events across Component / Layout Template boundaries left only a backdrop in Preview, with unreliable content rendering

Mobile navigation menu
→ Correct default: Relative Overlay inside the Menu Trigger
→ Result: the trigger, menu and dismissal behavior share a Component Scope, simplifying the structure and stabilizing Preview
```

These mistakes accounted for most of the wasted time and tokens.

- Skipping the initial choice of Relative Overlay / Fixed Overlay based on the interaction type.
- Creating unnecessary EventHandler Variables and instance event mappings for cross-component triggering.
- Waiting until the whole build was complete for the first real click, revealing structural issues too late.
- Printing oversized node trees and Review output after every change when a targeted readback of Trigger, Overlay and Phone Variant would suffice.
- Mixing already confirmed batch tasks such as Metadata, Alt and Links into interaction debugging, increasing context switching.

### Choosing an Overlay type

First determine whether a specific trigger anchors the interaction.

| Need | Default Framer approach |
|---|---|
| Anchored floating Navbar panel, dropdown, popover or tooltip | Relative Overlay |
| Simple image enlargement | Lightbox Effect |
| A modal that actually covers the page or a complex lightbox | Fixed Overlay |
| Expanded/collapsed states within the same block | Component Variant |

This Morrow & Grain recipe applies to an anchored floating panel. For an integrated Drawer, use Closed/Open Variants and read [Navbar menu models](navbar-footer.md#responsive-variants) first. Use a Fixed Overlay only when the design explicitly needs a full-screen backdrop, background scroll locking, focus management and a page-level centered Modal.

### Verified component hierarchy

```text
Navbar Component
├── Desktop Variant
├── Tablet Variant
└── Phone Variant
    └── Navbar Surface
        ├── Logo Link
        └── Menu Trigger
            ├── Menu Label
            └── Phone Navigation Overlay (Relative Overlay)
                ├── Menu Header
                │   ├── Brand
                │   └── Close Button
                ├── Navigation Links
                │   ├── Home
                │   ├── Menu
                │   ├── About
                │   ├── Gallery
                │   └── Visit
                ├── Divider
                └── Contact CTA (Button Instance)
```

Attach the Overlay directly under `Menu Trigger`. Use `SHOW_OVERLAY` on the Frame Trigger and `DISMISS_OVERLAY` on Close. This Frame trigger structure needs no additional Component Event Variable. If reusing a nested Component trigger, use the Event interface it already exposes. Keep the menu together to avoid creating unnecessary connections across scopes by moving it into the Layout Template.

### Verified Morrow & Grain parameters

```text
Trigger touch target: at least 44px high
Overlay type: Relative Overlay
Placement: bottom
Alignment: end
Offset Y: 12px
Collision Detection: true
Panel width at 390px: 340px
Panel maxHeight: 82vh
Panel padding: 24px 22px 28px
Panel gap: 24px
Background: #29231F
Radius: 2px
Transition: spring-duration 0.36s 0.16 0s
Enter opacity: 0
Enter y: -14
Enter scale: 0.98
```

This combination makes the menu expansion clear without the intrusive feel of a popup. It connects the panel visually to the trigger button and retains roughly 25px of safe space on each side at a Phone width of 390px.

### Single-pass write sequence

Complete these steps in the same change.

1. Hide the Desktop Navigation Row and old CTA in the Phone Variant.
2. Create a semantic Menu Trigger and retain a 44px touch target height.
3. Create a Relative Overlay inside the Trigger.
4. Add the Header, Close, all Links, Divider and Contact Button Instance together.
5. Set the actual page links, `SHOW_OVERLAY` and `DISMISS_OVERLAY` at the same time.
6. Configure Placement, Collision, dimensions and animation.
7. Read back the three target nodes for the Trigger, Overlay and Phone Variant.
8. In Preview at 390px, run just one full path through Open → Close → Open again → click one Link.

Avoid creating an empty Overlay, adding links one at a time and adding animation separately. Write the verified structure in one pass. Use verification to catch surprises and settle the design beforehand.

### Minimum verification matrix

| Check | Desktop | Tablet | Phone 390 |
|---|---|---|---|
| Original navigation | Visible | Visible | Hidden |
| Menu Trigger | Hidden | Hidden | Visible |
| Overlay opens | N/A | N/A | Works |
| Close | N/A | N/A | Works |
| Core links | Original navigation works | Original navigation works | Overlay works |
| Horizontal overflow | None | None | None |

Add one static check on Phone at 320px. Unless an issue emerges, avoid repeatedly printing the full page tree or taking multiple rounds of full-page screenshots.

### When to use Fixed Overlay

When the requirement explicitly calls for a full-screen Modal, follow these rules.

- The Fixed Overlay must belong to the page or Layout Template scope. Never place it inside a ComponentNode.
- Only a trigger inside a Component needs to expose an EventHandler Variable. Connect `SHOW_OVERLAY` on the page instance.
- The panel is an absolutely positioned child of the Fixed Overlay. Specify its position or center anchor explicitly.
- Start with a minimal visible panel. Verify it immediately in Preview before adding complex content.

This route costs more than a Relative Overlay. Avoid making it the default for mobile navigation.

### Token and session rules

- Keep the confirmed Framer MCP project and branch throughout the task. Reconfirm them and refresh the targeted read if context is lost.
- Save Component, Variant, Trigger and Page IDs after the first read. Avoid repeated searches.
- Limit readback depth to 2–4 and output only interaction-related properties.
- If tool output is too long or times out, read the current state before proceeding. Do not repeat the same write.
- Batch SEO, Alt and Links after completing the Overlay. Avoid switching task types during interaction debugging.

### Completion criteria

- Phone users can reach all core pages without the Footer.
- The menu enters continuously without flashing or exaggerated bounce.
- Close, outside clicks and keyboard dismissal follow native Framer behavior.
- The panel fits within the 320px / 390px canvases.
- Navbar Sticky behavior and the hide-on-scroll Variant remain intact.
- Desktop and Tablet retain the original navigation.
- An actual click in Preview supplements the canvas inspection.

## Navbar

Choose Fixed / Sticky for the Navbar according to the project. Hiding on scroll is an optional enhancement. See [Navbar / Footer](navbar-footer.md#layout-and-behavior) for ownership of behavior and sizing.

## Product cards

Menu/Product card:

Hover:

- Enlarge the image slightly.
- Give the card subtle elevation.
- Keep the information stable.


Avoid these effects.

- Large movements
- Exaggerated rotations
- Scaling the whole card or border along with the image


## Button and link motion

Favor color, contrast, border and text color changes on button hover. Avoid scale whenever possible.

Take particular care to avoid the following.

- Enlarging the whole CTA button on hover
- Scaling closely grouped menu/category/link buttons
- Moving or resizing dense links in a footer, nav or menu preview on hover

Keep these layouts stable on hover. Prefer these changes.

- Darken or lighten the background slightly.
- Fade the text color slightly.
- Use a restrained color inversion for border/text/fill.
- Change the underline / divider color or opacity.

The button hover color must maintain sufficient contrast with the current section background. Never let the hovered button blend into its surroundings.

Examples

- On a light background, a primary button can switch to a dark fill with light text on hover.
- On a light background, a secondary button can retain its outline with only a light fill or a text change on hover.
- If the section background is close to the default button color, use another button variant.

Never sacrifice contrast for uniformity. A Button component makes it easy to create several variants and choose the right one for the background.


## Button Component / Variant principles

In Framer projects, prioritize Components for repeated buttons. Avoid assembling Frames manually on each page.

At minimum, consider these Button component variants.

- Primary variant
- Secondary variant
- Dark / On Dark variant (for dark or high-contrast backgrounds)
- Text Link variant (for editorial links such as Read Our Story)

Choose the variant by checking the section background first.

- The default state must be clearly visible.
- The hover state must also be clearly visible.
- Avoid an abrupt change from a light gray border to a black one on hover unless the design explicitly calls for it.
- One button component may have different variants, but each variant's hover logic should be stable and predictable.

A component should make buttons maintainable and reusable across backgrounds and allow quick variant changes. Buttons can retain distinct appearances.


## Menu / Footer / Category Link Hover

Do not use hover scaling for tightly spaced interactive items such as menu previews, footer explore links, navigation links and category lists.

Recommended effects

- Slightly darker background color
- Slight change in text opacity
- Darker divider / underline
- cursor pointer

Prohibited effects

- hover scale
- Pushing adjacent elements away on hover
- Changing the visual dimensions of a stack/grid on hover

Give each link its own layer inside a Stack. A single multiline text block prevents individual control of links, hover, spacing and variants.

## Component row hover

Once an entire list row becomes a Framer component, first decide whether Hover actually needs a shared state Variant.

- If all instances use exactly the same Hover style, create one shared Hover Gesture Variant as needed.
- If different folders or records need different Hover Fills, use the page Instance's Hover Effect / Color Property.

Avoid a separate Hover Gesture Variant for each record. After instantiation, follow [evidence selection](../workflows/image-workflow.md#evidence-selection) to verify real pointer Hover. Check touch/static behavior on Phone. Settings alone cannot prove behavior.

Recommended approach

```text
Archive Option Row
├── Desktop
└── Phone

Page Instances
├── Fighting the Chemistry: content + surface + hover properties
├── Campus: content + surface + hover properties
└── Morrow & Grain: content + surface + hover properties
```

A Hover Variant should express shared state only. Keep project content separate. Set each project or folder's base and Hover colors using the Instance's Fill / Color Properties or Hover Effect.

Keep the row layout stable on hover.

- Change background color / fill.
- A slight change in text opacity is acceptable.
- Border/divider contrast can change.
- Do not scale the entire row.
- Keep the row height, width and positions of adjacent elements unchanged on hover.

If Framer review flags clipping of hover scale by the parent's overflow setting, remove the scale effect.

Reference pattern from this Ken Studio Works implementation

```text
ArchiveOptionRow retains only Desktop / Phone
→ Set content, base fill, hover fill, link and cursor preview on each page Instance
→ For a new project, duplicate only the Instance and add no Variant
```

For future dense archive/menu row hover behavior, start by reusing the Instance template. Add a shared Gesture Variant only when every instance shares the same state style.


## Page scrolling experience

Give the overall scroll experience a consistent rhythm.

As visitors scroll down, aim for these qualities.

- Content unfolds progressively.
- Sections have breathing room.
- Images and text form a visual relationship.


Reference feel

Keep animation secondary
to the experience of a genuine premium brand website.


## Motion principles

Priorities

1. Page entrance transition
2. Image reveal
3. Typography animation
4. Hover interaction

Keep the motion
smooth
subtle
premium
natural
