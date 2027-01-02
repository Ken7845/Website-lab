# Framer layer naming standard

This standard covers naming across Framer projects: the Layer Tree (Canvas web pages, Design Pages and local component internals/variants), Scroll Sections, Text Styles, Color Styles, CMS collections/fields/items and Component Variables.

It serves four goals.

- Keep the structure, styles, CMS schema and component controls of Framer projects clear.
- Make maintenance, buyer customization and editing easier.
- Help AI agents locate layers, styles, CMS records and controls reliably.
- Eliminate generic defaults (`Stack`, `Frame`, `Text`, `Style 1`, `Color 1`, `Field 1`, `Item 1`, `Variable 1`) and leftover template labels.


---

# Core principles

## Name format

Use Title Case with single spaces (`Abc Abc`) for stack, frame, component, Text Style, Color Style, CMS collection/field and component variable display names in Framer. Capitalize the first letter of each word, as in `Gallery Grid`, `Hero Image`, `Project Card`, `Heading 2`, `Cover Image` and `Button Label`. Use lowercase hyphenated identifiers only for the two explicit exceptions: [Scroll Section targets](#scroll-section-naming) and CMS slugs.

## Scroll Section naming

Review the **Scroll Section** field as well as the layer name. Include anchors used only by [scroll effects or variants](https://www.framer.com/academy/lessons/scroll-animations). An ordinary content section needs no anchor unless a link or interaction uses it.

- **New targets.** Name the destination by its lasting purpose. Follow the project’s established convention. Otherwise use short lowercase words joined by hyphens, such as `selected-work`, `print-inquiries` or `gallery-start`. Keep the configured ID free of the leading `#` shown in links. Avoid defaults like `section-1`, breakpoint suffixes, layout positions and replaceable CMS titles.
- **Target frames.** For a frame with `scrollTargetEnabled`, match its layer name to the exact `elementId`, including case and punctuation. This is the exception to Title Case. For example, the link label can read **Selected Work**, the target frame and ID are both `selected-work`, and the URL fragment is `#selected-work`. An ordinary child can still be named `Gallery Grid`.
- **Responsive targets.** Use one stable ID for the same destination across breakpoints. Check each rendered layout for duplicate or missing targets, including local overrides and repeated instances. Distinguish separate points by role, such as `gallery-start` and `gallery-end`. Keep page targets in place when a component refers to them.
- **Existing targets.** Preserve the exact ID, even when it predates this convention. If only the frame label differs, check name-based dependencies and align the label to the ID during authorized cleanup. Flag unclear, duplicate or missing IDs for repair. Changing an existing ID requires explicit scope because saved links can break. Identify inbound links, component properties, scroll effects, variant triggers and code references before changing a target. Update affected references together and flag external links you cannot verify.
- **Verification.** Read back the saved frame name, ID and referencing links or effects at every relevant breakpoint. Report unresolved mismatches and their page paths separately from ordinary layer naming. If no targets exist, record that finding. Keep live interaction testing under the existing QA scope.

## Device and slot names

Use `Desktop`, `Tablet` and `Phone` for page and shared layout breakpoints, large Canvas examples and components with few similar variants. Keep useful qualifiers such as `Wide Phone` and `Phone Open`. Spell out device names in guide labels for these layouts.

Reserve `D`, `T` and `P` for components with many similar variants or a name that would otherwise be too long. Check the family on the Canvas, including widths, active instances and state transitions. Keep repeated sequences such as `D1`, `T1` and `P1` aligned across devices. Preserve distinct states such as `D00` and `D0`. A device-independent sequence may use `1`, `2`. Keep functional distinctions such as `Open`, `Folded`, `Loading` and `Error`. Leave gesture inheritance intact. Verify saved names and variant references separately.

For repeated image stacks, use the stable slot number from the image control or interaction target. In a static group without bindings, number siblings in their authored order starting at 1. Restart in each independent group. A replacement photo should still fit the name. Keep useful roles such as `Cover Image` or `Portrait` for distinct slots. Preserve scroll IDs and existing anchor names. Captions and alt text describe the actual content separately.

## Styles, CMS and variable naming

During packaging and structured cleanup, extend naming checks beyond Canvas stacks and frames to the shared systems and controls buyers edit directly.

### Text Styles

- **Format.** Use concise Title Case role and hierarchy names inside the `Text` folder, such as `Heading 1`, `Heading 2`, `Body`, `Body Small`, `Caption`, `Navigation`, `Button` and `Label`.
- **Avoid.** Generic defaults (`Style 1`, `Text 1`, `New Style`), font-family or raw pixel-size names (`Inter 16`, `48px Bold`) and single-page names (`Home Hero Big`) that become inaccurate when a buyer changes fonts or scales typography.
- **Safety.** Preserve style bindings, HTML tag semantics, responsive breakpoint sizes and the `Text` folder structure. Read back bound page text and Design System typography specimens after renaming.

### Color Styles

- **Format.** Use concise Title Case names inside the `Color` folder that communicate semantic role (`Background`, `Surface`, `Text Primary`, `Text Muted`, `Accent`, `Border`) or durable approved brand-palette tokens (`Navy`, `Paper`, `Gold`, `Ink`).
- **Avoid.** Raw hex or RGB values (`#FFDA64`, `rgb(33, 33, 33)`), Framer defaults (`Color 1`, `New Color`), temporary or test labels (`Test Red`, `Old Blue`) and single-section labels (`Home Banner BG`).
- **Safety.** Preserve Light/Dark theme pairs, contrast roles, style bindings and the `Color` folder structure. Read back bound nodes and Design System swatches after renaming.

### CMS collections, fields and items

- **Collections.** Name each collection in clear Title Case matching the template’s real domain (`Services`, `Client Stories`, `Projects`, `Team`). Remove defaults (`Collection 1`, `Blog Copy`, `Test`) and unrelated source-template names.
- **Fields.** Name every field in concise Title Case by content slot (`Title`, `Slug`, `Cover Image`, `Summary`, `Category`, `Order`, `SEO Title`, `SEO Description`). Avoid defaults (`Field 1`, `Image 2`, `Text 1`, `Untitled`) and demo-specific labels. Before renaming a field, inspect every page/component binding, filter, sort, detail layout, SEO template (`{{Field}}`) and Getting Started instruction; verify all references after editing.
- **Items (records).** Give every shipped CMS item a realistic, distinct, buyer-ready title and a clean lowercase hyphenated `Slug` matching its lasting topic. Remove placeholder, duplicate or leftover item names (`Item 1`, `Untitled`, `Draft`, `Test`, `Copy of ...`, or titles from another template) and keep internal verification notes out of item titles. Preserve existing slugs on published or manually linked items unless slug changes are explicitly authorized; when a slug changes, update dependent links and verify list-to-detail navigation.

### Component variables

- **Format.** Name every native Framer component variable (the component **Variables** panel, such as `Image`, `Title`, `Content`, `Link`, `Show Icon`, `Button Label`) and every React code component `addPropertyControls` `title` in concise Title Case describing what the buyer edits.
- **Avoid.** Default or auto-generated names (`Variable`, `Variable 1`, `Text`, `Text 1`, `Link 2`), developer abbreviations or raw code identifiers (`bgClr`, `txt_1`, `isVis`, `onClickFn`), duplicate variable names within the same component (two `Text` or two `Image` controls with no distinction) and demo-content labels (`Speech Therapy Title` instead of `Title`).
- **Interchangeable slots.** Use ordered labels (`Image 1`, `Image 2`) only for genuinely interchangeable slots, aligned with internal layer slot names.
- **Coverage and safety.** Inspect variables across every local component definition, nested component pass-through variables and variant states; flag unused or duplicate variables for authorized cleanup. Renaming a native variable’s display `Name` or a code component control’s `title` preserves bindings when verified by readback; do not rename a React code component’s underlying prop key unless code and instance migration is explicitly authorized, because changing prop keys resets saved instance overrides. Recheck defaults, optional flags, instance overrides and Getting Started control references after renaming.

## Packaging review

An editor name should help a buyer find the next edit. The shortest unambiguous role wins. The longer names below illustrate isolated layers. Suffixes such as Stack, Row, Section or Frame are optional when the parent already supplies that information. A layout can change direction on a phone while keeping its purpose. These are Website_Lab conventions.

| Observed context | Better display name | Why |
|---|---|---|
| Stack of a series title, year and category | Series Details | The same name works when the row becomes a column. |
| Stack of previous and next actions inside Gallery | Controls | The parent already identifies the gallery. |
| Frame clipping a photograph while its content moves | Image Viewport | Identifies the crop boundary. The nested item can be Photograph. |
| Frame containing a clickable CMS result | Series Card | The component stays meaningful after an item changes. |
| Two adjacent images under Story | Opening Photograph and Closing Photograph | A buyer can locate either image by function. |
| Two unnamed columns under Work | Inspect bindings first | Use Featured and Archive only if the content really has those roles. A layout-only pair can use stable ordinal labels if needed. |

Example of a compact outline for an editorial template, independent of the site's HTML structure.

```text
Work
  Series Grid
    Series Card
      Image Viewport
        Cover Image
      Series Details
        Series Title
        Year
  Gallery
    Photograph
    Controls
      Previous
      Next
```

For packaging, verify every applicable naming scope separately before marking package naming complete. Report each scope explicitly (use `N/A` with a reason when a template has no Scroll Sections or no CMS collections).

- **Web pages (Canvas stacks and frames).** Traverse each page and breakpoint. Check local stacks, frames and instance overrides.
- **Design Pages.** Expand every board through its deepest nested stacks, including guide steps, illustration groups, demos and table rows. Use the task as the parent name. For example, `Cover Image → Screenshots → Image 1` shows three separate layers. Number image siblings in order within each group. Verify the saved tree for blank, generic or duplicate sibling names and punctuation in display names.
- **Components (internal stacks, frames and variants).** Enumerate every local component definition, including nested components and those absent from the current page. Inspect its internal stacks and frames across all variants, including hidden layers and device-specific overrides. An instance name on a page cannot prove the definition is organized. Keep external library and code internals outside a Canvas rename.
- **Scroll Sections.** Run a separate [Scroll Section check](#scroll-section-naming) for every page, including CMS detail templates and targets referenced only by scroll effects or variants. Verify frame name matches `elementId`, uniqueness and cross-breakpoint references.
- **Text Styles.** Audit every Text Style inside `Text` (and any ungrouped styles) against [Text Styles](#text-styles), confirming role-based names and intact bindings.
- **Color Styles.** Audit every Color Style inside `Color` (and any ungrouped styles) against [Color Styles](#color-styles), confirming semantic or approved brand-token names and intact bindings.
- **CMS collections, fields and items.** Audit every collection name, field label and shipped item title/slug against [CMS collections, fields and items](#cms-collections-fields-and-items), verifying bindings, filters, sorts, SEO variables and list-to-detail links.
- **Component variables.** Audit every native component variable (`Name`) across all local component definitions (including nested pass-through variables) and every React code component `addPropertyControls` `title` against [Component variables](#component-variables), flagging defaults, duplicates, code-like abbreviations and unused controls.

Apply the [device and slot rules](#device-and-slot-names) across web pages, Design Pages and components. Check that replacing any photo would leave its stack name accurate. Count shared source edits once. Read back every variant after the source edit. Explicit overrides may keep the old photo name even when they matched the primary before editing. Correct stale labels and preserve intentional differences. Flag inaccessible definitions as unverified. A page-only or layer-only check cannot earn a package-wide naming Pass.

1. Read the section with its parent, siblings, active variants and breakpoints. Determine which names are inherited. A missing explicit name may display the component name in the editor. Review before classifying it as a defect.
2. Review the collapsed outline, styles list, CMS schema/records and component variables panel, then locate a buyer edit. Flag defaults, duplicate sibling or variable labels, misleading names and old demo names. A CMS list may repeat one named definition. Do not rename generated rows individually; audit CMS item titles and slugs inside CMS records instead.
3. Protect targets, bindings and routes before batching edits. Apply [Scroll Section naming](#scroll-section-naming) before editing any target and [Styles, CMS and variable naming](#styles-cms-and-variable-naming) before editing styles, CMS items/fields or component variables. Check name-based code, selectors, variant switches, CMS bindings, SEO variables (`{{Field}}`) and React prop keys. Keep URL paths, published slugs, React prop keys and accessibility labels unchanged unless their change is explicitly authorized.
4. During an audit report the owner path, scope (layer, Scroll Section, Text Style, Color Style, CMS or component variable), proposed name, reason and protected dependencies. During authorized cleanup edit the owning definition, style, CMS record/field, variable or local override, then read back the changed path and dependencies. Recheck affected links, bindings, SEO variables and interactions. Update matching guide instructions only within authorized copy scope. For naming alone, flag the affected wording. A second pass should require no more renames.

Compare [Framer's Tidy Up guidance](https://www.framer.com/skills/tidy-up) and [component library organization](https://www.framer.com/help/articles/best-practices-for-setting-up-a-component-library/). Asset folder conventions are separate from layer display names. Cleanup advice does not authorize deletion.

## 0. Keep names concise, clear and distinct

Use the shortest layer name that still identifies it accurately within its parent.

- Prefer 1–3 clear words. Add a type such as `Section`, `Row`, `Grid` or `Image` only when the actual role calls for it.
- Omit ancestor prefixes when the parent already provides the context.
- Sibling layers must have distinct names. Different parents may reuse short names such as `Image`, `Copy` and `Content`.
- Keep the full hierarchy path out of individual names. Avoid repeating the project name, Section name or content category at successive levels.
- Use the [Scroll Section exception](#scroll-section-naming) for target frames.

Recommended structure

```text
Creation
├── Painting Continuum
│   ├── Doctrine of the Mean
│   │   ├── Image
│   │   └── Copy
│   └── Depth
│       ├── Image
│       └── Copy
└── Digital Form
    └── Website Covers
```

Structure to avoid

```text
Creation Section
└── Creation Painting Continuum Section
    └── Creation Painting Continuum Doctrine of the Mean Artwork Row
        ├── Creation Painting Continuum Doctrine of the Mean Artwork Image Frame
        └── Creation Painting Continuum Doctrine of the Mean Artwork Copy Stack
```

Evaluate names in this order.

1. Can you identify the layer uniquely among its siblings?
2. Does the parent already supply the context?
3. Is the name still clear without the repeated prefix?
4. Does the type suffix actually help locate the layer?

## 1. Do not use Framer default names

Remove default names like these.

```
Stack
Stack 1
Stack 2

Frame
Frame 1

Text
Text 1

Rectangle
Group
Container
```

These names fail to convey a function.


Use names like these.

```
Hero Section

Product Grid

Footer Content

Navigation Bar
```


---

# 2. Naming principles

When the parent lacks context, use this pattern.

```
Function + Type
```

Examples

```
Hero Section

About Section

Product Card

Gallery Grid

Footer Section
```


Names to avoid

```
Big Area

Top Part

Middle Content

Image Block
```


---

# Naming the overall page structure

The following structure is recommended for each page.

```
Page

├── Navigation Bar

├── Hero Section

├── Content Sections

├── CTA Section

└── Footer Section
```


Example

```
Home Page

├── Navigation Bar

├── Hero Section

├── Featured Works Section

├── About Section

├── Contact Section

└── Footer Section
```


---

# Section naming rules

Use the topic by itself when it is clear. For a standalone section that benefits from an explicit type, use the following pattern.

```
Content topic + Section
```


Examples:

```
Hero Section

About Section

Featured Products Section

Gallery Section

Testimonials Section

Visit Section

Contact Section

Footer Section
```


Names to avoid

```
Section 1

Section 2

Content Section

New Section
```


---

# Stack naming rules

A Stack represents a layout structure.

Names to avoid

```
Stack

Stack 1

Stack 2
```


Name the Stack by purpose. When the parent already identifies the topic, name only the role of the current layer and omit the parent name.


## Vertical Stacks

Examples:

```
Hero Content Stack

Text Content Stack

Product Information Stack

Footer Content Stack

Navigation Links Stack
```

With a clear parent, the names can be shorter.

```text
Hero
├── Content
└── Image

Footer
├── Navigation
└── Legal
```


## Horizontal Stacks

Examples:

```
Navigation Links Row

Social Links Row

Product Cards Row

Footer Columns Row
```


---

# Container naming rules

A Container controls content width.


Names to avoid

```
Container
Container 1
```


Recommended names

```
Page Container

Hero Container

Content Container

Section Container

Footer Container
```


Example structure

```
Hero Section

└── Hero Container

    ├── Hero Content Stack

    └── Hero Image Frame
```


---

# Frame naming rules

Use an explicit Frame suffix only if it helps distinguish the layer from its contents. Common responsibilities include the following.

- Image area
- Card area
- Background area
- UI container


Format

```
Purpose + Frame
```


Examples:


Images

```
Hero Image Frame

Product Image Frame

Gallery Image Frame

Background Image Frame
```


Cards

```
Product Card Frame

Review Card Frame
```


Buttons

```
CTA Button Frame

Primary Button Frame
```


---

# Text naming rules

Names to avoid

```
Text

Text 1

Heading

Paragraph
```


Name each text layer by purpose.


## Headings

```
Hero Heading

Section Heading

Card Heading

Footer Heading
```


## Body copy

```
Hero Description

Section Description

Product Description

Body Text
```


## Small text

```
Eyebrow Text

Caption Text

Label Text
```


---

# Button naming rules

Names to avoid

```
Button

Button 1
```


Recommended names

```
Primary CTA Button

Secondary CTA Button

Explore Button

View Project Button

Contact Button

Book Now Button
```


---

# Image naming rules

Use [numbered slots](#device-and-slot-names) for interchangeable photos. For example, `Photo Strip → Image 1` stays accurate when a buyer replaces the photograph. Avoid naming a stack after a demo title, filename, subject or location. Use a role when a single image has a distinct purpose.

```
Hero Background Image

Product Image

Gallery Image

Portrait Image

Logo Image
```


---

# Card naming rules

Format

```
Content + Card
```


Examples:

```
Product Card

Project Card

Review Card

Service Card

Blog Card
```


Internal Card structure

```
Product Card

├── Product Image Frame

├── Product Content Stack

│   ├── Product Name

│   └── Product Description

└── CTA Button
```


---

# Grid naming rules

Use a Grid for repeated content.


Examples:

```
Product Grid

Project Grid

Gallery Grid

Review Grid

Card Grid
```


Names to avoid

```
Grid 1

Grid 2
```


---

# Component naming rules

Use the [name format](#name-format) for Framer component display names.

Examples

```text
Navigation Bar
Hero Section
Product Card
Gallery Grid
Footer Section
```


Variants

```
Button / Primary

Button / Secondary

Hero / D1

Hero / T1

Hero / P1
```


---

# Recommended example of a complete Layer Tree


```
Home Page


├── Navigation Bar


├── Hero Section
│
│   ├── Hero Container
│   │
│   ├── Hero Content Stack
│   │
│   │   ├── Eyebrow Text
│   │   ├── Hero Heading
│   │   ├── Hero Description
│   │   └── Primary CTA Button
│   │
│   └── Hero Image Frame


├── Featured Products Section
│
│   ├── Section Heading
│   │
│   └── Product Grid
│
│       ├── Product Card
│       │
│       ├── Product Card
│       │
│       └── Product Card


├── Gallery Section


├── Visit Section


└── Footer Section

    ├── Footer Content Stack

    ├── Social Links Row

    └── Copyright Text
```


---

# Rules for AI agents working in Framer

1. Name each new layer immediately after creating it.

2. Never leave default names in place.
```
Stack
Frame
Text
Container
```

3. Preserve the naming structure when modifying an existing page.

4. Give every new Section a meaningful name.

5. Rely on layer names first to understand page structure. Avoid guessing from appearance.

6. Keep the Layer Tree understandable to designers and AI agents alike.

7. Use the shortest distinctive name and omit repeated ancestor prefixes.

8. Check [Scroll Section names and references](#scroll-section-naming) before and after a batch rename.


---

# Naming goals

A good Framer Layer Tree should read like an outline of the page.

```
Hero Section

└── Hero Content Stack

    ├── Hero Heading

    ├── Hero Description

    └── Primary CTA Button
```


Avoid an indistinct tree like this.

```
Stack

└── Stack

    ├── Text

    ├── Text

    └── Button
```


Good names help future AI agents locate, edit and extend the site more accurately.
