# Motion Design in Framer — Custom Cursor Hover Previews for Portfolio Items

> Status: **Reference; mixed provenance**.
> Provenance: Ken Studio Works cursor preview and later AURELIA fixed cursor-reel notes; dates are retained in their respective sections.
> Verification boundary: Read only the matched project section; pointer behavior is not a Phone interaction contract. Current capability and runtime must be revalidated. Repository classification added 2026-10-03; no fresh Canvas verification.

## When to use it

Use this pattern for hover previews in portfolio lists, menus, directories and archive indexes.

- Hovering over an option turns the pointer into a preview image of the work.
- Moving the pointer away makes the preview disappear naturally.
- Moving from one option to another changes the preview smoothly without a sudden flash.
- By default, the page shows a clean text list with no fixed preview stage.

Prefer native Framer features for this effect. It requires no custom code.

## Core approach

Avoid building a separate hover overlay for every option.

Use the following approach for smoother transitions.

1. Create one shared Custom Cursor component.
2. Give the component multiple variants, one for each project's preview image.
3. Bind every project option to the same custom cursor component.
4. Switch only the custom cursor variant between project options.
5. Add transitions to the component variants so the image, dimensions, shadow and other properties animate during a switch.

When the pointer moves from project A to project B, the same cursor component changes state and Framer can avoid abruptly replacing one component with another.

## Recommended structure

```text
Cursor Preview / Works
├── Variant: Fighting the Chemistry
│   └── Frame: preview image
├── Variant: Campus
│   └── Frame: preview image
├── Variant: Golden Moment
│   └── Frame: preview image
└── Variant: Shadow
    └── Frame: preview image
```

The page contains the following project list.

```text
Project Index
├── Fighting the Chemistry row
├── Campus row
├── Golden Moment row
└── Shadow row
```

Every row uses Framer's `Custom Cursor` setting to reference the same `Cursor Preview / Works` component. Only the variant differs.

## Build steps

### 1. Create a shared cursor component

Create a Framer component and give it a descriptive name.

```text
Cursor Preview / Works
```

Its sole responsibility is the cursor preview image. Keep the page layout separate.

### 2. Create multiple component variants

Assign one variant per project.

- Fighting the Chemistry
- Campus
- Golden Moment
- Shadow

Place one image frame in each variant.

### 3. Bind the custom cursor to each project row

Give each project row these two settings.

- Custom Cursor: `Cursor Preview / Works`
- Select the corresponding project name for Variant.

The following table shows the mappings.

| Row | Custom Cursor Component | Variant |
|---|---|---|
| Fighting the Chemistry | Cursor Preview / Works | Fighting the Chemistry |
| Campus | Cursor Preview / Works | Campus |
| Golden Moment | Cursor Preview / Works | Golden Moment |
| Shadow | Cursor Preview / Works | Shadow |

### 4. Add a transition to the cursor preview component

Add a transition to the root frame of each component variant.

Start with a fairly light spring.

```text
spring-duration 0.45s ~ 0.55s
bounce 0.16 ~ 0.24
delay 0s
```

The Ken Studio Works example felt close to the following setting.

```text
spring-duration 0.52s 0.22 0s
```

The transition serves three purposes.

- Soften image changes.
- Ease changes in cursor preview dimensions.
- Avoid a jump when switching between landscape and portrait images.

### 5. Add a subtle transition to the custom cursor binding only if needed

Framer warns that custom cursor transitions can make the pointer feel slow. Keep the default light.

Add a subtle transition only when the intention is for the image to follow the pointer with a soft, slightly delayed feel.

Ken Studio / AURELIA use this lighter follow setting.

```text
spring-physics 400
```

If following still feels sluggish, increase the physics value or remove the Custom Cursor transition and retain only the Reel / variant switching animation.

## Image proportions and content integrity

Avoid forcing every cursor preview into the same aspect ratio for visual consistency.

First inspect the actual orientation of each project image.

- Use a portrait preview for a portrait image.
- Use a landscape preview for a landscape image.
- Never crop a landscape image into portrait orientation.
- Preserve the subject, people, buildings and spatial relationships in the composition.

The Ken Studio Works example used these dimensions.

| Work | Source tendency | Cursor preview size |
|---|---:|---:|
| Fighting the Chemistry | portrait | 178 × 216 |
| Campus | portrait | 178 × 216 |
| Golden Moment | portrait | 178 × 216 |
| Shadow | landscape | 252 × 168 |

Use the following priorities.

- Preserve the entire subject first.
- Aim for a consistent sense of size second.
- Allow different cursor preview dimensions for different works if a uniform ratio would sacrifice content.

## Handling image assets

Follow these rules for images from `content-library`.

1. Avoid opening the original full-size image directly for visual inspection.
2. Never upload the original image directly to Framer.
3. Generate a web-sized derivative first.
4. Use the derivative as the Framer asset.
5. Leave the original in `content-library` without overwriting it.

The Campus / Shadow examples used compressed web derivatives uploaded to Framer.

## Common mistakes

### Mistake 1 — Building an independent overlay for every row

This creates several problems.

- The overlay switches abruptly as the pointer moves between rows.
- Old overlays can linger, references may break and hover leave can become unreliable.
- The page structure becomes increasingly heavy.

Use a shared solution.

- Use Custom Cursor.
- Give one component multiple variants.

### Mistake 2 — Building four separate cursor components for four projects

This affects transitions in two ways.

- Framer replaces the component during a switch.
- Motion can feel abrupt.

Keep the setup simple.

- Use one cursor component.
- Give it four variants.
- Switch only the variant between rows.

### Mistake 3 — Applying one fixed crop ratio

This can compromise the work.

- Landscape images get cropped into portrait orientation.
- Part of the subject disappears.

Adapt the preview to the source.

- Size each preview to suit the orientation of the project asset.
- Allow a mix of portrait and landscape images.

### Mistake 4 — Keeping a fixed Preview Stage

This changes the intended experience.

- The list loses its simplicity.
- The image reads as a right-hand display area and the effect of the cursor becoming an image is lost.

Keep the focus on the list.

- Show only the project options by default.
- Reveal images only in the hover cursor.

## QA checklist

Run these checks after implementation.

- Does the default state show only the project list?
- Does the cursor preview appear when the pointer enters a row?
- Does the image change smoothly as the pointer moves from row A to row B?
- Does the preview disappear when the pointer leaves the list?
- Do portrait and landscape images both preserve the subject?
- Are rows with confirmed routes still clickable?
- Have rows with unconfirmed routes remained free of unintended links?
- Is the Framer review free of blocking errors?
- Does the mobile experience communicate essential information without hover?

## Ken Studio Works implementation record

Project — `Ken Studio`

Page — `/works`

Area — `Observation`

The recorded implementation has the following features.

- It uses native Framer Custom Cursor.
- It uses one shared cursor preview component, `Cursor Preview / Works`.
- It has four variants.
  - `Fighting the Chemistry`
  - `Campus`
  - `Golden Moment`
  - `Shadow`
- `Fighting the Chemistry` and `Golden Moment` retain their confirmed click routes.
- `Campus` and `Shadow` remain unlinked pending route confirmation.
- It has no fixed Preview Stage.
- It uses no custom code.

## Reusable summary

For Framer portfolio list hover previews, use one custom cursor component with multiple variants, bind each list item to a different variant of the same component and add a light transition to the variants. Size previews to follow each work's aspect ratio without imposing a uniform crop.

## Troubleshooting missing previews after converting rows to components

After converting project rows into a component, the custom cursor preview may still appear in the component but disappear in the page preview.

The image is usually still present. Check whether the cursor binding reached the actual page instance.

Check the following in order.

1. Does the cursor preview component still exist?
2. Does it have a variant for each project?
3. Is the custom cursor set on the project row component variant?
4. Does the row instance on the page also retain the custom cursor?
5. Does the row instance on the page select the correct row variant?
6. Have Desktop / Tablet / Phone all been checked?

Keep this distinction in mind.

```text
A component variant has a cursor
≠
The page instance is guaranteed to display the cursor
```

Framer component instances may have their own overrides. After converting rows to components, always return to the page and inspect the actual instances.

## Adding new projects to the cursor preview

Reuse the existing cursor system when adding a project.

The simplest approach follows these steps.

1. Duplicate a similar variant in `Cursor Preview / Works`.
2. Rename it for the new project.
3. Replace the preview image.
4. Adjust the preview dimensions to suit the asset's orientation.
5. Return to the page and duplicate an `Archive Option Row` instance.
6. Edit Number, Title, Meta, Fill and Link on the Instance.
7. Confirm on the page instance that the custom cursor points to the new preview variant.

Use the same complete checklist for every new project to avoid ad hoc repairs.

## Turning lists into components — Where to bind the cursor

When each list row needs editable copy, a light gray hover state and a floating image preview, make **the row itself** a native Component. Keep the full list and preview separate from the row component.

Use the following hierarchy.

```text
Page section
└── Index/List container
    ├── Chapter / Archive Row instance 01
    ├── Chapter / Archive Row instance 02
    └── ...

Chapter / Archive Row component
├── Variant: Desktop
├── Variant: Tablet
├── Variant: Phone
├── Gesture variant: Desktop Hover
└── Gesture variant: Tablet Hover

Cursor Preview component
├── Variant: item 01 image
├── Variant: item 02 image
└── ...
```

### Component responsibilities

Limit the `Chapter / Archive Row` component to the following responsibilities.

- String properties for title and description.
- Layout within the row on Desktop / Tablet / Phone.
- Dividers, padding and `height="auto"`.
- Light gray background and a short transition in the native Hover gesture variant.

Limit the `Cursor Preview` component to the following responsibilities.

- The image for each item.
- Each image's preview width and height.
- Transitions between variants.

On the page, **each Row instance** controls its content and cursor bindings.

- Its own title and description values.
- A Custom Cursor pointing to the same `Cursor Preview` component.
- The correct image variant of the Custom Cursor.

Setting the custom cursor only in the Row component definition is insufficient. Page instances can have their own overrides after conversion. Check the cursor binding of every instance at page level before finishing.

### Verified Ken Studio example

`Ken Studio / Works / Observation Index Area` uses `ArchiveOptionRow`.

- The Row has `Desktop`, `Phone` and the corresponding Hover gesture variants.
- `Project Title`, `Meta`, `Number`, `Project Link`, `Base Fill` and `Hover Fill` are all instance properties.
- Each project instance on the page binds to the corresponding variant of `Cursor Preview / Works`.
- Hover uses the component's internal state. Cursor Preview remains an independent component.

This prevents previews from disappearing after conversion and makes individual row content, mobile layout and hover appearance reusable.

### Preview images — Choose between full content and a uniform scrolling window

When source aspect ratios differ, a standard Frame fill cannot automatically meet both requirements at once. Select a strategy first.

| Goal | Preview Frame | Image treatment | Suitable for |
|---|---|---|---|
| Show each complete image | Fixed width, `fit-image` height | Preserve the actual image ratio | Static cursor previews / variants of different sizes |
| Roll all states at a fixed pitch | Lock every slide to the same width and height | Use assets with one aspect ratio or prepare letterboxed derivatives | Vertical / horizontal reels |

A fixed Reel cannot fully cover the same window with both a landscape and a portrait image at their original proportions without cropping at least one. If preserving all content matters more than filling the frame, prepare web derivatives with background margins and a uniform aspect ratio for mismatched images before uploading to Framer. Never stretch the original.

Use `overflow: clip` and a small corner radius to define the visible window edges. Handle image composition separately.

## Complete implementation — Fixed-size Cursor Preview Reel

This reusable native Framer approach suits a fixed set of directory entries, dishes, projects or chapters when the desired effect is rolling images with a slightly delayed cursor follow, without a fade.

### 0. Establish the content count and asset strategy first

Confirm three things before starting.

1. Is the item count fixed? For example, AURELIA has exactly 4 chapters. Adding an entry changes the counts of row instances, cursor variants and Reel slides together. A CMS list that can grow indefinitely cannot manage this setup.
2. Must every Reel cell have the same dimensions? If so, standardize the canvas ratio of all image derivatives first. Otherwise, give each image its own `fit-image` variant and drop the fixed-pitch Reel.
3. Does Phone need hover? Phone must convey essential information without cursor previews and retain full titles and descriptions. Desktop pointer devices are the primary setting for this effect.

### 1. Establish three independent layers

```text
Section / List container
├── Row instance 01 → cursor variant 01
├── Row instance 02 → cursor variant 02
└── Row instance 03 …

Row component
├── Desktop / Tablet / Phone variants
├── Desktop Hover / Tablet Hover gesture variants
└── editable title + description properties

Cursor Preview Reel component
├── State variant 01
├── State variant 02
└── …
    └── one shared clipped viewport + one shared image stack
```

Keep the row, full list and cursor preview in separate components or containers. They differ in how they are reused, edited externally and adapted across breakpoints.

### 2. Required Row component setup

1. Create a component from a correctly laid-out source row or build one with the same structure.
2. Build three regular variants, `Desktop`, `Tablet` and `Phone`, inside the component. Avoid forcing breakpoints through page instance overrides.
3. Use separate string properties for the title and description, such as `Chapter Title` and `Chapter Description`.
4. Use only Gesture variants for Hover, with a light gray background, `scale = 1` and a short tween/spring. Keep the row at its original size.
   - Create corresponding Hover gesture variants for Desktop, Tablet and Phone so narrow previews with a pointer also behave consistently.
   - Real touch devices have no hover or cursor. Phone text must stand on its own without relying on a preview image for information.
5. Each internal variant's reference dimensions must match the external page instance for the corresponding device, with `height="auto"` on both. The AURELIA example uses Desktop `1136px`, Tablet `754px` and Phone `350px`. All page instances use `width="1fr" height="auto"`.
6. Use an instance of the same Row component for each page entry. Select the corresponding internal variant at the Desktop / Tablet / Phone breakpoint.

This sizing contract prevents distorted proportions, altered text wrapping and inconsistent divider widths when the component is used externally.

### 3. Exact structure of the Cursor Preview Reel component

This example has 4 items measuring `300 × 200px` each.

```text
ChapterCursorPreview
├── Arrival variant
│   └── Preview Viewport — 300 × 200, overflow: clip
│       └── Preview Reel — vertical Stack, 300 × auto
│           ├── Slide 01 — 300 × 200
│           ├── Slide 02 — 300 × 200
│           ├── Slide 03 — 300 × 200
│           └── Slide 04 — 300 × 200
├── First Plates variant  → Reel top: -200px
├── From the Kitchen      → Reel top: -400px
└── After                 → Reel top: -600px
```

Apply these construction rules.

- The Viewport must have fixed width and height, `overflow: clip` and a small corner radius. It is the only visible window.
- Use one vertical Stack for the Reel with `gap: 0px`, the same width as the Viewport and height `auto`.
- All slides must have identical dimensions. Displacement for state `n` = `-(n - 1) × slide height`.
- Create all images once in the Primary Variant's Stack. Other state variants override only the Reel's `top`. Avoid copying the image set into every Variant.
- Give the Reel itself a transition close to `spring-duration 0.52s 0.22 0s`. Use a similar transition on the root variant to synchronize size / outer frame states.
- For later image changes, replace only the fill of the corresponding slide in the Primary Stack. Every state inherits it automatically.

### 4. Set Custom Cursor bindings on page instances

Apply these settings to each actual Row instance.

```text
Custom Cursor type: ComponentNode
Component: ChapterCursorPreview
Variant: state corresponding to that row
Follow: false
Transition: spring-physics 400
```

The two transitions have separate responsibilities.

| Layer | Controls | Effect |
|---|---|---|
| Reel transition | Image Stack `top` | Vertical rolling between states |
| Custom Cursor transition | Position of the preview as it follows the pointer | Slight lag / spring-back in the Ken Studio style |

A Reel transition alone leaves pointer following immediate. A Custom Cursor transition alone adds lag but produces abrupt image switches. This effect needs both.

A Cursor setting in the component definition cannot prove that the page instance uses it. After converting rows to components, read back and check `customCursor.componentNodeId`, `variant` and `transition` on every instance at Desktop, Tablet and Phone on the page.

### 5. Template delivery — Replace preview images in one place

Avoid asking buyers to replace each image across four Variants. That can leave incorrect replica overrides that reveal old images while the Reel rolls.

Create a fixed number of **image properties** directly on the `Cursor Preview Reel component`.

```text
Arrival Preview Image
First Plates Preview Image
From The Kitchen Preview Image
After Preview Image
```

Bind each property only to the `fill` of its corresponding slide in the Primary Variant's Reel. All other cursor state variants must inherit that same Reel and its fill bindings. Never replace images separately on a Replica Variant.

Template users follow this editing path.

1. Open `ChapterCursorPreview` in the Components panel.
2. Replace the four `… Preview Image` values in the properties on the right.
3. Preserve the Slide order and keep the existing slides without adding or deleting any.
4. Return to Desktop and Tablet Preview and move the pointer across all four rows. Confirm that each Row's Cursor variant still shows the correct image.

This is a global preview component. The image properties appear on the `ChapterCursorPreview` component definition. Individual `EveningChapterRow` instances have no separate image controls. One replacement synchronizes all four list rows and every responsive breakpoint.

### 6. Verified AURELIA example

The `ChapterCursorPreview` component uses these settings.

- 4 states, Arrival, First Plates, From the Kitchen and After.
- Fixed Viewport of `300 × 200px`.
- 4 Slides, each `300 × 200px`.
- Reel displacements of `0 / -200 / -400 / -600px`.
- Reel transition of `spring-duration 0.52s 0.22 0s`.
- Row Custom Cursor transition of `spring-physics 400`.
- One image property each for Arrival / First Plates / From The Kitchen / After, bound to the corresponding Primary slide in the shared Reel.

### 7. Final QA checklist

- The default page has no fixed preview stage.
- Each row's title and description remain editable on the external instance.
- Each Desktop, Tablet and Phone Row instance uses its matching internal variant.
- All rows share one Cursor component ID and each selects its own matching Cursor variant.
- Every Cursor binding uses the same light transition with no unintended enlargement.
- The Phone Row has a matching Hover gesture variant. Touch users can access the content without hover.
- Each of the four `… Preview Image` properties binds to one Primary Reel slide. All cursor variants remain free of image fill overrides.
- Preview Reel slides match the rows in count and order.
- The displacement of variant `n` equals `-(n - 1) × slide height`.
- No fragments of neighboring images appear outside the Viewport.
- Moving continuously from row A to row B rolls the image smoothly without a hard cut. The cursor frame follows with slight lag.
- When image ratios differ, the implementation explicitly uses cropping or letterboxed derivatives and avoids stretching.
- Reading and interaction on Phone work without hover.
- Framer change diagnostics show no blocking error. Check the follow feel in a real Desktop / Tablet Preview.

When adding projects, avoid duplicating Desktop, Phone and Hover content Variants inside the archive row component. The Row component maintains structure and state only. Keep project content on the page Instance.

## When to use transitions

Cursor preview smoothness comes primarily from the transition on the preview component variant.

Avoid heavy transitions on custom cursor bindings by default. They can make the preview lag behind the pointer in Framer.

Apply the following priorities.

1. Set the transition on the cursor preview component variant first.
2. If switching still feels too abrupt, add a very light transition to the custom cursor binding.
3. If following feels sluggish, remove the binding transition first and preserve the preview variant transition.

Keep one principle in mind.

```text
Keep image changes smooth and pointer following light.
```
