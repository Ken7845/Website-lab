# Advanced Framer Components — Reel Text and Button Arrow

> **Status** — Reference derived from multiple projects.
> **Provenance** — AURELIA native `Reel Text` Component, live Canvas definition, shared Navigation / Footer instances and one component screenshot readback on 2026-08-16. Submit Roofing native `Controls/Button` Component, live structural readback on 2026-10-02.
> **Scope** — Vertical reels for short, single-line text and horizontal two-arrow reels inside a Button with stable outer dimensions. Both enhance pointer interactions. Avoid treating them as general solutions for long copy, wrapping text or essential information paths on Phone.

## Text Reel — When to use it and when to avoid it

Use this pattern when a short Label needs to roll vertically through copies of the same text without changing the outer layout width. Examples include the AURELIA Footer brand name, the Navbar's `Menu / About / Reserve / Chefs` and the five Footer site links.

Avoid this component for body text that may wrap to two lines, variable-length lists, selectors needing per-item states or content that changes wrapping strategy across Desktop / Tablet / Phone. Use dedicated text windows / reels suited to those cases, such as the Dish Selector.

## Text Reel — Verified responsibilities

| Layer | Responsibility | Current evidence |
|---|---|---|
| `Reel Text` Component | Repeated text, clipping window, Hover displacement, font geometry and editable Property | Native Component definition |
| `Label` Property | One edit updates the Helper and all three Track rows | Default value `AURELIA`. All visible text uses the same variable. |
| `Link` Property | Binds the link on each Track text layer so instances can safely route to different pages | Navbar / Footer instances have their own routes among `/`, `/menu`, `/about`, `/chefs` and `/reserve`. |
| Parent Navigation / Footer Component | Placement, existing click / link containers and composition on Desktop / Tablet / Phone | Existing shared components retain responsibility for outer responsiveness and Phone Open. |
| Instance | Copy, destination route and font Variant | Desktop / Tablet Navbar uses `Button`, Desktop / Tablet Footer navigation uses `Body`, Phone keeps regular Rich Text and the Footer brand uses `League Gothic`. |

## Text Reel — Current component tree

```text
Reel Text
├── Properties: Variant, Label, Link
├── Font Variant (League Gothic / Button / Body)
│   ├── Helper Rich Text — normal flow, opacity 0, same Label + font
│   └── Text Reel Track — absolute vertical Stack, gap 0
│       ├── Label row 1 — Link Property
│       ├── Label row 2 — Link Property
│       └── Label row 3 — Link Property
└── Native Hover gesture Variant
    └── inherits the same tree; only Track position changes to `bottom: 0`
```

The Helper is the only in-flow layer that determines the component's available width. Position the Track absolutely to exclude it from width calculations. The root clips overflow, so the parent Stack only needs to place a Component Instance at its intrinsic width. As text grows, the bounds widen with the Helper.

## Text Reel — Font Variants and coordinate contract

Every Track has three rows and `gap: 0px`. Default shows the first row. Hover moves the Track to `bottom: 0px` to reveal the third.

| Variant | Font source / current values | Window and single-row height | Default Track | Hover Track | Use |
|---|---|---:|---:|---:|---|
| `League Gothic` | League Gothic 400 / `100px` / `1.2em` | `80px` | `bottom: -160px` | `0px` | Brand name |
| `Button` | Inter 600 / `10px` / `1em` / `0.02em` (matches the current `Type/Button`) | `10px` | `bottom: -20px` | `0px` | Navbar and compact button labels |
| `Body` | Inter 400 / `17px` / `1em` / `-0.012em` | `13px`, current total Track height `53px` | `bottom: -40px` | `0px` | Footer navigation |

`Body` uses inline font values because the line box of the `Type/Body` preset leaves too much visual space in this fixed-height reel. This exception applies only to this clipped, single-line track. Continue using existing Text Styles elsewhere.

## Text Reel — Implementation and replacement order

1. Confirm that the content is short and fits on one line. Select the existing `Reel Text` without creating a duplicate.
2. Choose the `League Gothic`, `Button` or `Body` font Variant. Avoid creating a Variant for each navigation item.
3. Bind the Helper and all three Track rows to the same `Label` Property. Keep the Track absolute with `gap: 0px` and keep clipping on the root.
4. If the component acts as a link, bind all three text rows in **every** Variant / Hover state to the `Link` Property first. Clear any old hard-coded route from every row.
5. When replacing a label, insert the new Instance at the original parent and index to preserve the navigation structure. Set the correct `Label`, `Link` and font Variant before deleting the old Rich Text.
6. For Navigation Phone Open, explicitly check the trigger text override on the instance. AURELIA uses `Menu` by default and `Close` when open.

## Text Reel — Responsive layout and state contract

- `Reel Text` has no Desktop / Tablet / Phone Variants of its own. The font Variants determine only the type and fixed viewport geometry.
- The shared outer Navigation owns Desktop, Tablet, Phone and Phone Open. The Footer owns Desktop, Tablet and Phone. AURELIA uses Reel Text only on Desktop / Tablet. Phone overrides it with regular Rich Text to keep hover reels out of compact touch navigation. Keep these external breakpoints out of Reel Text.
- Stop if a Label could wrap. Shorten the navigation copy first, or create a complete multiline Component / Variant and retest the window, line height, track and all states.
- The component has no separate Press state. The outer Navigation or link container retains click / Focus behavior. Check keyboard focus, link destinations and whether inner links interfere with parent triggers.

## Text Reel — Current instance mapping (verified examples)

| Location | Variant | Label | Link |
|---|---|---|---|
| Navbar links (Desktop / Tablet) | `Button` | Menu / About / Reserve / Chefs | `/menu` / `/about` / `/reserve` / `/chefs` |
| Navbar menu trigger (Desktop / Tablet) | `Button` | Menu | Parent button owns interaction |
| Navbar (Phone / Phone Open) | Regular `Type/Button` Rich Text | Menu, changing to Close when open, and Menu / About / Reserve / Chefs | Existing parent links / trigger own interaction |
| Footer links (Desktop / Tablet) | `Body` | Home / Menu / About / Chefs / Reserve | `/` / `/menu` / `/about` / `/chefs` / `/reserve` |
| Footer links (Phone) | Regular `Type/Body` Rich Text | Home / Menu / About / Chefs / Reserve | `/` / `/menu` / `/about` / `/chefs` / `/reserve` |
| Footer brand | `League Gothic` | AURELIA | `/#top` |

## Text Reel — Verification checklist

- [ ] Component controls show `Variant`, `Label` and `Link`. All three Track text layers bind to Label and Link.
- [ ] Default and Hover each show one row. The Track's default / hover `bottom` matches the selected font Variant.
- [ ] With shorter and longer **single-line** Labels, the Helper controls instance width and no fixed width persists on the parent boundary.
- [ ] Navbar Desktop / Tablet / Phone / Phone Open retain their existing arrangements. Phone Open displays `Close`.
- [ ] Footer Desktop / Tablet / Phone preserve the order and correct routes of all five navigation links.
- [ ] Check the actual destination using the pointer, keyboard Focus and real clicks. Visible text alone is insufficient.
- [ ] If the Framer linter flags a clipped Track or text edge, review screenshots of the first visible row and the row visible on Hover. Clipping is intentional. Keep it in place even if the warning persists.

## Text Reel — Known limitations and repairs

| Symptom | Cause | Repair |
|---|---|---|
| Longer text overflows or wraps | This pattern assumes one line and a fixed window | Shorten the Label. If two lines are required, build a separate multiline Variant and recalculate all geometry. |
| Clicking a new instance leads back to an old page | A Track row lacks the `Link` Property binding | Read back each row's link binding in every font / Hover state. Bind them all to the Link Property. |
| Body has too much visual spacing | It inherited the `Type/Body` line box | Retain the recorded inline `1em` line-height and `13px` clipped viewport, then recheck a Canvas screenshot. |
| Phone Open displays Menu instead of Close | Replacing only the Primary label lost the replica override | Set `Label: Close` on the trigger instance in Phone Open. |

## Text Reel — Exact verification evidence

Live readback on 2026-08-16 confirmed the `Label` and newly added `Link` controls on `Reel Text`. The Tracks for League / Button / Body and their three native Hover states used the same Label, and all Track rows bound to `Link`. The four Navigation link instances used the Button font variant and retained `/menu`, `/about`, `/reserve` and `/chefs`. The five Footer link instances used the Body font variant and retained `/`, `/menu`, `/about`, `/chefs` and `/reserve`. The Footer brand linked to `/#top`. The same readback confirmed the Phone Open menu trigger Label override of `Close`. A later readback that day confirmed the current `Type/Button` values of `10px / 600 / 0.02em / 1em`. The Button default / Hover Helper and all three Track rows matched these values. The `10px` viewport, `30px` three-row Track and `-20px → 0px` displacement stayed unchanged.

## Button Arrow Reel — When to use it and when to avoid it

Use this pattern for a stable primary or secondary CTA Button Component whose arrows should move continuously to the right through a fixed window on Desktop pointer Hover. It can work alongside an independent internal filler. Preserve the Button's outer dimensions, Label baseline, Link ownership and clickable bounds.

Avoid it for dense Navbar or Footer links, single-arrow icons without a duplicate for the loop, essential action cues on Phone or Buttons where Hover changes CTA wrapping. Phone can retain a static arrow. The purpose and function must remain clear without Hover.

## Button Arrow Reel — Verified Submit Roofing structure

```text
Controls/Button Component
├── Properties: Label (string), Destination (link)
├── Primary / Secondary
│   ├── Filler (absolute; independent surface effect)
│   ├── Label (relative, z-index 2)
│   └── Arrow Viewport (18×18, relative, overflow clip)
│       └── Arrow Track (absolute horizontal Stack)
│           ├── Arrow Right #1 (18×18)
│           └── Arrow Right #2 (18×18)
└── Primary Hover / Secondary Hover (native Hover gestures)
    └── inherit the same tree; only Filler and Arrow Track geometry change
```

| Owner | Responsibility | Verified Submit Roofing evidence, 2026-10-02 |
|---|---|---|
| `Controls/Button` Component | `Label` and `Destination` Properties; Button surface, link, padding, fixed hit-area logic and gesture states | `Label` is a string Property; `Destination` is a Link Property; Primary / Secondary and paired native Hover states exist. |
| Arrow Viewport | Stable 18×18 visible window in normal Button flow | Relative horizontal Stack, `overflow: clip`, width and height `18px`. |
| Arrow Track | Continuous horizontal movement, outside Button sizing | Absolute horizontal Stack with two `Arrow Right` icons, `30px` gap. |
| Base states | Starting reel position | Track `left: -48px`; both arrows remain 18×18. |
| Hover states | Complete the reel without reflow | Track `left: 0px`; native Hover state; current filler uses `spring-physics 250 30 1 0s`. |
| Page instance | Select Button Variant and supply content / route | Representative Navbar instance uses `Primary`, `Label: Get a Quote`, `Destination: /contact`; it does not own internal reel geometry. |

The two-arrow Track is essential. The first arrow leaves the 18px window as the second enters; a single icon would leave an empty frame and read as a translation rather than a reel.

## Button Arrow Reel — Implementation and repair order

1. Reuse the existing Button Component and its paired Hover state. Do not create a page-local arrow animation or a second Button Component.
2. Add a relative, clipped 18×18 Arrow Viewport after the Label in the Button's normal horizontal Stack.
3. Add an absolute horizontal Track with two identical arrows. The Track must not participate in Button width or gap calculation.
4. In the base state, position the Track so one arrow is visible; in Hover, shift the same Track to reveal the duplicate. Preserve Button padding, root size, Label position, Link Property and Icon dimensions.
5. Use the same color as the visible Button state for both arrow copies. When the Button also uses a filler, keep the Label and arrows above it with an explicit z-index.
6. Read back Default and Hover geometry, then test one Primary and one Secondary instance in Desktop Preview. Test a longer single-line Label before accepting the pattern.

## Button Arrow Reel — Responsive layout, accessibility and validation

- This is a pointer-only refinement. Touch users must still see a stable arrow and receive the same link destination without Hover.
- Keep the Button's native `button` semantics, accessible label and `Destination` Link Property on the outer Button surface. The Arrow Track must not become a separate link or intercept the primary action.
- Verify at Desktop and Tablet pointer widths that the Button's outer width and height do not change, and at Phone that the static Button remains legible and tappable.
- If a parent clips the Button itself, repair that parent’s sizing first. Do not solve it by making the Button or Arrow Viewport `overflow: visible`.

| Symptom | Cause | Repair |
|---|---|---|
| Arrow disappears or is cut in half | Viewport or Button root lost `overflow: clip`, or Track no longer has two copies | Restore the 18×18 clipped viewport and two-arrow Track. |
| Button jumps wider on Hover | Track is in normal flow or its width affects layout | Make the Track absolute; preserve the Viewport's fixed 18×18 size. |
| Arrow color conflicts with the filler | Arrow lacks explicit color / stacking order | Use state-appropriate arrow color and keep Label / Arrow above the filler. |
| Phone looks inert | Pointer-only effect was treated as essential feedback | Keep a visible static arrow and validate the tap route independently. |

## Button Arrow Reel — Evidence limit

2026-10-02 live structural readback verified the native Component tree, Properties, paired Hover states, clip ownership, two `18px` Arrow Right icons, `30px` Track gap, default `left: -48px`, Hover `left: 0px`, and the representative Primary Navbar instance route. No pointer Preview was captured in this documentation pass; motion feel and long-label behavior remain Preview verification requirements rather than claimed visual proof.
