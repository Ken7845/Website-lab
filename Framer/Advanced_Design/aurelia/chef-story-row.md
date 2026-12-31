# Advanced Framer Component — ChefStoryRow

> Status: **Canonical; project-specific**.
> Provenance: AURELIA /chefs, recorded live verification 2026-08-16, four authored widths and eight paired states.
> Verification boundary: Dated implementation evidence; current live state must be read back through the platform gate. Repository classification added 2026-10-03; no fresh Canvas verification.

> **Current Canvas contract — verified 2026-08-16.** The `/chefs` page owns the available inline width: `Chef Profiles` and all three Page Instances are Fill (`1fr`) at Desktop, Tablet, Phone, and Wide Phone, with no `maxWidth` on the list. The portrait remains governed by its breakpoint-specific frame; the adjacent Story / identity region takes the responsive remainder. Treat this as the current source of truth over older revision notes.

## When to use it

`ChefStoryRow` suits editorial profile sequences such as AURELIA `/chefs`, where readers first encounter a portrait and can then choose to read that person's full story. It keeps the first screen sparse while grouping each person's name, role and first-person story in one expandable reading unit.

Use it for small groups of three or a few more people, each with one portrait and an editable long story, when Desktop / Tablet / Phone all need explicit controls to expand and return.

Avoid it for large staff directories, filterable team grids, résumé systems with separate detail pages, FAQs with multiple answers open at once or long-form editorial features where every story must remain visible. Expansion is a reading mode for a single entry. Keep it separate from hover previews and Overlays.

## Interaction goals and limits

- The collapsed state shows the portrait, name, role and `View the story`. The expanded state shows the long story in the same component. `Back` returns to the collapsed state for that breakpoint.
- Use native Framer `SET_VARIANT` for all switches. Avoid Custom Code, scroll hijacking and scaling positions.
- The component owns horizontal Padding at each breakpoint. The page Section controls only vertical rhythm and list spacing.
- Set only the person's content and portrait on the page Instance. Never create a Component or content Variant for each chef.
- On Phone, stack the portrait, identity and story vertically to avoid squeezing the Desktop columns. Wide Phone keeps a readable horizontal arrangement.

## Responsibilities of Properties, Variants and Instances

### Component Properties

| Property | Type | Responsibility |
|---|---|---|
| `Portrait` | Responsive image | Portrait for each Instance. There is currently no separate Alt Property. Check accessibility separately whenever an image changes. |
| `Chef Name` | String | The person's name. |
| `Chef Role` | String | The person's role. It can be empty, but retest the spacing with an empty value in an actual Preview. |
| `Content` | Rich text | Full first-person story, potentially spanning multiple paragraphs. Never distinguish people through content Variants. |

The collapsed and return labels, `View the story` and `Back`, currently belong to embedded Button Instances. They are absent from the Component Properties. If buyers need to edit CTA copy, expose both values as explicit Properties first, then check synchronization across all eight Variants.

### Structural Variants

| Variant | Root dimensions and Padding | Use |
|---|---|---|
| `Desktop Collapsed` | 1164px × auto, `0 32 0 64` | Initial profile row on 1200px Desktop. |
| `Desktop Expanded` | 1164px × 580px, `40 32 50 64` | Full story on Desktop. |
| `Tablet Collapsed` | 810px × 570px, `0 28 0 28` | Initial state on 810px Tablet. |
| `Tablet Expanded` | 810px × 570px, `36 28 50 28`, root gap 28px | Story on Tablet. |
| `Phone Collapsed` | 390px × auto, `0 20 50 20` | Initial vertical layout at 390px. |
| `Phone Expanded` | 390px × auto, `20 20 30 20` | Full story at 390px. |
| `Wide Phone Collapsed` | 599px × 400px, `0 28 0 28` | Compact horizontal layout at the authored Wide Phone width of 599px. |
| `Wide Phone Expanded` | auto × auto, `36 28 36 28`, root gap 28px | Horizontal story layout at the authored Wide Phone width of 599px. |

All eight live Variants use the transition `spring-physics 250 30 1 0s` (stiffness 250). They encode structure, breakpoint and reading state. The person's content belongs in Properties.

### Page Instance

The three sets of Instances on `/chefs` are `Chef One Story`, `Chef Two Story` and `Chef Three Story`. Each page breakpoint selects the corresponding Variant below.

- Desktop → `Desktop Collapsed`
- Tablet → `Tablet Collapsed`
- Phone → `Phone Collapsed`
- Wide Phone → `Wide Phone Collapsed`

The page's `Chef Profiles` list controls the available width. On Desktop, Tablet, Phone and Wide Phone it uses `1fr` / Fill, auto height and no `maxWidth`. All three Page Instances also use `1fr` / Fill and auto height. Avoid adding extra horizontal Padding or `maxWidth` to the outer Section to compensate for the component's bounds. Keep Instances off 100% Relative and fixed widths.

`599px` is the authored Wide Phone width on the current canvas. It alone cannot establish a browser range. Before adjusting breakpoint ranges, read the actual minimum / maximum values in the page's Breakpoint settings, then verify Wide Phone alongside the adjacent Phone / Tablet states.

## Component tree and width ownership

```text
ChefStoryRow (Component)
├── Properties: Portrait / Chef Name / Chef Role / Content
├── Desktop Collapsed / Tablet Collapsed / Phone Collapsed / Wide Phone Collapsed
│   └── Chef Identity Row
│       ├── Portrait Column
│       │   └── Chef Portrait (image Fill supplied by the Portrait Property)
│       └── Chef Identity
│           ├── Chef Role
│           └── Story Content
│               ├── Identity Copy (Chef Name and Content ordered by breakpoint)
│               └── Story Toggle Button → matching Expanded Variant
└── Desktop Expanded / Tablet Expanded / Phone Expanded / Wide Phone Expanded
    └── Same semantic tree, with matching Back Button → matching Collapsed Variant
```

The root Variant defines the visible white surface, clipping and side spacing, so Padding must stay on the root. `Chef Identity Row` uses a horizontal Stack on Desktop / Tablet / Wide Phone and switches to vertical on Phone. `Chef Portrait` controls its own clipping and image Fill. Never derive the portrait's aspect ratio from the Width of an Instance outside the component canvas.

## Exact dimension contract

| State | Portrait | Identity / story area | Key relationships |
|---|---|---|---|
| Desktop Collapsed | 386.5 × 580px | `1fr`, Identity height 580px, bottom Padding 50px | Row gap 50px. |
| Desktop Expanded | 326.5px × `1fr` | 604px × `1fr` | Root height 580px, Row gap 50px. |
| Tablet Collapsed | 380px × `1fr` | `1fr` × `1fr` | Root height 570px, Row gap 48px, Identity gap 20px. |
| Tablet Expanded | Fixed `289.33 × 434px` (about 2:3, matching Portrait Column and Chef Portrait) | `1fr` × `1fr` | Row gap 30px. As the frame widens, the portrait stays fixed and Story / identity takes the remaining space. |
| Phone Collapsed | `1fr` × 440px | `1fr` × auto | Portrait first, then identity. Identity gap 20px. |
| Phone Expanded | `fit-image` × `1fr` (Portrait Column height 220px) | `1fr` × `1fr` | Identity gap 100px, Story wrapper gap 54px. |
| Wide Phone Collapsed | 279px × `1fr` | `1fr` × `1fr` | Root height 400px, Row gap 25px. |
| Wide Phone Expanded | 166 × 245px | `1fr` × `1fr` | Outer Row 543 × 620px, Row gap 30px, Identity gap 70px. |

When replacing portraits, preserve these container contracts first, then check the focal point and readability. Never override the Portrait Column / Chef Portrait dimensions above with `Fill`, percentages or external Section Padding. The `1fr` chain from Page list → Instance → Story / identity must absorb responsive width changes while the portrait keeps its prescribed dimensions.

## State routing

| Breakpoint | Expand | Return |
|---|---|---|
| Desktop | `Desktop Collapsed` → `Desktop Expanded` | `Desktop Expanded` → `Desktop Collapsed` |
| Tablet | `Tablet Collapsed` → `Tablet Expanded` | `Tablet Expanded` → `Tablet Collapsed` |
| Phone | `Phone Collapsed` → `Phone Expanded` | `Phone Expanded` → `Phone Collapsed` |
| Wide Phone | `Wide Phone Collapsed` → `Wide Phone Expanded` | `Wide Phone Expanded` → `Wide Phone Collapsed` |

In the collapsed state, the Button uses `Dark` on Desktop and `Dark Small` elsewhere. In the expanded state, it uses `White` on Desktop and `White Small` elsewhere. Each Button uses Fit / Fit and controls its own Label, Link and Click Properties. Keep the hit area on the Button and off the outer Story Stack.

## Implementation and recovery order

1. Build a primary `Desktop Collapsed`. Confirm that Portrait / Name / Role / Content are Properties and that there are no per-person Variants.
2. Use `CREATE_VARIANT` to create Expanded for the same breakpoint. Change only the reading state, portrait proportions, copy order / visibility and Button routing from the collapsed state.
3. Build paired collapsed / expanded Variants for Tablet, Phone and Wide Phone. Each pair must return to its own collapsed state without crossing breakpoints.
4. Set root Padding on the Component root. Leave only the vertical gap and Section bottom spacing on the page's `Chef Profiles`.
5. Place three `1fr` Instances on `/chefs`. Edit the portrait, name, role and Content only on each Instance.
6. Read back the structure first. In external Preview, test the first, middle and last items, width changes and long content. Record any exceptions last.

## Acceptance matrix

| Check | Required evidence |
|---|---|
| Routing | All four breakpoints complete `Collapsed → Expanded → Collapsed` without jumping to another breakpoint. |
| Width | `Chef Profiles` uses `1fr` with no `maxWidth` on Desktop / Tablet / Phone / Wide Phone. All three Page Instances also use `1fr`. The component owns root Padding. |
| Replacements | Test a new Portrait, long Name / Role, double-length Content and an empty Role on the first, middle and last Instances. Check for horizontal overflow, clipping and blank gaps. |
| Images | With both portrait and landscape replacements, the person remains clearly in focus. Tablet Expanded stays fixed at `289.33 × 434px` (about 2:3) and Phone Collapsed stays 440px high. |
| Motion | `spring-physics 250 30 1 0s` preserves the page's reading order. With Reduced Motion, the final state and Back action remain clear. |
| Accessibility | The keyboard can reach the Button, Focus is visible, expanded content immediately follows its Trigger and each Portrait has accurate Alt text. |
| Preview | Test at least 320 / 390 / 599 / 810 / 1200 / 1440+ and inspect the first, middle and last items. |

## Common failures and repairs

| Symptom | Cause | Repair |
|---|---|---|
| Widening Preview leaves blank space on the right or exposes a black background | The root / Section max-width is too small or an outer layer controls the component's horizontal Padding | Keep the Page / Section full bleed. Limit width only on inner layers that need it. Keep root Padding in the component. |
| Widening the frame stretches the portrait or leaves Story behind | A `maxWidth` or fixed width remains in the `Chef Profiles` / Instance chain, or both Portrait and Story use `1fr` in Tablet Expanded | Check `Chef Profiles → Page Instance → Chef Identity Row` in order. Restore `1fr` on the list and Instance and remove the list's `maxWidth`. In Tablet Expanded, keep Portrait Column and Chef Portrait at `289.33 × 434px` / about 2:3 and Chef Identity at `1fr`. |
| The Phone portrait distorts or the story fails to resize | The Portrait Container's 350 / 440 or `fit-image` contract changed, or the Story parent lacks Fill | Restore the corresponding Variant's Portrait and `1fr` Story chain. Keep Padding off Text. |
| Expanding jumps to Desktop or Back fails | The inherited `SET_VARIANT` target belongs to another breakpoint | Read back the Button Click Property and target the paired Variant at the same breakpoint according to the table above. |
| Each new chef needs a new Variant | Content is modeled as state | Duplicate a Page Instance and set its four Properties. Keep the existing Component Variants. |
| Long stories clip | A fixed root / Row height fails to fit the story | Check whether this state should use auto first. If the height was deliberately fixed, test real long copy in Preview before changing it. |
| The canvas looks correct but the copy is unclear in Preview | CTA labels are unavailable as Component Properties | Expose explicit open / close String Properties, then retest all eight states. |

## Constraints to preserve

- Keep uniform outer page Padding from defining the component's horizontal bounds. The component root already owns Padding at each breakpoint.
- Keep the Phone Collapsed portrait 440px high within the available 350px width. Avoid stretching Portrait to arbitrary proportions for responsiveness.
- Never delete or move a Variant root to fix its canvas position. Component Variant coordinates have no effect on page instance layout.
- Never make Hover, Cursor or an absolutely positioned Overlay the only way to read the story.

## Exact example — ChefStoryRow on AURELIA `/chefs`

This example reproduces the live Component as recorded.

```text
Component: ChefStoryRow
Page: /chefs
Page list: Chef Profiles (vertical Stack; Desktop gap 160px / Tablet 112px / Phone 88px)

Instance Properties:
Portrait: responsive image
Chef Name: string
Chef Role: string
Content: rich text

Desktop Collapsed:
1164px × auto; white root; overflow clip; padding 0 / 32 / 0 / 64
Chef Identity Row: horizontal, gap 50px
Portrait: 386.5 × 580px
Open button: Button Dark, label “View the story” → Desktop Expanded

Desktop Expanded:
1164px × 580px; padding 40 / 32 / 50 / 64
Portrait: 326.5px × 1fr; identity: 604px × 1fr
Back button: Button White, label “Back” → Desktop Collapsed

Tablet pair:
810px × 570px; collapsed padding 0 / 28 / 0 / 28; expanded padding 36 / 28 / 50 / 28
Expanded portrait: fixed 289.33 × 434px (about 2:3); Story / identity: Fill (`1fr`)
Open: Dark Small → Tablet Expanded; Back: White Small → Tablet Collapsed

Phone pair:
390px wide; collapsed padding 0 / 20 / 50 / 20 with 1fr × 440px portrait
expanded padding 20 / 20 / 30 / 20 with 220px portrait row
Open: Dark Small → Phone Expanded; Back: White Small → Phone Collapsed

Wide Phone pair:
599px; collapsed 400px high with 279px portrait; expanded has 166 × 245px portrait
Open: Dark Small → Wide Phone Expanded; Back: White Small → Wide Phone Collapsed

Every route and root transition: spring-physics 250 30 1 0s.
```

After reproducing it, check the first, middle and last Instances and at least one change in available width in a real Preview. Until those checks pass, the canvas structure alone cannot qualify the advanced component for delivery.
