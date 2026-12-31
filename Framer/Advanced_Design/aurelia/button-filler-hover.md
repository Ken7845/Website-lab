# Advanced Framer Component — Button Hover with a Filler Overlay

> Status: **Canonical filler pattern; Legacy component provenance**.
> Provenance: AURELIA ButtonPrimary, 2026-08-12. This example predates the current Button White / Dark Small system.
> Verification boundary: [Current Button contract](../../Basic/patterns/buttons.md); verify current project before reuse. Repository classification added 2026-10-03; no fresh Canvas verification.

## When to use it

Use this pattern for a primary CTA that needs clear, restrained Desktop pointer feedback. The default state shows a fine accent line. On Hover, the same internal `filler` covers the whole button. The effect uses no scaling, shadow or external overlay, so the button keeps its bounds and adjacent elements stay in place.

Avoid this pattern for dense navigation links, table rows or essential information on Phone. The purpose of a button on Phone must be clear without Hover.

## Verified AURELIA implementation (2026-08-12)

Component `ButtonPrimary`

### States

| State | Purpose | Appearance |
|---|---|---|
| `Default` | Initial component state and starting point for pointer entry | White button with a 1px red filler line at the bottom. |
| `Hover` | Desktop pointer hover | Red filler covers the entire button, with the text above it. |
| `Pressed` | Native pressed gesture | Keep this gesture state independent. Never substitute it for Hover. |

The old gray Hover was removed. Avoid recreating a second Hover Variant. Each component should have one clear pointer hover path.

## Recommended hierarchy

```text
ButtonPrimary (Component)
├── Properties
│   ├── Label (string)
│   └── Link (link)
├── Default
│   ├── Label
│   └── filler (absolute)
├── Hover
│   ├── Label (z-index 2)
│   └── filler (absolute, full cover)
└── Pressed
    ├── Label
    └── filler
```

### Outer Button

- Set `htmlTag="button"` and `cursor="pointer"`.
- Use a Stack with `overflow="clip"` to keep the expanding filler inside the button. Never switch it to `visible`.
- Keep fixed Padding and Gap values and Width/Height ownership consistent between Default and Hover. Hover must preserve the outer dimensions.
- `Default onMouseEnter` → `SET_VARIANT Hover`.
- `Hover onMouseLeave` → `SET_VARIANT Default`.
- In the recorded AURELIA implementation, Default retains `spring-duration 0.4s 0.2 0s`. The red Hover uses `spring-physics 250 30 1 0s`, the key motion parameters for the filler as it enters and covers the button.

### Default filler

The Button uses an absolutely positioned internal Frame for `filler`. Keep it separate from the outer Border.

- Set Fill to `rgb(252, 81, 81)`.
- Set `width="100%"` and `height="1px"`.
- Pin it to the bottom edge of the button using `right="-0.75px"` and `bottom="-1px"`. Keep it out of the Stack layout.
- Leave it visible to form the fine red line.

### Hover filler

Hover inherits the same structure. Change only the internal visual layers.

- Keep `position="absolute"`.
- Cover the button with `left="0px"`, `top="0px"`, `bottom="0px"`, `width="100%"` and `height="45px"` (the current button height in this component).
- Match the Fill of the thin Default line with `rgb(252, 81, 81)`.
- Set `zIndex="2"` on Label so the text always sits above the red filler.
- The outer Hover layer must keep the same white Fill as Default. Only the internal absolute filler should supply the red. If the outer layer also turns red, the whole background transitions first and the bottom-up fill effect disappears.

## Implementation order

1. Build a semantically correct Default Button with Label/Link Properties.
2. Create an absolute `filler` inside Default and verify that the 1px bottom line is fully visible.
3. Create a regular `Hover` Variant from Default, copying the structure.
4. In Hover, change only the filler bounds and Label stacking order. Preserve padding, outer width and height, gap and button position.
5. Set the enter/leave `SET_VARIANT` actions. Use `spring-physics 250 30 1 0s` for Hover. If the project calls for consistent exit motion back to Default, review real instances before changing it. Buttons may need different transitions.
6. Remove the superseded Hover Variant and check that the Variants occupy separate positions on the component canvas.
7. Check at least one real Page Instance in Default, Hover and Pressed, including a long label and a narrow container.

## Acceptance checks

- The button's outer dimensions, neighboring elements and text baseline remain steady throughout Hover.
- The red line in Default is fully visible. If a parent Stack clips it, check dimensions and Padding against `Framer/Basic` first. Set `overflow="visible"` only on a parent that genuinely needs to allow natural overflow.
- On Hover, the filler reaches every edge. Label stays readable above it.
- Each Button Component has one active Hover path. No gray or duplicate Hover Variant remains.
- The component canvas shows no Ground node overlap, text contrast or zero-size visible layer warnings.
- Phone works without Hover. The button remains recognizable and usable by touch.

## REX horizontal filler reference

Reference — user-specified geometry from REX-2, 2026-10-13; this is a separate horizontal-fill variant, not a replacement for the dated AURELIA example or a universal default. The original note was saved outside Website_Lab; this entry repairs that destination error. [Project observation](../../../History/workflow-observations/rexconstruction.md#2026-10-13-later-discovered-closeout-issue).

- Keep the filler inside the Button's clipped visual frame and outside normal Stack flow. Initial left position: `L: -1px`; Hover width: `Relative 101%` of the Button's local width. These values hide the starting edge and cover the far edge; they do not justify a max-width on a page or component placement parent.
- Preserve the actual hidden-state width and transition from targeted readback; do not guess them from the two supplied values. Use the project’s active radius contract: later REX direction requires square buttons and matching square fillers.
- Verify Default, Hover and Pressed at the actual Button sizes and page instances, including label visibility, clipped edges and no layout shift. Phone does not require hover. Static states and recorded parameters do not prove runtime animation.
- REX White appearance belongs to a variant of the existing Button definition. Do not create a second definition to imitate the reference. Consolidation and runtime completion still need evidence.

## Common failure modes

| Symptom | Cause | Fix |
|---|---|---|
| The red line is clipped | The filler sits beyond the clip boundary or the parent has incorrect dimensions | Check dimensions and padding first. Adjust parent overflow according to the Basic rules only if natural overflow is necessary. |
| Red covers the text on Hover | Label lacks an explicit higher stacking order | Set `zIndex="2"` on the Hover Label. |
| Hover resizes the button or layout | The filler participates in normal flow, or outer padding/height changed | Use absolute positioning for the filler. Change only its bounds. |
| Framer reports insufficient contrast | The checker misses the nested filler and reads white text against the white outer Hover layer | Keep the outer layer white even if the static warning persists. In Preview, check the actual text contrast once the filler covers the button. |
| Two Hover states exist | An old gesture or regular Hover Variant remains | Remove the superseded Variant and retain a single enter/leave path. |
| Components overlap on the canvas | The Variant canvas positions overlap | Space out the Variants on the canvas. This leaves page instances unchanged. |
