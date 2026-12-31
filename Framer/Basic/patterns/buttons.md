# Framer Button Pattern

This file documents the default structure of a native Framer Button. The border should follow the text as it changes, while the page container controls alignment and available width.

## First principles

A Button should respond to its content without relying on Relative sizing, percentage widths or manually calculated bounds.

Use this sizing relationship.

```text
Start with the actual dimensions of the text
→ Wrap the text in Padding on the Stack that owns the border
→ Set the Stack to Fit Content
→ The border follows the text as it changes
```

Text nodes cannot own Padding. Set Padding on the parent Stack that actually owns the Fill, Border, Radius or clickable bounds.

## Component structure

```text
CTA Button Component
├── Desktop
│   └── Button Stack (Fit / Fit + Border + Padding)
│       └── Content (Fit / Fit + String Property)
├── Tablet
│   └── Button Stack (Fit / Fit + Border + Padding)
│       └── Content (Fit / Fit + String Property)
└── Phone
    └── Button Stack (Fit / Fit + Border + Padding)
        └── Content (Fit / Fit + String Property)
```

Use these defaults.

- Use a Stack at the root of each Component Variant with `width: Fit Content` and `height: Fit Content`.
- Set the Button Stack that owns the visible border to `width: Fit Content` and `height: Fit Content`.
- Set the Content text to `width: Fit Content` and `height: Fit Content`.
- Use horizontal and vertical Padding on the Button Stack to set the distance between the text and the border.
- Give Content a String Property. Change only Content across page instances. Do not duplicate Variants for different content.
- Use a Link Property and bind it to the clickable Button Stack. Keep the text node free of the Link.
- Reserve Desktop, Tablet and Phone Variants for actual differences in font size, Padding or structure. Do not duplicate Variants for different copy.

## Placement on the page

The component controls its own border and content size. The outer Stack on the page controls placement, alignment and available width.

```text
Section / Card Content
└── CTA Stack (Fill width + Fit height)
    └── CTA Button Instance (Fit / Fit)
```

By default, the CTA Stack handles the following tasks.

- Use `width: Fill` to take the available width of the Section, Row or Card.
- Use `height: Fit Content` to keep the entire button border in normal document flow.
- Use a horizontal Stack.
- On Desktop / Tablet, typically use Distribution to align the button to the left or right.
- On Phone, center it if the composition calls for it, keeping the height set to Fit.
- Keep the Button Instance at `width: Fit Content` and `height: Fit Content`.

Avoid an undersized fixed height on the outer Stack. If the fixed height is less than the actual button height, the parent will clip the Border, Hover Fill or text line box even when the component itself is set up correctly.

## Link bounds

Prefer creating a Link Property inside the Button Component and binding the link to the Button Stack that owns the visible bounds.

If the existing Component has no Link Property yet, use this structure.

```text
CTA Stack (Fill / Fit, only placement)
└── Link Stack (Fit / Fit, owns Link)
    └── CTA Button Instance (Fit / Fit)
```

Do not bind the Link to the outer CTA Stack with Fill width. That would also make the empty space outside the button clickable.

## Hover and Variants

- Use a shared Gesture Variant for Hover.
- Hover can change the Fill, Border, text color or opacity.
- Keep Padding and layout dimensions identical before and during Hover.
- Avoid scale by default to prevent the button from displacing adjacent content or getting clipped by its parent.
- Keep a separate structural Variant for each breakpoint only when its font size or Padding actually differs.
- Do not create a new Hover Variant for each button label.

## Small Variant (available on Phone)

Provide a Small Variant when the component usage contract includes compact Phone layouts, cards or secondary CTAs. If there is no compact use case, avoid adding an unused state for completeness. Keep Small in the same component. It must reuse the same Content, Link and Click Properties and follow the same state logic as the regular button.

- By default, create the corresponding Small Hover state at the same time. Pointer entry and exit must follow the same logic as the regular size. The button must still work on Phone without hover.
- Manage the font size and Padding of Small separately from the regular size. Keep Fit / Fit and wrap the text in Padding on the Button Stack that owns the visible bounds.
- In AURELIA, `White Small` uses `12px 18px` Padding and a `10px` Label. Preserve these exact values as project evidence. Each new project must choose its own values based on typography, legibility and its hit-area contract. Never use these values as cross-project defaults.
- When Small serves as a standalone primary action, separately check that the actual target is large enough. Small suits compact contexts. Avoid clipping it with a fixed-height outer container.

## Common mistakes

### 1. Using Relative or percentage width on the text

The border no longer follows the content reliably. Changing the copy can introduce excess space, wrapping or clipping.

Set both the text and the visible Button Stack to Fit Content. Use Padding on the parent Stack to define the bounds.

### 2. Using Fit on the Button Instance inside a fixed-height Stack

The component has the correct dimensions, but the Border or Hover Fill still gets clipped on the page.

Set the outer CTA Stack to Fit height. Use appropriate Padding or min-height for touch targets. Avoid squeezing the component into a smaller fixed height.

### 3. Handling page alignment inside the Button Component

The same button cannot adapt naturally to left alignment, right alignment and centering on Phone.

Limit the Component to the button itself. Give the outer CTA Stack on the page responsibility for Fill width and alignment.

### 4. Duplicating the Button Component or Variant for different labels

Hover, Padding and breakpoint changes must be synchronized in multiple places.

Keep a single Content Property. Reserve Variants for breakpoints, states or genuine structural differences.

### 5. Placing the Link on the text node or the entire Fill Stack

The target is too small, or a large empty area outside the button becomes clickable.

Bind the Link to the Stack that defines the visible button bounds. If a wrapper is necessary, the Link Stack must also use Fit / Fit.

## Completion checklist

- [ ] The Border follows the text naturally as Content gets longer or shorter.
- [ ] Padding on the Button Stack alone controls the space between text and border.
- [ ] The Component Variant, Button Stack, Content and Instance have no unnecessary fixed widths.
- [ ] The outer CTA Stack on the page uses Fill width + Fit height.
- [ ] Desktop, Tablet and Phone select the correct Variants.
- [ ] There is no clipping, zero sizing or horizontal overflow at 320 / 390 / 810 / 1200 / 1440+.
- [ ] Dimensions stay constant on Hover and text contrast remains adequate.
- [ ] For a compact use case, provide a Small Variant and check Small Hover against the regular state logic.
- [ ] The Link target matches the visible button bounds.
- [ ] After changing a shared component, verify structural values on every affected instance and override. Use [scoped runtime checks](../../checklist.md) and state which interactions were exercised.

## Pattern verified in Ken Studio

The `CTA Button` on Ken Studio Home uses this structure.

- The Border Stack inside the Component wraps Content in Padding.
- Desktop / Tablet use 15 px Padding. Phone uses 12 px Padding.
- Content, Button Stack, Component Variant and the page Instance all use Fit Content.
- The outer `CTA` Stack on Home uses Fill width + Fit height and controls right alignment or centering by breakpoint.
- The Polaroid Card on Observation uses the same component. The outer `CTA` Stack handles Fill / Fit, and the inner Fit Link Stack preserves the individual Link for each card.

Use this as the default reference for future Framer Buttons. Keep content-driven sizing unless a project explicitly requires equal-width buttons, a full-width CTA or fixed touch-target dimensions.
