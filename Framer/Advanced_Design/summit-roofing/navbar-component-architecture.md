# Submit Roofing Navbar — Component Hierarchy and Configurable Navigation

> **Status** — Project-derived reference. The structure is verified. The contracts for exact reproduction and runtime behavior remain incomplete.\
> **Provenance** — Submit Roofing Canvas (repository project name Summit Roofing), targeted readback in this chat through the official Framer Agent on 2026-10-06. The review covered eight Component Definitions, all Variants, Variables, Controls, internal instances and CMS fields, with checks of Navbar instances on `/services` across all three device classes.\
> **Evidence** — `Verified` below applies only to structure and configuration on that date. There were no screenshots, pointer/touch/keyboard Preview checks or content replacement stress tests. Explanations of design benefits are marked `Inference`. This pass documented knowledge only and left the Canvas untouched. Repeat targeted readback after subsequent manual edits.

[Navbar / Footer](../../Basic/patterns/navbar-footer.md) maintains the general design rules. The example and exact parameters here are project-specific and carry no automatic status as platform defaults. See the [project Navbar record](../../../Content_Library/Templates/Submit_Roofing/checklist/site/2026-10-06-navbar-cms-overlays-and-expandable-drawer-rows.md) for the earlier build contract and [PROJECT](../../../Content_Library/Templates/Submit_Roofing/PROJECT.md) for the current project entry point. The record preserves implementation evidence from that time. Later user edits take precedence.

## 1. Applicability and limits

Study this example for complex shared Navbars with Desktop dropdowns, a Tablet/Phone drawer, independent disclosures, static service navigation and CMS content navigation. Repeated rows need editable text, links, icons, padding and feedback styles.

Avoid direct copying for Navbars with only a few ordinary links, full-screen modal menus or projects with a different information architecture or visual system. Never introduce a CMS, paid dependencies or Custom Code, or restore a project-deleted Layout Template, just to reproduce this example. The yellow/green feedback, 90px height, 300px overlay and 390/810/1200px authored widths are project values.

## 2. Verified — Complete responsibility tree

```text
Page breakpoint → Navbar instance (placement / width / page Current controls)
└── Navigation/Navbar (vertical Stack, nav)
    ├── Nav Row (horizontal Stack, space-between)
    │   ├── Brand (horizontal Stack, Home link)
    │   │   ├── Brand Mark (hidden Frame, retained structure)
    │   │   ├── Logo (image-filled Frame, layout null)
    │   │   └── Brand text (RichText, Big Shoulders)
    │   ├── Controls/Menu Button instance
    │   ├── Links (horizontal Stack)
    │   │   ├── Services Menu Trigger (Stack, hover show/dismiss)
    │   │   │   ├── Controls/Text Link instance
    │   │   │   └── RelativeOverlay → Services Menu Overlay
    │   │   │       └── Controls/Text Row × 5 (archive + four service links)
    │   │   ├── Projects Menu Trigger (Stack, hover show/dismiss)
    │   │   │   ├── Controls/Text Link instance
    │   │   │   └── RelativeOverlay → Projects Menu Overlay
    │   │   │       ├── Text Row → All Projects
    │   │   │       └── Projects CMS Menu List (Stack + collectionList)
    │   │   │           └── repeated Text Row instance (Title + Slug)
    │   │   ├── Text Link → Contact
    │   │   ├── Text Link → About
    │   │   └── Insights Menu Trigger (Stack, hover show/dismiss)
    │   │       ├── Controls/Text Link instance
    │   │       └── RelativeOverlay → Insights Menu Overlay
    │   │           ├── Text Row → All Insights
    │   │           └── Insights Overlay CMS List (Stack + collectionList)
    │   │               └── repeated Text Row instance (Title + Slug)
    │   └── Contact CTA (linked Stack → Controls/Button instance)
    └── Drawer (vertical Stack)
        ├── Navigation/Services Menu instance
        ├── Navigation/Projects Menu instance
        ├── Text Row → Contact
        ├── Text Row → About
        ├── Navigation/Insights Menu instance
        └── Drawer CTA (Stack → Controls/Button instance)

Each Navigation/* Menu (vertical Stack, own Closed/Open state)
├── Controls/Text Row instance (disclosure header)
└── Disclosure Items (vertical Stack, indentation / child visibility)
    ├── Text Row (All Services / Projects / Insights)
    └── Services → four static Text Rows
        Projects / Insights → CMS list → repeated Text Row

Controls/Text Row (horizontal Stack, space-between)
├── RichText (Content, Utility/Nav)
├── indicator Frame (layout null, Icon Visible)
│   └── IconNode (Icon property)
└── Filler (absolute Frame, feedback layer)

Controls/Text Link (horizontal Stack, link boundary)
└── inner vertical Stack (5px padding) → RichText (Content)

Controls/Menu Button (Stack, emits Click)
└── Menu (padded horizontal Stack) → Menu icon + X icon (visibility swap)

Controls/Button (horizontal Stack, auto / auto)
├── Filler (absolute)
├── RichText (Label, z-index 2)
└── clipped 18×18 Frame → absolute Arrow Stack → two Arrow Right icons
```

**Inference** — Ordinary Stacks handle arrangement and sizing. Components handle repeated structures and state contracts. CMS lists repeat data. Absolute Frames provide local decoration only. The Desktop overlay needs no separate disclosure Component. The Navbar and each submenu own their states independently, avoiding the need to enumerate every combination of the three submenus as Navbar Variants. Runtime behavior with multiple disclosures open simultaneously remains unverified.

## 3. Verified — Definitions, Variants and reference locations

| Definition / ID | Selectable variants | Ownership |
|---|---|---|
| `Navigation/Navbar` / `HYvK1XVjO` | Desktop / Tablet Closed / Phone Closed / Phone Open / Tablet Open | Header, Desktop overlays, entire drawer and outer open/close |
| `Navigation/Services Menu` / `RVoPX7J0j` | Phone Closed / Tablet Open / Tablet Closed / Phone Open | Static Services disclosure |
| `Navigation/Projects Menu` / `BYcoerjnz` | Same as above | Projects disclosure + CMS list |
| `Navigation/Insights Menu` / `vWbcWiC3K` | Same as above | Insights disclosure + CMS list |
| `Controls/Text Row` / `MQNSOUv63` | Style 1 / Style 2 | Row geometry, editable controls, Click and shared feedback |
| `Controls/Text Link` / `K6YRhcFA4` | White / Dark / Current | Compact link, content and surface/state presentation |
| `Controls/Menu Button` / `jfgxCcl1s` | Menu Open / Menu Close / Menu Open small / Menu Close small | Icon swap, size and Click output |
| `Controls/Button` / `H0Qzl5qmu` | Blue / White | Label, filler, arrow viewport and Hover |

Navbar Desktop is primary and the other four states are replicas. Each of the three Menus uses Phone Closed as primary and the other three states as replicas. Inherited structures can have different properties in each state. Text Row has Style 1 hover/pressed and Style 2 hover gesture replicas. Text Link has White/Dark hover/pressed replicas. Menu Button has regular Open/Close hover replicas. Button has Primary Hover / Secondary Hover replicas. Gesture metadata distinguishes identically named states. Never delete same-name frames as duplicate selectable Variants.

## 4. Verified — Properties and actual bindings

| Scope | Property / type | Binding / use |
|---|---|---|
| Navbar | Services / Projects / Contact / About / Insights — ControlReferenceVariable | Sourced from Text Link's `variant`, selectable as White / Dark / Current and bound to the corresponding Text Link inside Links |
| Navbar | Desktop CTA / Tablet CTA / Phone CTA — boolean, default true | Desktop Button visibility and Drawer CTA wrapper visibility in Tablet/Phone Open |
| Text Row | Content — string, default All Services | RichText content |
| Text Row | Link — LinkVariable | Row root link. CMS detail rows use title/slug binding. |
| Text Row | Icon — IconVariable, default Chevron Down | Native icon, set `Y7SpbVH16cWqMhj75z1M` |
| Text Row | Icon Visible — boolean, default true | Indicator wrapper visibility |
| Text Row | Padding — padding, default `9px 12px 9px 12px` | Row root padding |
| Text Row | Click — EventHandlerVariable | Root onTap emits an event. The instance can configure `onClick`. |
| Text Link | Content — string, default Services. Link — LinkVariable | RichText content and root link |
| Menu Button | Click — EventHandlerVariable | Root onTap emits an event. Navbar instance `onClick` sets the Navbar variant. |
| Button | Label — string, default Request an Inspection | RichText. Navbar instances override it with Get a Quote. |

Text Row exposes Click, but in this example all three disclosures place SET_VARIANT on the Menu **root onTap**. The child Text Row's `onClick` binding is unused for this purpose. Distinguish available interfaces from actual use. The Navbar's five Current controls bind only to Desktop Links. The Drawer Menu/Text Row elements lack those bindings, so the same Current presentation on mobile remains unconfirmed.

Three variables appeared in Definition variables but were absent from the controls lookup and had no corresponding binding in the subtrees read. These were Navbar `Link` (`lKlHQQfcV`), Button `Destination` (`tKxGD_XbA`) and Services Menu `Fill` (`G2rK5nDQe`). Keep them pending verification. Avoid presenting them as working editing paths or automatically deleting them.

## 5. Verified — Geometry and state routes across three device classes

| Concern | Desktop | Tablet | Phone |
|---|---|---|---|
| Navbar definition | 1200px × 90px | 810px × auto | Closed 390px × 60px, Open auto height |
| Nav Row | Fill width/height, padding `20px 40px` | Fill width, auto height, `14px 28px` | Closed fill height / Open 60px, `14px 20px` |
| Logo | 48×23px | 44×21px | 40×19px |
| Links / Menu Button | Links visible, Button hidden | Links hidden, regular Button | Links hidden, small Button |
| Drawer | Hidden | Visible when Open, child Menus start Tablet Closed | Visible when Open, child Menus start Phone Closed |
| Disclosure roots | N/A | 810px, auto height, clip | 390px, auto height, clip |
| Drawer rhythm | Hidden structure gap 20px / padding `24px 20px 28px 20px` | Open gap 0, no padding attribute in the Open state read | Same as Tablet |

The Navbar root is a white vertical Stack. Open roots use `overflow: clip` and 20px bottom padding. The Closed root attributes read had no explicit overflow. The Drawer hides with `visible: false`. This provides structural evidence for a **visibility-toggle drawer**. A continuous height-reveal animation remains unverified. All Navbar variants use `spring-duration 0.4s 0.2 0s`.

The Navbar routes are Tablet Closed `LXeN9_vkZ` ↔ Tablet Open `Yttq5G7N6` and Phone Closed `PUpKBR9hN` ↔ Phone Open `z1aU6zBvY`. The Menu Button instance's `onClick` points to the corresponding target. In Open, Brand onTap also targets Closed while Brand remains linked to `/`. Preview has yet to confirm the order of these actions relative to navigation.

| Menu | Phone Closed ↔ Open | Tablet Closed ↔ Open |
|---|---|---|
| Services | `fSnsEZslA` ↔ `M7dJawWBD` | `N1dfl7Dfj` ↔ `H_CCpRkjr` |
| Projects | `Xyh9H0Ubh` ↔ `fM8Mi0kck` | `Vh269iShW` ↔ `xEVJjza8k` |
| Insights | `bTayiqV1z` ↔ `Ivjekwi8S` | `djPnFpB_a` ↔ `tS8Q_y5my` |

All Menu roots have paired onTap actions, a white surface, clipping, a vertical Stack, gap 0, auto height and `spring-duration 0.4s 0.2 0s`. Header padding is `9px 20px 9px 32px`, Items padding is `0px 20px 12px 50px` and child rows use `9px 12px`. The Tablet Closed header uses Style 2. All other header states read use Style 1. The Header Icon retains Chevron Down. No open-state icon or rotation override appeared in the readback, so arrow rotation on expansion remains unconfirmed.

The five hidden children in Services Closed retain the default All Services / icon visible. Both Open states override them with actual labels, links and hidden icons. With the Drawer hidden in Navbar Closed, the Contact/About defaults likewise give no evidence of Open state content. Check replicas during reuse or replacement. Never write primary values across all states after reading only the primary.

Verified `/services` page instances had Desktop width 1200px and Tablet/Phone width 100%. All used fixed positioning, left/right/top 0, height auto and z-index 10, with Services = Current and the others = White. Only this page's three device configurations were checked. Other site instances and fluid behavior on wide screens remain unproven.

## 6. Verified — Desktop overlays, static rows and CMS repetition

The three trigger roots use onMouseEnter SHOW_OVERLAY and onMouseLeave DISMISS_OVERLAY. Each overlay sits directly under its trigger wrapper with 300px width, auto height, vertical Stack, gap 0, padding 10px, clipping, Pure White surface, 1px Mist Grey border, shadow `0px 10px 20px 0px rgba(0,0,0,0.05)` and z-index 10.

Floating uses bottom/start, offset X 0 / Y 12px, collision detection true and collision padding 20px. Enter uses onMount, opacity 0, x/y 0, scale 1, stagger 0s and `spring-duration 0.4s 0.2 0s`. Whether the overlay stays open as the pointer crosses the 12px gap from its trigger remains unverified.

All Desktop rows use Text Row Style 1, fill width, auto height, hidden icons and padding `12px 14px`.

- Services includes All Services `/services`, Repair & Maintenance `/services/repair-maintenance`, Roof Replacement `/services/roof-replacement`, New Construction `/services/new-construction` and Storm Damage Repair `/services/storm-damage-repair`.
- Projects combines static All Projects `/projects` with the Projects CMS list. Title `fiWjBoWXS` → Content. Slug `QPQFHlHk0` → link `{href: /projects/:slug, collectionItem: Slug variable}`.
- Insights combines static All Insights `/insights` with the Insights CMS list. Title `lMCktHoht` → Content. Slug `ao1A7abZQ` → link `{href: /insights/:slug, collectionItem: Slug variable}`.

Repeated instance IDs were Desktop Projects `HeOYHGHeW` and Insights `QMbic_NvX`, and disclosure Projects `yOj6hezwA` and Insights `VOB9IwBYP`. Each list points to its repeatedDescendantId. Maintain only the template. Avoid creating a Variant or component per CMS record. The first/last rendered records, longest title wrapping, empty lists and large record counts remain unverified.

## 7. Verified — Internal feedback mechanisms and token provenance

The Text Row root is a horizontal space-between Stack with auto/auto sizing and clipping. Text uses `Utility/Nav` with Inter 600, 14px, uppercase, 0.04em letter spacing and 120% line height. The indicator wrapper is 16×17px and the icon is 16×16px with stroke width 2.

- Style 1 uses Pure White by default, Mist Grey on hover and Bright Yellow on press. Filler stays hidden and the layout dimensions stay unchanged.
- Style 2 defaults to a white background, with absolute Filler left -1px, top/bottom 0, width 1px and height 35px. Hover uses width 101% and `spring-physics 250 30 1 0s`, with Filler ordered before the text. The indicator has a Deep Navy background and a Pure White icon. Style 2 lacks a separate pressed gesture.
- Text Link White / Dark swap white/navy surfaces between normal and hover. Pressed and Current use Bright Yellow. The internal text has both `Utility/Nav` and the `Links/Navigation` preset. The latter defaults to Deep Navy with Slate Blue on hover. Preset precedence affects final text contrast, so structural properties alone cannot prove rendered contrast.
- Menu Button uses wrapper padding 10px for regular and 8px for small. Normal is Deep Navy and regular hover is Bright Yellow. The regular Menu icon read back at only `0.4583333333333333px` high and 22px wide, with X at 22×22px. The visible small icon is 18×19px. Keep the unusual regular measurement pending visual review. Avoid automatically repairing it or treating it as a standard.
- Button uses padding `16px 22px`, gap 14px and clipping. The absolute Filler has left -1px, top/bottom 0, height 50px and normal width 1px. Blue hover uses 101% and White hover 100%, both with the same physics spring. In the 18×18 clipped viewport, the Arrow Stack contains two 18×18 Arrow Right icons with gap 30px and left -48px → 0px. The Navbar Desktop Contact CTA wrapper links to `/contact`. No destination binding appeared for the Drawer CTA Button in the structure read, so its navigation remains unverified.

The live readback included Slate Blue `#365F7A`, Deep Navy `#172B3A`, Mist Grey `#E3E7E8`, Soft White `#F5F6F5`, Pure White `#FFFFFF`, Medium Dark Blue `#243747`, Bright Yellow `#E6F748` and Light Green `#C5F57D`. The last two appeared in feedback states the user edited manually. The approved blue-grey brand direction in PROJECT remains authoritative. This study grants no approval to introduce yellow/green brand surfaces site-wide.

## 8. Adaptation order, repairs and verification matrix

The following **Inference / adaptation procedure** describes proposed steps. This pass made no Canvas writes.

1. Reread the target project intent and live tree. Reuse the existing Navbar/Row/Menu. Avoid copying a new Navbar from this example to bypass an unknown state.
2. Identify the owners at four levels, covering Shell/page instance, Navbar, Menu and Row. Decide between a visibility toggle and a continuous height reveal.
3. Define Row Properties, gesture styles and event interfaces before replacing repeated rows. Preserve state-specific overrides, actual routes and CMS bindings.
4. Build the overall drawer and child disclosure routes separately. For new structures, build the primary first, then replicas. Set device/state differences without enumerating content combinations.
5. Keep one repeated Row template per CMS list and an independent Archive row. Bind every visible branch that needs feedback for the current route.
6. Check external instance height, available width, stacking order, hit targets and the drawer scroll/viewport contract. After a batch readback, test the runtime paths in the table below.

| Risk / failure | Repair owner / path | This example evidence |
|---|---|---|
| Fixed instance height clips the Drawer | Check page instance height → Navbar root height/clip. Repair according to the selected model. | `/services` instance uses auto. Rendering unverified. |
| Row flashes or reflows after movement/hover | Match the default Row surface to its parent. Change only the feedback layer and check Filler clipping/height. | White Style 1 parent/row read back. Runtime unverified. |
| Nested tap causes both collapse and navigation | Check Menu root and Row event/link boundaries. If Preview confirms a conflict, restrict the state action to the header. | Root tap configuration read back. Propagation unverified. |
| Desktop dropdown dismisses while crossing the gap | Inspect trigger/overlay pointer boundaries, offset and dismissal route. | 12px offset and dismiss on leave read back. Continuity unverified. |
| Current is configured only on hidden desktop links | Bind the Navbar control to the drawer header/row or use native current styling. | Drawer binding absent in this example. Completion cannot be assumed. |
| CMS titles are too long or lists are empty or very large | Check Row label sizing, list limits, panel scrolling and the empty-state contract. | Bindings read back. Content stress tests outstanding. |
| Replacing a Row loses visible state content | Check Properties/links state by state. Preserve replica overrides when working with primary defaults. | Services Open overrides read back. |
| Button looks clickable but has no destination | Check the actual link owner / Link Property for each visible CTA. | Desktop wrapper has a link. Drawer pending verification. |
| A variable exists without an effective binding | Compare variables, controls lookup and actual references. Obtain approval before type changes or deletion. | Three potentially unused variables retained. |

At minimum, test Desktop Services and the CMS overlay once each through hover enter → panel row → real route → dismiss, including the longest, first and last CMS labels. On Tablet, test Navbar Closed → Open → disclosure Open → Closed → Open → real child link. Repeat on Phone with an actual press. Also test keyboard/focus/close, touch hit targets, reduced motion, 320/1440px, viewport height and long-drawer scrolling, and multiple disclosures open simultaneously. Structural readback cannot substitute for this evidence.

## 9. Maintenance conclusion

Retain this example as a Reference. It has complete structural and precise configuration evidence, but rendering, event propagation, touch/keyboard, extreme widths and content replacement still lack test results. Unbound Current controls, potentially unused Properties, the Drawer CTA link and regular Menu icon dimensions also need review. Basic adopts the division of responsibilities and selection logic. This example has yet to pass all checks and requires adaptation before reuse.
