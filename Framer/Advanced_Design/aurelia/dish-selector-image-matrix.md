
# Advanced Framer Component — Dish Selector Image Matrix and Text Reels

> Status: **Canonical selector / reel; project-specific**.
> Provenance: AURELIA fixed seven-item selector, exact recorded instance 2026-08-10.
> Verification boundary: Parameters belong to this example; content count, width and breakpoint changes need fresh validation. Repository classification added 2026-10-03; no fresh Canvas verification.

## When to use it

Use this pattern for a selector with a fixed number of dishes, projects or products. Clicking a thumbnail slides the corresponding main image in horizontally. Other thumbnails remain dimmer and smaller. The number, title and description roll in sync within their own clipping windows.

This pattern suits a visual narrative led by images, with supporting text that updates on selection. Avoid using it for an ordinary gallery grid or a CMS list whose item count changes frequently.

## Interaction goals

- Click any thumbnail to switch to the corresponding Item Variant.
- Enlarge and brighten the current thumbnail. Shrink and dim the others while keeping them clickable.
- Move one continuous Image Strip horizontally so the new image enters from the right. Avoid toggling individual images or crossfading opacity.
- Number, Title and Description each use an independent vertical reel. Each reel shows one row per state.
- Give each breakpoint an independent coordinate system. Phone requires its own layout instead of a scaled Desktop copy.

## Recommended component model

```text
DishSelector Component
├── Content Properties
│   ├── Dish 01–07 Image       # Bind the main image and thumbnail to the same Property
│   ├── Dish 01–07 Title
│   ├── Dish 01–07 Story       # Desktop / Tablet
│   └── Dish 01–07 Phone Description
├── Variants
│   ├── Item 01–07 / Desktop
│   ├── Item 01–07 / Tablet
│   └── Item 01–07 / Phone
└── Selector Layout
    ├── Meta Column
    │   ├── Number Window (fixed, clip) → Number Reel
    │   ├── Title Window (fixed, clip) → Title Reel
    │   ├── Long Description Window (Desktop/Tablet only) → Long Reel
    │   └── Short Description Window (Phone only) → Short Reel
    ├── Image Viewport (fixed, clip) → Image Strip
    │   ├── Slide 01
    │   ├── …
    │   └── Slide 07
    └── Preview Rail
        ├── Preview 01 → SET_VARIANT Item 01
        ├── …
        └── Preview 07 → SET_VARIANT Item 07
```

## Content, state and replacement paths

Each Variant represents only the current selection and breakpoint. Store individual dish images and copy in Component Properties. The main image and its matching thumbnail must reference the same Image Property so template users can replace both in one edit.

For 7 fixed items, use 21 states (7 items × 3 breakpoints). If the count changes dynamically, switch to CMS / Carousel instead of accumulating more Variants.

## Image matrix — One moving track inside a fixed clipping frame

`Image Viewport` is both the clipping frame and the displacement coordinate system. Set `layout: null` and `overflow: clip`, with fixed width and height at each breakpoint. Every slide must match the Viewport's fixed width and height at that breakpoint.

```text
Image Strip left = -(itemIndex × slidePitch) + opticalCorrection
```

`slidePitch` is independent of the parent's remaining width. Never derive it from `1fr` or a percentage. As the parent changes width, the Viewport, slide and left offset must share a stable coordinate system to prevent gaps or glimpses of the previous or next image at the edges.

### Implementation logic — Two independent sizing systems

Keep the component's two sizing systems separate.

```text
Outer responsive layout
Page Section → Component Instance → available space / breakpoint
        │
        └── Select the corresponding Desktop / Tablet / Phone Variant

Internal animation coordinates
Fixed Viewport / Window → Fixed Slide / Reel Row → state left / top
```

The external Instance can shrink with the page, change columns or have a `max-width`. Its job is to provide enough space and switch to the correct Variant. The internal Viewport, slides, text windows and reel rows maintain stable pixel coordinates. Keep these two responsibilities on separate nodes.

For images, `Viewport.width === Slide.width === slidePitch`. For text, `Window.height === row.height` and `reelPitch === row.height + gap`. A state change moves a continuous track a known distance without recalculating or scaling the images or text.

```text
Selected index i (0-based)
imageStrip.left = -(i × imagePitch)
numberReel.top  = -(i × numberPitch)
titleReel.top   = -(i × titlePitch)
bodyReel.top    = -(i × bodyPitch)
```

First align the edges mathematically. Only after screenshots confirm accurate boundaries may individual states receive a tiny `opticalCorrection`. Never use optical correction to conceal an incorrect pitch.

### Preventing excessive image stretching

The outer Section can respond to width changes while the main image track retains its fixed dimensions.

```text
Responsive outer section
└── Component Instance (reserves stable space for the current Variant)
    └── Image Viewport — Fixed width + Fixed height + overflow clip
        └── Image Strip — Fixed total width, horizontal Stack, gap 0
            └── Each Slide — exactly Viewport width × Viewport height
                └── Image Fill — displays each image with the intended crop / focus in its own slide
```

- The Viewport is the sole visible boundary. Keep `Fill`, `%` and `1fr` out of its track calculations.
- Each slide must match the Viewport dimensions. `fit` / `cover` control only cropping inside the slide and must leave its dimensions unchanged.
- If the Instance becomes too narrow for a Variant's fixed Viewport, switch the page to the Phone Variant, change the outer layout or limit the Instance's maximum width. Never compress a Desktop slide.
- Test changes in available space in Preview as well as named devices. Resize the page instance's parent container or the Preview width, then verify Viewport boundaries, strip left offsets for 01/04/07, image focus and the absence of neighboring slide fragments.

The thumbnail rail only triggers `SET_VARIANT` and displays the selected state. The Variant handles image track movement. Apply the current item's scale / brightness to the Preview itself so hover or selected states leave neighboring items in place.

## Reel fundamentals — Window height and actual pitch

Each scrolling text element needs a separate structure. A fixed-height Window clips overflow around a vertical Stack Reel, with a separate Rich Text layer per item. Avoid combining all numbers or all copy in one text box.

```text
reel top = -(itemIndex × rowPitch) + opticalCorrection
rowPitch = actual rendered row height + stack gap
```

Measure `rowPitch` using the actual Rich Text line-height and Stack gap. Font size alone is insufficient. Long descriptions and short Phone descriptions need separate tracks because their line heights, window heights and pitches differ. Keep fixed text such as `/07` outside the Number Reel so it stays still as the current number rolls.

Use similar native spring transitions across tracks so images, numbers, titles and descriptions finish with a consistent sense of direction and similar timing. Avoid opacity crossfades that leave ghost images or obscure the direction of travel.

### Alignment after text changes

Before editing text, determine whether the change will affect the actual row height. Single-line Phone Descriptions must meet all of the following conditions.

1. Every entry fits on one line within the Short Description Window.
2. Every Rich Text row has the same fixed height. Never let a single row wrap using `auto` height.
3. Recalculate the text reel's `top` using `row.height + gap`. All 7 Phone states must use the same pitch.
4. Only when the first three conditions hold can the change be limited to the Phone Description Property. Leave the image track, number track and Desktop/Tablet long descriptions untouched.

If one entry fails to fit on a single line, shorten the copy first. Avoid reducing font size, shrinking the gap or forcing a single-line track to hold two lines. If the requirement explicitly calls for two lines, create a two-line Phone description Variant / separate Reel and recalculate the window, row height, pitch and all 7 state top offsets. This requires structural work beyond a copy edit.

## Verified AURELIA dimensions (7 fixed items)

| Breakpoint | Image Viewport / Slide | Image Strip | Image left pitch | Number pitch | Title pitch | Description pitch |
|---|---:|---:|---:|---:|---:|---:|
| Desktop | 585px × 410px | 4091px × 410px | 585px (plus a small optical correction) | About 108px | 52px | 94px |
| Tablet | 500px × 410px | 4091px × 410px | 500px | About 107px | 52px | 94px |
| Phone | 350px × 250px | 2450px × 250px | 350px | 68px | 48px | 30px (short description) |

These offsets cover every Phone state.

```text
Image Strip left: 0, -350, -700, -1050, -1400, -1750, -2100
Number Reel top:  0,  -68, -136,  -204,  -272,  -340,  -408
Title Reel top:   0,  -48,  -96,  -144,  -192,  -240,  -288
Short Reel top:   0,  -30,  -60,   -90,  -120,  -150,  -180
```

The Phone short description window is 230px × 20px. Each description must fit on one line at this width to prevent wrapping from changing the 30px pitch and breaking synchronization. The recorded AURELIA transitions are `spring-duration 0.42s 0.16 0s` for text/numbers and `spring-duration 0.52s 0.18 0s` for the Phone image track.

## Implementation order

1. Determine the space available to the page instance at each breakpoint.
2. Build independent Desktop, Tablet and Phone Variants in the component. Fix the Viewport dimensions first, then those of every slide.
3. Bind Image / Title / Story / Phone Description Properties. Reuse one Image Property for each item's main image and thumbnail.
4. Build four separate Reels for Number, Title, Long Description and Short Description. Show each only at the appropriate breakpoints.
5. Calculate each Reel's top offset from the actual row height + gap. Calculate Image Strip left from the slide width.
6. Connect each Preview to native `SET_VARIANT`. Give the selected state a clear brightness/scale difference. Phone must work without hover.
7. Verify Items 01, 04 and 07 in an external instance first, then check the intervening items and different available widths.

## External Preview — Responsive verification

Verify the actual page Instance in the following order. The Component Canvas alone is insufficient.

1. Record the available Instance width, Image Viewport dimensions, slide dimensions, each reel window's dimensions and the state pitch at the target breakpoint.
2. On Desktop / Tablet / Phone, select 01, 04 and 07. Check the starting point on the first item, synchronization on the middle item and the end of the track on the last.
3. At each breakpoint, change only the outer available space once. On Desktop/Tablet, confirm the parent leaves the fixed Viewport unstretched. On Phone at 320px and 390px, check for main image overflow, text wrapping and touch access to the Previews.
4. Trigger a thumbnail switch. Confirm that only Image Strip `left` moves the image, and only each Reel's `top` moves its respective number, title or text. Opacity and visibility cannot substitute for movement.
5. If something fails, follow `Section → Instance → Variant → Viewport/Window → Strip/Reel` to find the first node with inconsistent dimensions or state. Avoid starting with smaller type or individual image adjustments.

### Single-pass acceptance matrix

| Check | 01 | 04 | 07 | Width change | Pass condition |
|---|---:|---:|---:|---:|---|
| Image window | Required | Required | Required | Required | No white gaps, neighboring slides or unintended stretching |
| Number Reel | Required | Required | Required | — | Current number fully visible, `/07` stationary |
| Title Reel | Required | Required | Required | — | Only the current title appears in the window |
| Phone short description | Required | Required | Required | 320 / 390 | Single line, no clipping, consistent pitch for top offsets |
| Preview rail | Required | Required | Required | 390 | Current item stands out and all thumbnails stay clickable |
| Desktop / Tablet regression | — | — | — | Once each | Phone edits leave their copy, tracks and images unchanged |

## Acceptance and regression checks

- Item 01 — The main image's left edge, number, title and short description all align with the start of their windows.
- Item 04 — No neighboring slide is visible. All three text reels show row 4.
- Item 07 — The end of the track shows no white gap, overflow or jump.
- Phone at 320px and 390px — Short descriptions stay on one line, no horizontal overflow appears and Previews remain tappable.
- Desktop / Tablet — Phone edits leave their track positions intact without recalculation or overrides.
- Replacing an item's Image Property updates the main image and thumbnail together, preserving state mapping, track length and total count.
- Reduced Motion — The final selection, number and text remain clear without relying on motion to communicate the state.

## Common failure modes

| Symptom | Common cause | Fix |
|---|---|---|
| A white gap or neighboring image appears after switching | Viewport/slide uses Fill, percentages or `1fr` | Use Fixed at each breakpoint and recalculate left from the actual pitch. |
| Fragments remain above or below numbers or text after rolling | The Window lacks clipping or rows share one layer | Use a fixed Window height, `overflow: clip` and independent Rich Text rows. |
| Phone copy rolls out of alignment | A short description wraps or uses the long description pitch | Keep one line and a separate Window / Reel for short descriptions with a 30px pitch. |
| Replacing an image leaves the main image and thumbnail out of sync | Two independent Fills supply the images | Bind both to the same Image Property. |
| Selecting a thumbnail pushes adjacent items away | The outer rail or layout container scales | Apply selected/hover effects only to the internal visual layer of the Preview. |
| Phone edits affect Desktop / Tablet | Values changed on the primary Variant instead of a Phone override | Edit only the relevant Phone Variant and read back key values at both other breakpoints. |

## Editing constraints

When the task only calls for shorter Phone copy, edit only the `Dish 01–07 Phone Description` Properties and verify that they fit on one line. Leave image Properties, Image Strip, Image Viewport, slide dimensions, the top offsets and gaps of the number/title/short description Reels and the Desktop / Tablet Variants unchanged.

## 1:1 Example — AURELIA DishSelector (2026-08-10)

This is the recorded fixed seven-item AURELIA implementation. Reproduce it with the same structure, values, bindings and states. Image sources can change, but the count must stay at 7.

### Component, Properties and states

```text
Component: DishSelector

Image properties:
Dish 01 Image … Dish 07 Image
  └── Bind each Property to both Main Image NN and Preview NN

Text properties:
Dish 01 Title … Dish 07 Title
Dish 01 Story … Dish 07 Story                 # Desktop / Tablet
Dish 01 Phone Description … Dish 07 Phone Description # Phone only

Variants (21):
Pasta, Bread, Dark course, Blue plate, Shellfish, Avocado, Salad
Pasta Tablet, Bread Tablet, Dark course Tablet, Blue plate Tablet,
Shellfish Tablet, Avocado Tablet, Salad Tablet
Pasta Phone, Bread Phone, Dark course Phone, Blue plate Phone,
Shellfish Phone, Avocado Phone, Salad Phone
```

Each `Preview NN` uses native `SET_VARIANT` to target the state at the same index. The current Preview is brighter and larger. Unselected items retain their clickable areas. On Phone, the current selection must be identifiable without hover.

### Exact AURELIA Phone hierarchy and values

```text
Pasta Phone … Salad Phone
└── Dish Display
    ├── Dish Meta
    │   ├── Dish Number Window: height 58px, overflow clip
    │   │   └── Dish Index Reel: vertical stack, row 58px, gap 10px
    │   ├── Dish Title Window: 230px × 38px, overflow clip
    │   │   └── Dish Title Reel: vertical stack, row 38px, gap 10px
    │   ├── Long Description Window: visible false
    │   └── Short Description Window: 230px × 20px, overflow clip
    │       └── Short Description Reel: 230px × auto, vertical stack,
    │           each row 230px × 20px, font Inter 12px / 1.25em,
    │           gap 10px, transition spring-duration 0.42s 0.16 0s
    └── Dish Image Viewport: 350px × 250px, layout null, overflow clip
        └── Dish Image Strip: 2450px × 250px, horizontal stack, gap 0px,
            transition spring-duration 0.52s 0.18 0s
            └── Dish 01–07 Main Image: each 350px × 250px
```

```text
Phone state      Image Strip left   Number top   Title top   Short Description top
Pasta Phone       0px                 0px          0px         0px
Bread Phone      -350px              -68px        -48px       -30px
Dark course      -700px             -136px        -96px       -60px
Blue plate      -1050px             -204px       -144px       -90px
Shellfish       -1400px             -272px       -192px      -120px
Avocado         -1750px             -340px       -240px      -150px
Salad           -2100px             -408px       -288px      -180px
```

Phone Description Properties (the only Phone text edited in this pass):

```text
01  Peas and brown butter in broth.
02  Warm milk bread with butter.
03  Roasted allium, smoke, acidity.
04  Day’s catch with herbs and sauce.
05  Shellfish with citrus and fennel.
06  Avocado with lime and chilli.
07  Little Gem, herbs, vinaigrette.
```

### Constraints for reproducing AURELIA

- Fix all 7 Phone Main Images at 350px × 250px, with a total Strip width of 2450px and a 0px gap.
- Every Phone Short Description row must be 20px high with a 10px gap, keeping the pitch at 30px. A longer sentence must never change an individual row's height.
- Desktop/Tablet use their own long `Story` descriptions and independent tracks. Phone uses `Phone Description`. Each breakpoint has separate image and text state positions.
- Before accepting the reproduction, preview 01/04/07 at 320px and 390px on an external page and spot-check Desktop and Tablet once each.
