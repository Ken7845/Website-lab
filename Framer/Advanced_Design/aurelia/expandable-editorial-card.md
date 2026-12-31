# Advanced Framer Component — Expandable Editorial Card

> Status: **Canonical; project-specific**.
> Provenance: AURELIA MenuDishCard, recorded verification 2026-08-11.
> Verification boundary: Dated implementation evidence; runtime, new content and changed widths require targeted validation. Repository classification added 2026-10-03; no fresh Canvas verification.

## When to use it

Use this pattern for wide cards in menu, portfolio, product or case study lists. On Desktop / Tablet, each card initially shows an image, title and short description. Clicking makes the card taller, enlarges the image and replaces the short description with a longer story. Phone keeps a static layout so touch users can read without Desktop hover and expansion interactions.

## Key decisions

- Use one shared Component for all entries. Set each entry's content through Instance Properties.
- Use regular Variants only for breakpoints and expansion states. These are `Desktop`, `Tablet`, `Phone`, `Desktop Expanded` and `Tablet Expanded`.
- For Hover, create a Gesture Variant from each corresponding collapsed Variant. Reuse it across records.
- `Story` is a multiline String Property. In the expanded state, hide both `Title` and `Description` so the text area displays only `Story`. No content Variants are needed.
- In the collapsed state, reuse the existing `Arrow Essentials / Arrow Right` from Home (24×24, `#1A1A1A`, Stroke Width 1.6). In the expanded state, use `Arrow Up` from the same Icon Set.
- Phone must inherit no click event, show no arrow and convey all the information without Hover.
- The outer list Stack controls the Page Instance width via Fill (`1fr`). Keep responsive sizing at page level. Avoid substituting `100%` Relative or the fixed width of a Variant on the component canvas.
- Use `spring-physics 250 30 1 0s` for all state changes, with stiffness fixed at 250.

## Recommended hierarchy

```text
Expandable Editorial Card Component
├── Properties
│   ├── Image
│   ├── Title
│   ├── Description
│   └── Story (multiline)
├── Desktop / Tablet / Phone
│   ├── Image
│   ├── Copy
│   │   ├── Title
│   │   ├── Description (visible)
│   │   └── Story (hidden)
│   └── Story Arrow → Arrow Essentials / Arrow Right
├── Desktop Expanded / Tablet Expanded
│   ├── Larger Image
│   ├── Copy
│   │   ├── Title (hidden)
│   │   ├── Description (hidden)
│   │   └── Story (visible)
│   └── Story Arrow → Arrow Up
└── Desktop Hover / Tablet Hover
    └── Same external dimensions; surface, border, or arrow emphasis only
```

## Native interaction model

1. Duplicate each collapsed Desktop / Tablet Variant to create a regular Expanded Variant.
2. Use native `SET_VARIANT` on each collapsed card to target the Expanded state for that breakpoint. Expanded must return directly to the corresponding collapsed state.
3. Create a `gesture="hover"` Variant from each of the two collapsed Variants. Preserve width, height, padding, gap and image dimensions on Hover. Change only the surface, border or icon emphasis.
4. Explicitly clear the `onTap` inherited from the primary Variant on the Phone Replica and hide the arrow.
5. Use `auto` height and a continuous transition so the parent Stack accommodates the actual expanded height. Avoid simulating expansion with an Overlay.

## Verified AURELIA implementation (2026-08-11)

```text
Component: MenuDishCard

Properties:
Dish Image
Dish Name
Description
Story

Desktop collapsed: 1056px wide, 20px padding, 32px gap, image 240×180
Desktop expanded:  1056px wide, 28px padding, 40px gap, image 380×285

Tablet collapsed: 730px wide, 18px padding, 28px gap, image 220×165
Tablet expanded:  730px wide, 20px padding, 28px gap, image 300×225

Phone: 350px wide, vertical static layout, no arrow, no click-to-expand
Page Instance width: 1fr / Fill inside the movement Stack at all three breakpoints
Arrow affordance: 44×44 wrapper, Arrow Essentials Arrow Right / Arrow Up, icon 24×24, #1A1A1A, stroke 1.6
Transition: spring-physics 250 30 1 0s
```

Each of the seven `/menu` Page Instances has its own Image, Dish Name, Description, Story and Image Alt. To add an eighth entry, duplicate one Page Instance and edit its Properties. Never add a content Variant.

## Acceptance checks

- Collapsed and Hover have identical outer dimensions. Hover leaves adjacent cards in place.
- On Desktop and Tablet, the click path is `Collapsed → Expanded → Collapsed` and stays within the same breakpoint.
- In Expanded, the image is visibly larger, Title and Description are fully hidden, the text column shows only the complete Story and the arrow points up.
- As the parent container resizes in page Preview, the card width follows the outer border. All seven instances must use Fill (`1fr`) on Desktop, Tablet and Phone.
- Phone has no arrow, Hover or expansion event. The reading order stays image → title → short description.
- The first, middle and last instances have distinct Story and image Alt values. Replicas inherit Page Instance data correctly.
- Long titles, the longest Story, landscape and portrait image swaps and missing optional fields cause no horizontal overflow or empty gaps.
- With Reduced Motion, both final states remain clear. The information is understandable without the animation.

## Common failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Tapping on Phone jumps to Desktop Expanded | The Replica inherited the primary Variant event | Explicitly clear the corresponding `onTap` action on the Phone Variant. |
| The list jumps on Hover | Hover changed image size, padding, gap or outer height | Restore the collapsed dimensions. Change only color, border or icon emphasis. |
| Seven dishes require seven sets of Variants | Content is modeled as state | Keep one set of structural Variants and move content to Properties / CMS. |
| The short description remains visible after expansion | Expanded has no visibility override for Description / Story | Explicitly hide Description and show Story in Expanded. |
| The dish name remains visible after expansion | Only Description / Story visibility changed | Hide Title in Expanded as well, leaving only Story in the text area. |
| The card looks correct on the canvas but fails to follow the border in Preview | The Page Instance uses `100%` Relative and width ownership is unclear | Set each Page Instance to Fill (`1fr`) in the parent Stack and keep Copy inside the component at `1fr`. |
| The arrow style differs from Home | A similar Phosphor icon was selected by appearance alone | Read the Home reference node and reuse its `Arrow Essentials` icon set, color, dimensions and Stroke Width. |
| Editing one image changes all cards | Content was set on the Component Definition | Edit the Image Property and Alt on the Page Instance. |
| A Gesture Variant screenshot fails | The Gesture Variant is outside the regular top-level Variant set | Verify dimensions and tokens through structural readback and capture the corresponding regular collapsed / expanded Variant. |
