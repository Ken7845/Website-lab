# Advanced Framer Component — Replaceable Image Strip + Number Reel

> Status: **Legacy; preserved historical mechanism**.
> Provenance: AURELIA recorded early implementation 2026-08-06.
> Verification boundary: [Canonical successor](dish-selector-image-matrix.md); use this file only for historical geometry and migration evidence. Repository classification added 2026-10-03; no fresh Canvas verification.

## When to use it

Use this pattern when thumbnails or buttons switch a large image while updating a number, title and description. Examples include dish selectors, portfolio carousels, room type selectors, product collections and gallery selectors.

The design has five goals.

- Use only native Framer Components, Variants, Stacks, Properties and Transitions.
- Let buyers replace each dish's image from outside the component.
- Keep Desktop, Tablet and Phone aligned as the external Preview width changes.
- Slide the main image horizontally and roll the number vertically without relying on opacity crossfades.
- Avoid Code Components.

## Final component structure

    Image Selector Component
    ├── Variants
    │   ├── Item 01 / Desktop … Item 07 / Desktop
    │   ├── Item 01 / Tablet  … Item 07 / Tablet
    │   └── Item 01 / Phone   … Item 07 / Phone
    │
    └── Selector Content
        ├── Display Row
        │   ├── Meta Column
        │   │   ├── Number Window (fixed + clip)
        │   │   │   └── Number Reel (vertical stack)
        │   │   │       ├── 01 / 07
        │   │   │       ├── 02 / 07
        │   │   │       └── …
        │   │   ├── Item Name
        │   │   └── Item Description
        │   └── Image Viewport (fixed + clip)
        │       └── Image Strip (horizontal stack)
        │           ├── Main Image 01
        │           ├── Main Image 02
        │           └── …
        └── Preview Rail
            ├── Preview 01
            ├── Preview 02
            └── …

Use a single Component for each selector. Keep the seven dishes, seven thumbnails and seven main images together inside it without turning them into independent components.

## 1. Establish the content replacement path first

### Image Properties

Create an external Image Property for each item.

    Item 01 Image
    Item 02 Image
    …
    Item 07 Image

Bind each item's main image and thumbnail to the same Property so a template user can update both with a single replacement.

Keep image content accessible beyond the static Fill of a Variant. Variants manage states and positions. Properties manage replaceable content.

### Copy

Give the title and description separate Rich Text layers. To let template users replace each item from outside the component instance, use corresponding String/Rich Text Properties or a CMS. A fixed demo can store copy in each Item Variant. Never bake text into images.

### Triggers and thumbnails

Use native SET_VARIANT on every Preview.

    Preview 01 → Item 01
    Preview 02 → Item 02
    …

Dim unselected thumbnails and brighten them on Desktop hover. Keep the current item highlighted at all times. On Phone, the current item must remain clearly identifiable without hover.

## 2. Fix the clipping frame before moving content

Image Viewport is a specialized clipping frame and coordinate system for image displacement. An ordinary responsive image container cannot serve that role.

The Viewport must meet these requirements.

- Set layout to null.
- Set overflow to clip.
- Give it a Fixed reference width at each breakpoint.
- Define a clear height strategy.
- Use it as the only alignment reference for Image Strip.

The following are the recorded AURELIA reference values.

| Breakpoint | Image Viewport width | Purpose |
|---|---:|---|
| Desktop | 585px | The main image step remains 585px as the external instance changes. |
| Tablet | 500px | Tablet has its own 500px step. |
| Phone | Measure separately | Avoid copying Desktop/Tablet values. |

If the Viewport uses %, Fill or a share of the parent's 1fr allocation, its width changes as the external Preview resizes. The Variant still has the old left value, so the Strip can no longer align with the correct edge.

### Choosing between Fixed and Fill

| Use Fixed | Use Fill / % / 1fr |
|---|---|
| Clipping frames used in displacement calculations | Normal content flow and outer layouts independent of displacement |
| Every Image Strip slide | Remaining space in the Display Row |
| Number Window height | Natural height of the copy column |
| Strip left and Reel top | Content-driven Section height |

Any value that affects left, top, slide pitch or reel pitch must belong to a stable Fixed coordinate system.

### Sizing contract between the component and the external Instance

After configuring Desktop / Tablet / Phone inside the Component, select the matching breakpoint Variant on the external page Instance too. Provide available width and height compatible with the key internal containers.

The Component root can vary in size. Its outer layer can use Fill, Fit or max-width according to the Section. Exact correspondence is required for the internal containers involved in coordinate calculations, including Image Viewport, slides, Number Window, each Reel Window and their left / top pitches.

```text
Available Page Instance width and height
        ↓
Component Variant (Desktop / Tablet / Phone)
        ↓
Fixed Viewport / Window
        ↓
Slide size / Reel row size + gap
        ↓
State-specific left / top
```

If the external Instance widens while the internal Image Viewport retains its old value and the slide or Strip left fails to switch with it, the image shifts within the clipping frame. Conversely, switching the internal pitch without enough space outside can cause compression, clipping or distortion.

Before copying Variants, prepare a sizing table for each breakpoint.

| Breakpoint | Available space in the external Instance | Fixed internal coordinates | Required recheck |
|---|---|---|---|
| Desktop | Accommodates the entire Desktop Viewport and Meta Column | Desktop Viewport / slide / reel pitch | Change the external Preview width and check 01, 04 and 07. |
| Tablet | Accommodates the entire Tablet Viewport without inheriting the Desktop track | Tablet Viewport / slide / reel pitch | Check that the image frame and text column each have enough room. |
| Phone | Uses a Phone-specific column width and image height | Phone Viewport / slide / text reel pitch | Check the full image, touch access to thumbnails and the final item. |

## 3. Build the horizontal Image Strip

### A. Build the Image Viewport

Create Image Viewport with the following settings.

    layout: null
    overflow: clip
    width: Fixed per breakpoint
    height: Defined per breakpoint

Its sole role is clipping. The horizontal Stack remains a separate layer.

### B. Build the Image Strip

Place Image Strip inside the Viewport with these settings.

    layout: stack
    direction: horizontal
    gap: 0px
    alignment: start
    distribution: start
    transition: native spring-duration

Place all seven main images in sequence in the Strip. Each slide's Fixed width must match the Viewport width at that breakpoint.

    Desktop:
    Viewport = 585px
    Slide 01 = 585px
    Slide 02 = 585px

    Tablet:
    Viewport = 500px
    Slide 01 = 500px
    Slide 02 = 500px

Avoid 1fr or percentage slide widths. They may look correct on the Canvas by coincidence, but the actual width will recalculate as parent space changes in external Preview.

### C. Align each state using the Strip position

Use this base formula for item i, counting from 0.

    strip left = -(i × slide pitch) + optical correction

AURELIA uses the following reference positions.

    Desktop:
    Item 01: 0px
    Item 02: about -585px
    Item 03: about -1170px

    Tablet:
    Item 01: 0px
    Item 02: -500px
    Item 03: -1000px

Start by aligning the clipping frame edges using the exact pitch. Then inspect the image content. If the visual center or an edge is off by one or two pixels, apply a very small optical correction to that state. Confirm that both the content and the frame look right alongside the mathematical values.

Each Variant changes only the position of the same Image Strip. Avoid animating visibility or opacity on individual images.

### D. Motion

Apply the Transition to Image Strip and keep it off the seven individual images.

    spring-duration: 0.45s–0.60s
    bounce: 0.12–0.22
    delay: 0s

The old image exits left as the new one enters from the right. Avoid an opacity crossfade. It weakens the sense of direction and can leave overlapping, residual or invisible images on Phone.

## 4. Build the vertical Number Reel

Numbers use the same model as images, with vertical top replacing horizontal left.

### A. Correct structure

Give each number its own text layer.

    Number Window (fixed height + clip)
    └── Number Reel (vertical stack)
        ├── 01
        ├── 02
        ├── 03
        └── …

Wrap the separate text layers for all rows in one vertical Stack. Only the two digits to the left of / should roll. Keep /07 fixed, optionally as a static sibling text layer.

### B. Fixed window and pitch

Give Number Window a fixed height and clip overflow. Use a Vertical Stack for Number Reel and measure the gap independently at each breakpoint.

| Breakpoint | Current reference gap | Key point |
|---|---:|---|
| Desktop | 16px | Measure pitch using the actual Rich Text line height. |
| Tablet | 12px | Measure independently of the Desktop pitch. |
| Phone | Measure separately | Reducing font size alone is insufficient. |

Use these formulas for pitch and position.

    reel top = -(i × number pitch) + optical correction
    number pitch = actual rendered line height + stack gap

Measure the actual Rich Text line height and Stack gap. Font size alone cannot establish pitch. The example below gives the approximate first few positions recorded in AURELIA.

    Desktop: 0px → -108px → -212px
    Tablet:  0px → -107px → -210px

These values allow slight final visual corrections while keeping the underlying step fixed.

Use a native transition close to the Image Strip's for the Reel, so the number and main image start together and finish with a consistent direction of motion.

## 5. Variant organization and state responsibilities

Use the following naming pattern.

    Item 01 / Desktop
    Item 02 / Desktop
    …
    Item 01 / Tablet
    …
    Item 01 / Phone
    …

Limit each state's changes to these values.

1. Image Strip left.
2. Number Reel top.
3. The current title and description.
4. Selected styling for the preview image.
5. Dimensions or text layout that must change at that breakpoint.

Reuse the structure across Variants. Avoid creating 42 directional combinations between adjacent states. Each Item Variant defines only its own final position. Framer's transition handles the motion between two states automatically.

## 6. Build order across three device classes

### Desktop

1. Fix the Viewport width.
2. Fix each slide at the same width.
3. Align Items 01, 02 and 07, then check the intervening items.
4. Measure Number Window and the reel pitch.
5. Align the edges before applying small visual corrections to the content.

### Tablet

1. Choose a new Fixed Viewport width.
2. Recalculate left = -index × tablet pitch.
3. Remeasure text wrapping and number pitch.
4. Keep Desktop position values separate.

### Phone

1. Decide whether to show the full image or crop it.
2. Establish a dedicated Phone Fixed Viewport and slide pitch.
3. Set Strip left, Reel top, thumbnail dimensions and touch spacing independently.
4. Check every state in a real Phone Preview.
5. Use a separate Phone coordinate system. Scaling down Desktop alone is insufficient.

## AURELIA DishSelector — Verified working example (2026-08-06)

This selector has seven fixed items with replaceable content. The values come from the live AURELIA Component structure at the time of recording and apply only to this example. When reusing it, preserve the structure and calculation relationships first, then remeasure using the space available to the external Instance on the new page.

### External content controls

The component has 21 state Variants across 7 dishes × Desktop, Tablet and Phone. Edit content through seven fixed groups of external Properties. Keep the existing dish Variants.

```text
Dish 01–07 Image
Dish 01–07 Title
Dish 01–07 Story                 # Desktop / Tablet
Dish 01–07 Phone Description
```

The count stays at seven. Each main image and corresponding thumbnail bind to the same Image Property. Replacing content therefore preserves the thumbnail count, image track length, total number and state mapping.

### External Instance and internal sizing table

| Breakpoint | External setup | Image Viewport | Current Image Strip dimensions | Image state step |
|---|---|---:|---:|---:|
| Desktop | Select the Desktop state. Use a content-driven outer Section with a minimum height of 460px. | 585px × 100% | 4091px × 410px | Start from 585px and apply optical corrections based on the actual edge and image content. |
| Tablet | Select the Tablet state. Use an outer Section with a minimum height of 520px. | 500px × 100% | 4091px × 410px | 500px |
| Phone | Select the Phone state. Use an outer Section with a minimum height of 560px. | 350px × 250px | 2450px × 250px | 350px, `0, -350, -700, -1050, -1400, -1750, -2100` |

Desktop and Tablet Viewports use Fixed coordinate frames. Parents must leave them unstretched even as the external Preview width changes. Phone uses a separate 350px × 250px frame. Avoid shrinking the Desktop 585px track directly.

### Verified Number Reel

| Breakpoint | Number Window | Index Reel | Single-line number | Actual top for second item |
|---|---|---|---|---:|
| Desktop | `1fr × 94px`, clip | `auto` width, gap 16px | 90px / 1em | -108px |
| Tablet | `1fr × 84px`, clip | 250px wide, gap 12px | 90px / 1em | -107px |
| Phone | `1fr × 58px`, clip | 170px wide, gap 10px | 58px / 1em | -68px |

The Desktop and Tablet number Reels preserve the user's optical adjustments. Read the second state's actual top instead of inferring an integer pitch from the type size. Phone has a stable 68px step of `0, -68, -136, -204, -272, -340, -408` and uses `spring-duration 0.42s 0.16 0s`. Keep `/07` outside the Reel so it stays fixed as the two digits on the left roll.

### Verified text tracks

| Breakpoint | Title window / pitch | Long description window / pitch | Phone short description window / pitch | Transition |
|---|---|---|---|---|
| Desktop | 230px × 40px / 52px | 230px × 82px / 94px | Hidden | `spring-duration 0.42s 0.16 0s` |
| Tablet | 230px × 40px / 52px | 230px × 82px / 94px | Hidden | `spring-duration 0.42s 0.16 0s` |
| Phone | 230px × 38px / 48px | Hidden | 230px × 20px / 30px | `spring-duration 0.42s 0.16 0s` |

Calculate state displacements from the actual row height plus the Stack gap. Desktop/Tablet titles use `0, -52, -104, …, -312` and long descriptions use `0, -94, -188, …, -564`. Phone titles use `0, -48, -96, …, -288` and short descriptions use `0, -30, -60, …, -180`.

### Rebuilding this example

1. Determine the width and height available to the external Instance on the page at Desktop, Tablet and Phone.
2. Create a matching Component Variant for each breakpoint, then fix the Image Viewport dimensions and each slide.
3. Derive Strip left from the actual window width. Apply small optical corrections only after the edges align.
4. Calculate the pitch of the title, long description, short description and number Reels independently. Keep text tracks separate.
5. In external Preview, verify 01, 04 and 07 in order, then change the external width. Only after these checks pass may images or copy be replaced for template delivery.

## 7. Acceptance order

Run at least these checks at every breakpoint.

1. Item 01 — Align the image's left edge, content and number 01.
2. Item 02 — After the slide, no fragment of the previous or next image remains.
3. Item 07 — No white gaps, overflow or jumps appear.
4. Intermediate items — The title, description and selected thumbnail state stay in sync.
5. External Preview — The fixed clipping frame and Strip stay aligned after the available width changes.
6. Desktop brightens on hover. On Phone, the current item stays recognizable and tappable.
7. Reduced Motion — The final state and selection feedback remain clear.

## Common mistakes

### Using Fill or a percentage on the Viewport

Changing the external Preview width changes the image frame width, so the fixed left step no longer equals one image width.

Use Fixed for both the Viewport and slides at each breakpoint. Recalculate pitch from that size.

### Using 1fr for slides

The Stack's available space changes with its parent. One seventh of that space may differ from the image frame width.

Give each slide the same Fixed width as the Viewport.

### Switching images with opacity

The directional slide effect disappears. Phone may show invisible, overlapping or residual images.

Move just one Image Strip.

### Putting numbers on separate lines in one text box

Row spacing is difficult to control, leaving fragments of numbers above and below during rolling.

Use independent number layers, a vertical Reel Stack and a fixed clipping window.

### Aligning only on the Canvas

A stable Canvas width offers no guarantee that an external instance will remain stable.

Change the width in external Preview, then check the first, middle and last items.

### Using separate images for the main image and thumbnail

Template users can easily miss one when replacing an image.

Bind the main image and Preview of the same item to a single Image Property.

## Delivery checklist

- [ ] One reusable Component serves all seven items.
- [ ] Each item has an external Image Property.
- [ ] The same Property binds both the main image and thumbnail.
- [ ] Image Viewport has stable Fixed coordinates at every breakpoint.
- [ ] Every slide matches its Viewport width.
- [ ] Each Variant has the correct Image Strip left.
- [ ] Each Variant has the correct Number Reel top.
- [ ] Number Window and Image Viewport both clip overflow.
- [ ] Pitch has been measured separately for Desktop, Tablet and Phone.
- [ ] Thumbnails show hover and selected states and remain recognizable on touch devices.
- [ ] External Preview passes checks for the first, middle and last items and a change in width.
