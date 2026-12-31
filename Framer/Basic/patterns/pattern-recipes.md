# Framer Pattern Recipes

This index lists default solutions for common needs. Choose the pattern before building. Avoid improvising the structure during implementation.

The specialist files own the detailed parameters. This index leaves the full details there.

## Decision table

| Need | Default approach | Avoid by default | Detailed rules |
|---|---|---|---|
| Stable shared shell across pages | Layout Template + Navbar/Footer Components. Use page-level Component Instances when the shell is unstable or the template was intentionally removed | Copying bare Navbar/Footer Frames onto each page | `Framer/Basic/patterns/navbar-footer.md` |
| Sticky Navbar that hides on scroll | Scroll Direction Variant Effect | Custom Code scroll listener | `Framer/Basic/patterns/navbar-footer.md` |
| Phone Navbar Menu | Integrated drawer → Closed/Open Variants. Anchored floating panel → Relative Overlay | Combining both mechanisms in a single state route | [Navbar models](navbar-footer.md#phone-drawer-variant-recommended-for-a-compact-navbar) |
| Simple Gallery enlargement | Lightbox Effect | One Overlay/Variant per image | `Framer/Basic/patterns/motion-design.md` |
| Complex page-level Modal | Fixed Overlay | Fixed Overlay inside a Component | `Framer/Basic/patterns/motion-design.md` |
| Accordion / Disclosure | Open/Closed Component Variants | Multiple overlapping Frames | Baseline / native Framer Variant |
| Same structure with different images | Image/Fill Property or direct Fill replacement | One Variant per image | `Framer/Basic/workflows/image-workflow.md` |
| Same row structure for different projects | Single Row Component + content/Fill Properties | A set of Desktop/Phone/Hover Variants for each project | Baseline / Component Properties |
| Repeated content that needs additions, removals and reordering | CMS | Many static copies | `Framer/Basic/standards/website-baseline.md` |
| Button border that adapts to content | Fit Content Button Stack + Padding + outer CTA Stack | Relative/percentage width or fixed-height Holder | `Framer/Basic/patterns/buttons.md` |
| Button states and background adaptation | Button Component Gesture Variants | Building buttons by hand on each page | `Framer/Basic/patterns/buttons.md`, `Framer/Basic/patterns/motion-design.md` |
| Hover on dense Rows | Gesture Variant + color/opacity | Scaling the entire row | `Framer/Basic/patterns/motion-design.md` |
| Image Hover | Outer Frame + Inner Image scale | Scaling the entire card | `Framer/Basic/workflows/image-workflow.md` |
| Contact / Visit information | Clickable text + working links using the appropriate protocols | Display-only text | Baseline |
| Adapting a Desktop Grid to Phone | Phone Stack / simplified structure | Forcing a single-column Grid | Baseline |

## 1. Shared Shell Strategy

```text
Layout Template
├── Navbar Component Instance
├── Content Placeholder
└── Footer Component Instance
```

Use this for sites where most pages share a stable Navbar, Content Placeholder and Footer.

Use page-level Navbar/Footer Component Instances if page structures must vary independently, the project intentionally removed the template or the shared shell remains unsettled. Do not restore a template just to follow the pattern. Both strategies reuse a single component definition. Avoid duplicating Frames.

Check the following before completion.

- The Navbar/Footer share a single set of definitions.
- Desktop/Tablet/Phone use clearly distinguishable Variants.
- With a Template, each page maintains only its own Content. With page-level instances, each page controls instance placement and the current route Variant.
- The sticky Navbar and Footer height preserve content flow.

## 2. Phone Navbar Menu

```text
Phone Navbar Variant
└── Menu Trigger
    └── Relative Overlay
        ├── Close
        ├── Core Navigation
        └── Primary CTA
```

Use this for a floating panel anchored to the Navbar Trigger. For integrated height expansion, see the [Drawer model](navbar-footer.md#phone-drawer-variant-recommended-for-a-compact-navbar).

The defaults are bottom/end, collision detection, 340px at 390px, and an approximately 360ms opacity transition with slight y/scale changes.

Never create a page-level Fixed Overlay or unnecessary cross-scope mappings for an ordinary anchored menu. A Frame Trigger needs no extra Event Variable. Connect a nested Component Trigger to its parent through its exposed Event interface. For Row/Menu responsibilities in complex Navbars, see [Component ownership](navbar-footer.md#complex-navbars-require-clear-component-and-state-ownership-first).

## 3. Gallery Lightbox

```text
Gallery Grid
├── Image + Lightbox Effect
├── Image + Lightbox Effect
└── Image + Lightbox Effect
```

Use this when visitors only need to click an image to enlarge it.

Move to a reusable Fixed Overlay only when the design needs a Caption, CTA, mixed media or custom previous/next navigation.

## 4. Reusable Button

```text
Page CTA Stack (Fill / Fit)
└── Button Instance (Fit / Fit)
    └── Button Stack (Fit / Fit + Padding + visible boundary)
        └── Content (Fit / Fit + Property)
```

Padding and Fit Content on the Button Stack make the border follow text changes. Avoid Relative or percentage widths. The outer CTA Stack on the page controls alignment and available width. It must use Fit height to prevent clipping the Border or Hover Fill.

Express state differences through Variants. Content and Link belong in Properties. For Hover, change color, border or text, or add slight elevation. Avoid scaling the entire button. See `Framer/Basic/patterns/buttons.md` for the full rules.

## 5. Image Hover

```text
Image Frame
└── Image Content
```

Keep the outer frame's size, border, corner radius and clipping fixed. Scale the inner image slightly. If the Gallery already uses Lightbox, `cursor: zoom-in` can serve as the primary cue that the image is clickable.

## 6. Repeated Content

Choose in this order.

```text
Does the content repeat?
├── No → Regular Section
└── Yes
    ├── Only the visual structure needs reuse → Component + Properties
    ├── Frequent additions, removals and reordering → CMS
    └── Genuine state/structure differences → Variants
```

Content differences alone do not justify a Variant.

Maintain project lists using this default model.

```text
One structural Component
├── Desktop
├── Phone
└── Gesture Variants

Multiple Page Instances
└── Set Number / Title / Meta / Fill / Link / Cursor for each
```

To add content, duplicate an Instance and edit its Properties. Create a Variant only for a genuine change in layout, state or interaction structure.

## 7. Contact and Visit

- Phone → `tel:`
- Email → `mailto:`
- Address → Map URL
- Social → Real external URL
- Main action → Clear CTA

Provide a way to act in both the main content and the Footer. Do not leave the Contact page with only non-clickable text.

## 8. Pattern exceptions

Depart from the default approach only under these conditions.

- The user explicitly requests a different interaction.
- The native pattern cannot accommodate required content.
- Preview demonstrates that the default pattern fails in the current structure.
- Accessibility or platform constraints require an adjustment.

When departing from the default, record the choice, reason, affected scope and verification results. Keep one-off workarounds out of global defaults.
