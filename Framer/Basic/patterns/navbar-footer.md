# Building Navbars and Footers in Framer

Use this guide for multipage Framer websites and Marketplace Templates. It covers the navigation, responsive behavior and maintainable structure that a Navbar and Footer need on a working site.

## 1. Basic hierarchy and shell strategy

Multipage sites can use either of two equivalent shared shell strategies. Base the choice on the stability of the shared page structure. Page count alone is insufficient.

```text
Layout Template (stable site-wide shell)
├── Navbar Component
│   └── Desktop / Tablet / Phone / Interaction Variants
├── Page Content Placeholder
└── Footer Component
    └── Desktop / Tablet / Phone Variants
```

- **Prefer a Layout Template** when most pages share a stable Navbar, Content Placeholder and Footer and centralizing shell changes reduces maintenance.
- **Use page-level instances** when page hierarchy, entry experience or Footer composition must vary independently, when the project deliberately removed its Layout Template or when the shared shell is still evolving. Place instances of the same Navbar / Footer Components directly on each page.
- With either strategy, keep Navbar, Content and Footer clearly distinct in the page structure. Prefer reusable Components for the Navbar, Footer and repeated buttons. Avoid copying bare Frames onto each page.
- Use Component Variants to adapt to breakpoints, backgrounds and interaction states.
- Page instances own placement, available width and current route state. Component definitions own internal structure, Padding and breakpoint Variants.

A Layout Template is optional. Consider shell stability, differences between pages, maintenance frequency and current project decisions. Apply the chosen strategy consistently across affected pages and verify links, widths and breakpoints.

## 2. Navbar requirements

### Layout and behavior

- Keep Desktop navigation legible on a single line. Determine its height from brand requirements, hit areas, content and the spacing contract. Use 80px as a compact top bar reference without treating it as a hard limit. Never shrink an approved Logo or touch target to meet this reference.
- Keep the Navbar at the top using Sticky or Fixed, `top: 0` and an appropriate z-index.
- **Check stacking order at two levels.** A Navbar Component Variant can set the stacking order of its own surface. Each Fixed / Sticky page instance must also explicitly set a z-index above page content at every breakpoint. A z-index on the Definition alone cannot establish that the instance floats above content. `10` is a verified reference for Summit Roofing. Choose a value separately for each project.
- Add scroll direction feedback when the project calls for it. Hide on downward scroll and reveal on upward scroll. If the Navbar is deliberately minimal, fixed and always visible, skip the hiding behavior and record the exception in project Decisions.
- Prefer Framer's native Scroll Variant Effect and Component Variants.
- Keep animation brief, smooth and restrained. Hiding on scroll and row feedback must preserve layout dimensions. An integrated Drawer / disclosure can intentionally change its height, and the outer Instance must accommodate that change.
- Choose transitions for the intended feedback. Keep paired states consistent and verify them in Preview. Spring Physics stiffness 250 is a tuning reference for a local filler. Avoid treating it as the default for all Navbar states.

### Links

- The Logo must link to the home page `/`.
- Every navigation item must link to an existing non-Draft page or a valid page anchor.
- CTA buttons must have clear destinations such as Contact, Book, Visit or View Menu.
- Use a Link Style or the `Current` Variant of a Text Link Component for the current page. Avoid duplicating Navbars.
- For shared navigation built from Text Link Components, expose the Variant via a Control Reference or use native current link styling. The page instance selects the applicable current destination. Trace each binding to the visible Desktop link and drawer header / row. A configured property does not prove that Current appears on all three devices. Choose regular styles based on the actual fill/text and surrounding surface. White / Dark names alone are insufficient.
- Detail pages can highlight the parent archive. Avoid introducing a new link with no destination. Examples include Service Detail → Services, Project Detail → Projects and Insight Detail → Insights. The page instance owns the current route state. Keep it out of the shared component Definition.
- Use color, opacity or underline changes for link hover. Do not scale links.

### Responsive Variants

- Desktop includes the Logo, primary navigation and primary CTA.
- On Tablet, tighten spacing and keep a single line when there is room. If links or hit areas are crowded, switch to a Tablet Closed / Open Drawer as needed. Avoid forcing a scaled-down Desktop layout.
- On Phone, retain the Logo and essential entry points. Choose Drawer Variants for integrated expansion and a Relative Overlay for an anchored floating panel. Base the choice on behavior and ownership of the surface.
- If using Drawer Variants, create Closed and Open Variants and keep the Logo and menu button positions stable.

### Phone Drawer Variant (recommended for a compact Navbar)

When navigation expands from the same surface as a compact fixed top bar, use Closed / Open Variants of the shared `Navbar` Component. Tablet can use corresponding paired states. This recipe implements a **continuous height reveal**. See the next subsection for when to use a visibility toggle.

- Give `Phone` a fixed height and `overflow: clip`. Keep the drawer content in place and hide it solely through clipping.
- Derive `Phone Open` from the Closed structure. Change only the outer height to `auto` to reveal the same set of working links.
- Keep the Logo, Menu/Close trigger and link container in the same positions with the same widths and content across both Variants. Do not rebuild the navigation when opening.
- Set precise `SET_VARIANT` targets for Menu and Close. Retain real page destinations for Phone links.
- For Press feedback on dense navigation rows, use a shared pressed Gesture Variant or native tapEffect. Change color/opacity while keeping `scale: 1`. Preserve row height and spacing. Verify feedback on a standalone Menu Button separately against its hit-area contract.
- This pattern needs no Overlay. Use an Overlay only when the experience genuinely requires full-page coverage, a backdrop or independent Modal semantics.

#### Visibility toggle and continuous height reveal

Closed/Open Variants alone do not prove a continuous height animation. Select one mechanism in the contract first.

- **Visibility toggle** hides or shows Drawer / Items using visibility, with auto height on Open. It suits immediate expansion. Visibility changes discretely, so do not claim a continuous height reveal.
- **Continuous height reveal** keeps the same content visible and clips it using a fixed height on the Closed root and clipping on both roots. Set the Open root to auto height. Verify the entire height chain below.
- Both mechanisms share semantic structure and routes. Avoid applying continuous reveal requirements indiscriminately to existing visibility-toggle components. Any change to the primary experience must fall within project authorization. Both models also apply to Tablet.

#### Height-reveal ownership and failure checks

Before changing a shared Phone drawer, inspect the complete ownership chain instead of only the Component definition:

```text
Layout Template or Page breakpoint Frame
└── fixed / sticky Navbar Component Instance  ← placement, available width, instance height
    └── Navbar Closed / Open Variant roots   ← state height, surface and clipping
        └── Drawer                            ← links, CTA, padding and internal rhythm
```

- The Layout Template or page-level instance must allow the Navbar to grow when the open state needs to grow: use `height: auto` unless a separately verified sizing contract owns that height. A fixed closed-height instance will clip an otherwise-correct Open Variant.
- For a height-reveal drawer, keep `overflow: clip` on both Closed and Open roots. `overflow: visible` lets drawer content spill out before the root has revealed it, which reads as a sudden pop rather than an expansion.
- Do not use `visible: false` on the Drawer as the mechanism for a smooth height reveal. Visibility is binary and is not interpolated. Keep the same Drawer structure in both variants; let the root's bounded height and clipping hide it while closed.
- Keep the root transition identical across the paired Closed/Open states unless a Preview proves a state-specific difference is necessary. Do not mix a fast physics spring on one state with a duration spring on the other by accident.
- If the intended interaction is an anchored floating panel rather than a reveal from the Navbar surface, choose the Relative Overlay pattern instead. Do not combine the two patterns in one state route.

Required Phone Preview path at 390px: `Closed → Open → Close → Open → one real internal link`. Verify that the menu stays within the Navbar surface during expansion, the close control remains reachable, the linked page loads, and the state returns to Closed.

### Phone menu Overlay

- If the full navigation cannot fit at Phone width, replace the right-hand CTA with a clearly labeled `Menu` button.
- Use a Relative Overlay when the anchored panel floats relative to the trigger. Use the Drawer Variant above for an integrated height reveal. Reserve Fixed Overlay for experiences that require a page backdrop / modal scope.
- Include at least Home, navigation to primary pages and a primary Contact CTA in the Overlay. Users must be able to reach core pages without scrolling to the Footer.
- Keep the Menu trigger and Overlay inside the shared Navbar Component. Control their visibility by the breakpoints that use this menu model. If Tablet also uses a collapsed menu, give it a corresponding Variant. Avoid indiscriminately hiding all Tablet triggers.
- Provide a visible Close button and preserve native dismissal via outside clicks and keyboard.
- Open with an opacity transition and slight movement or scaling. A duration of 280–420ms is recommended. Never use an abrupt appearance or exaggerated bounce.
- Leave screen margins when sizing the Overlay. A 390px canvas can use a panel around 340px wide. Enable collision detection to prevent edge contact and horizontal overflow.
- Use real links for menu items. Reuse the existing Button Component for the Contact CTA and avoid creating a separate Variant per link.
- Follow [evidence selection](../workflows/image-workflow.md#evidence-selection) to obtain runtime evidence for opening, closing and following one real link. Keep the check Blocked when runtime evidence is unavailable. A static canvas cannot prove behavior.

### Complex Navbars require clear component and state ownership first

```text
Page / Layout Template → Navbar instance (placement, width, route configuration)
└── Navbar definition (header, entire drawer, desktop overlay triggers)
    ├── Desktop trigger Stack → Text Link + Relative Overlay → Text Row instances
    └── Drawer Stack
        ├── Disclosure Menu component (its own Closed/Open)
        │   ├── Text Row header
        │   └── Items Stack → static Text Rows / CMS list → repeated Text Row
        └── Direct Text Rows + shared CTA
```

- Use ordinary Frames / Stacks for one-off combinations and sizing. Maintain the structure, hit area, Properties and shared feedback of repeated rows in one Row Component. Let a Menu Component manage state for each independently expandable group. Avoid turning every wrapper into a component or concentrating every behavior in the Navbar.
- The Navbar controls the entire Drawer, the Menu controls its group's disclosure, and the Row controls its own presentation/feedback. Unless the contract genuinely requires mutually exclusive behavior, avoid duplicating every submenu combination as a Navbar Variant. Do not create Variants for different content.
- Use Variants for device, structure, state or style. Use a string for Content, Link for Destination, Icon for Icon and a boolean for Visibility. Expose Padding for Spacing as needed. Use a Control Reference to expose an existing variant interface on a nested Component externally.
- A shared Row can serve as a link without an icon, a header with an indicator, an indented child or a CMS template. First verify that the layout contracts for these roles are compatible. The instance selects content, link, icon visibility and padding. The definition owns common structure and the Gesture Variant.
- **Verify actual use independently of configuration.** Compare Definition variables, controls lookup, actual bindings and visible state. The presence of an Event/Link/Fill variable does not prove the parent connects to it. Never describe an unbound property as working functionality.
- A native Frame trigger can directly own show/dismiss or a state action. When the trigger is a nested Component instance and the parent needs to respond, use the Event it already exposes. Add an event interface to the child definition only if no suitable Event exists. Avoid blanket bans on Event Variables and unnecessary cross-scope event chains for existing Frame triggers.
- Gesture Variants belong to their respective base styles. Identically named hover/pressed states do not count as duplicate ordinary Variants. Share a Gesture only when different records share the same feedback. Match the default Row surface to its immediate parent to prevent a flash when feedback ends. Never scale dense rows for feedback.
- Inherited structure in Closed/Open does not imply identical properties. Read the primary and all affected replicas. Protect state-specific text, Link, visibility and CMS bindings. Defaults for hidden content must never overwrite completed Open content.

### Desktop dropdowns and repeated data

- Use a Relative Overlay owned by the dropdown trigger. The Navbar owns the structure, and repeated rows inside reuse the Row definition. Verify it separately from Tablet/Phone disclosures. Touch devices must have an access path independent of hover.
- A small, stable site navigation can use static row instances. For Project/Article detail navigation from an existing CMS, use a CMS list + one repeated Row template and bind text and detail destination to collection fields. Keep the Archive link separate from the repeated CMS template. Avoid one Variant per record.
- Determine Overlay placement, offset, collision behavior, available width and longest title per project. After binding, spot-check the first and last records, long titles and real detail routes. Check empty and large record sets and panel scrolling as needed.
- Desktop can use hover for opening and row feedback. Tablet supports pointer feedback, but disclosures should provide a click/tap path by default. On Phone, use tap to open and press for feedback. **Design feedback triggers and persistent state triggers separately.** Explicit project requirements take priority.
- A disclosure tap on the entire root can interfere with child links/Row Events. Check event propagation, nested groups and real navigation in Preview. If they conflict, restrict toggling to the header. For pointer dropdowns, check whether the gap between trigger and panel causes premature dismissal. Never report a runtime Pass based on show/dismiss configuration alone.

See [Submit Roofing Navbar architecture](../../Advanced_Design/summit-roofing/navbar-component-architecture.md) for an exact structural example (Reference, structure verified, runtime unverified). It demonstrates hierarchy and Properties. Keep precise dimensions, colors and outstanding checks in that example. They are specific to the example and do not establish defaults for this guide.

## 3. Footer requirements

The Footer should present the brand and help visitors continue browsing, get in touch and take action.

### Required content

- Brand name or Logo.
- Brief brand description or tagline.
- Page navigation such as Home, Menu, About, Gallery, Visit and Contact.
- Include address and map links, hours, phone, Email, social links and CTAs only when the current project confirms the need and the facts or real destinations are available.
- When phone and Email are present, use `tel:` and `mailto:` links.
- If the user explicitly requests a minimal Footer, it may contain only the Brand, tagline, page navigation, confirmed contact details, copyright and Demo disclosure. Avoid adding social links or repeated CTAs solely to satisfy a generic checklist.
- Copyright and any required template Demo disclosure.

### Layout and typography

- Leave ample space above Footer content. Around 64-96px is recommended on Desktop.
- Keep content away from the top and side edges and avoid crowding everything onto the first line.
- Desktop can use 3-4 columns. Switch to 2 columns on Tablet as width requires and a vertical Stack on Phone.
- Maintain a consistent gap between content groups and a clear information hierarchy.
- Give headings, body copy, links and supporting text a clear hierarchy of font sizes and colors.
- Never scale Footer links on hover. Overflow could clip text or the text could push adjacent content aside.

## 4. Component and Variant rules

- Follow the [Framer component naming standard](../standards/layer-naming.md#name-format), with names such as `Navbar`, `Footer`, and `Primary Button`.
- Use meaningful layer names such as `Navigation Links Row` and `Footer Visit Information`.
- Never leave default names such as `Frame`, `Stack 1` or `Text 2` in place.
- After creating a Component, return to its page instances to check Variants, links, hover, dimensions and responsive controls.
- Use a single shared component and Properties/Variants for each recurring responsibility. Define distinct roles such as Navbar, Menu and Row separately as needed and compose them through Instances. A separation of responsibilities does not imply near-duplicate components.
- Choose a Button Variant appropriate to its background from Primary, Secondary, On Dark or Text Link.

## 5. Pre-release checks

- Check the selected Fixed / Sticky placement, top offset and content clearance.
- Verify that the Fixed / Sticky Navbar page instances on Desktop, Tablet and Phone all have a z-index above the content. The Definition value alone cannot prove instance stacking.
- If hiding on scroll is enabled, check that downward scroll hides the Navbar and upward scroll reveals it. Leave this behavior optional when disabled.
- Verify that the Logo, navigation, CTA, Footer navigation, contact details and social links are clickable.
- Pages with an applicable navigation destination show the correct `Current` state. Detail pages highlight their parent. Check the branch actually visible at each breakpoint. If Home has no matching menu item, it can have no Current state. Avoid highlighting an unrelated item.
- Check Desktop, Tablet and Phone separately for horizontal overflow.
- Keep the Desktop Navbar on one line. Use a single line or Drawer on Tablet according to its contract.
- For both dropdown and disclosure, complete open → close → reopen → real link separately. Check nested events, Current, hit area, focus, keyboard, reduced motion and scrolling with long content or within the viewport.
- Verify the Drawer against its visibility toggle or continuous reveal contract. Report structural readback separately from runtime/visual results. Never report an unperformed Preview as a Pass.
- Check for appropriate space above and around the Footer.
- Make sure the Phone Footer reads naturally in a single column.
- Retain only one shared set of Navbar and Footer on the page.
- Check for clear names on layers, Components, Variants and the chosen shell strategy.
- Framer Review shows no new link, sizing, overflow or contrast errors caused by these changes.
