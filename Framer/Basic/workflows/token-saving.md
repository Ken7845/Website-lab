# Framer Token-Saving Workflow

This file is for agents taking over Framer projects. Its purpose is to reduce wasted usage from repeated trial and error, redundant reads, and regressions introduced while fixing other areas. Keep additional rules to a minimum.

Read the current project's `PROJECT.md` before starting. `Framer/Basic/workflows/build-checklist.md` governs the build sequence, and `Framer/Basic/patterns/pattern-recipes.md` covers common structures. This file covers only reads, batch operations, Sessions, and verification costs.

## First Principles

Framer page issues generally occur at one of three levels.

```text
Component definition
└── Page instance
    └── Breakpoint / responsive override
```

Keep repairs at these three levels separate.

Identify the affected level first.

- For an internal component issue, edit the component variant.
- For a page instance issue, edit the instance controls / cursor / link / selected variant.
- For a device-specific issue, edit the corresponding breakpoint or phone-specific variant.

Failing to distinguish these levels first leads to problems such as the following.

- The component looks correct, but the page instance is still wrong.
- Desktop works, but Phone text is squeezed into a single column.
- Hover appears in the editor and disappears in preview.
- The custom cursor disappears on certain instances.

## A Small Matrix Before Starting

For tasks involving components, hover, cursors, or responsive behavior, make a small matrix first.

This example covers two sets of rows.

| Area | Desktop | Tablet | Phone |
|---|---|---|---|
| Observation rows | text / hover / cursor | text / hover / cursor | text / layout |
| Creation rows | text / hover / cursor | text / hover / cursor | text / layout |

Preparing the matrix saves tokens compared with working out the scope as you edit.

It reveals several needs in advance.

- Which instances to synchronize.
- Which device layouts require independent variants.
- Which interactions Phone can omit.
- Which fields to hide.

## Match Typography Using Evidence

When the user asks to “keep the typography of a particular page or reference site,” avoid guessing fonts from screenshots or impressions.

Use this approach to minimize token use and rework.

1. Read the actual attributes of correctly implemented nodes on the reference page first.
2. Record `fontName / fontSize / fontWeight / lineHeight / letterSpacing / textColor`.
3. Synchronize these attributes to equivalent headings on the target page.
4. Read the corresponding breakpoint separately for Desktop / Tablet / Phone. Avoid forcing a desktop font size down to fit a phone.

Ken Studio provides an example.

```text
Works title = Boldonse
Desktop: 103px / 400 / 1.2em / 0em
Tablet: 80px / 400 / 1.2em / 0em
Phone: approximately 68px, with small adjustments for title length
```

Avoid these mistakes.

- Substituting Inter Display because the reference looks like a display sans.
- Changing only desktop and leaving tablet/phone unsynchronized.
- Blindly shrinking the font when phone text feels cramped before checking the width chain.

Follow these practices.

- Read the actual Framer nodes of the chosen reference.
- Treat typography as part of the brand system. An approximate decorative match is insufficient.
- For an external reference, first use an existing node that already reproduces it successfully in Framer as the project baseline.

## Targeted read, not full-page read

Do not begin by reading a large full-page tree.

Prioritize the following reads.

- Current component ID.
- Current folder/container ID.
- Relevant page instances.
- Relevant breakpoint replicas.

Limit reads as follows.

- Keep `depth` within 1–4.
- Include in `attributeFilter` only the attributes needed for the current decision.
- Summarize output without printing the entire tree.

The following fields are recommended.

```text
name
$variants
$rect
width / height / minWidth / maxWidth
layout / stackDirection / gap / padding
text / textColor / fontSize / lineHeight
$control__variant / title / number / meta / status
customCursor
hoverEffect
```

If output begins to truncate, stop reading large trees and write a smaller targeted script.

## Determine Width Ownership Before Editing

Unclear width ownership causes most responsive issues. Check it before assuming a font problem.

Map the width chain first.

```text
Section
└── Folder sheet
    └── Project Index
        └── Row instance
            └── Title Group
                ├── Number
                └── Title
```

Then decide the following.

- Which layer takes a fixed width.
- Which layer takes `1fr`.
- Which layer takes `maxWidth: 100%`.
- Which layer hides meta/status.

When text overlaps, check parent width, child width, and stack direction before adjusting font size.

## Prioritize Complete Images over Uniform Cells

When the user emphasizes “keeping the full content visible” for project images, covers, or cursor previews, do not force images into holders with a uniform aspect ratio.

Start from first principles.

```text
Each image has its own original aspect ratio
→ The border or outer frame should scale proportionally with the image
→ Avoid making images cover frames of identical width and height
```

Use the following recommended structure.

```text
Outer visible frame / card
  layout: stack
  width: 1fr or 100%
  height: auto
  overflow: clip
  border / radius here
  └── Image layer
      width: 100%
      height: fit-image
```

As the user changes the available width, this arrangement has three effects.

- The image scales at its original aspect ratio.
- The outer frame naturally grows or shrinks in height with the image.
- A fixed-height holder cannot crop out part of the work.

Use a fixed aspect ratio / cover only when a uniform card matrix is an explicit goal and cropping itself is part of the design language.

## Mandatory Checks After Creating a Component

Whenever you turn a page element into a component, return to the page instance and check the following.

1. Is the correct variant selected on the instance?
2. Are the instance controls still at their default values?
3. Is the custom cursor intact?
4. Is the link intact, or should it be temporarily empty?
5. Does Hover still work?
6. Do Tablet / Phone use their respective variants?
7. Should Phone hide meta/status?

Pay particular attention to effects, cursors, links, and instance controls. They are the easiest to lose during conversion.

## Keep Content Templates Manageable with Few Variants

For project rows, cards, or list items that share a structure, prefer keeping only breakpoint and state Variants.

```text
Archive Option Row
├── Desktop
├── Phone
└── Desktop Hover
```

By default, keep just one Hover Gesture Variant for actual mouse or trackpad use. When Phone uses touch, skip duplicating `Phone Hover`. Add it only when the project explicitly requires an external pointer on a phone and Preview proves the need for an independent state.

Set project content on each page Instance.

```text
Number / Title / Meta / Status
Base Fill / Hover Fill
Image / Link / Cursor Preview
```

Do not duplicate a set of Desktop, Phone, and Hover Variants for each project. Doing so makes a single content addition require synchronization in multiple places and leaves stale defaults on page instances.

Refactor in this order.

1. Find one project row that already works correctly through Instance Properties and use it as a baseline.
2. Consolidate structure, breakpoints, and Hover in template Variants.
3. Expose content and Fill as Properties.
4. Switch all page Instances to the template Variants first and enter real content.
5. Read back Desktop / Tablet / Phone, Link, and Cursor.
6. Remove old content Variants and duplicate variables last.

## Default Hover Strategy

Avoid scaling by default in dense lists, archive rows, and menu rows.

Prefer these options.

- A component Hover Gesture Variant.
- A lighter or darker background color.
- Changes to text opacity.
- Changes to the border/divider.

Avoid the following.

- Adding hoverEffect casually to every page instance.
- Hover scaling.
- Changing layout dimensions on hover.
- Simulating row hover with an overlay.

If hover is part of a component row, prefer a single shared Hover Gesture Variant inside the component. Pass the hover fill each project needs through instance properties. Do not duplicate a hover variant because records differ in content or duplicate Phone Hover for the default touch path.

## Default Custom Cursor Preview Strategy

For project hover previews, default to one cursor component with multiple variants.

Avoid the following patterns.

- One overlay per row.
- One cursor component per project.
- A fixed preview stage unless the user explicitly requests it.

After adding or converting a component, verify the following.

```text
Cursor Preview component variant exists
→ Row component variant points to it
→ Page instance also points to it
→ Desktop / Tablet instance checked
```

Phone usually needs no cursor preview. Still check that the phone variant does not crowd the layout as a result.

## Interpreting Framer Review

Evaluate whether a Review warning reflects design intent before trying to clear it. Avoid mechanically reducing warnings to zero.

Resolve the following.

- text contrast too low.
- element zero width/height and still visible.
- ground nodes overlap each other.
- hover scale clipped.
- invalid/rejected attributes.

The following may be acceptable or warrant a separate explanation.

- Intentional overlap in a sticky folder stack.
- Fixed width for editing in the component editing canvas.
- Warnings that phone does not use hover/cursor.

If a Review error comes from a newly added variant, fix it first. Do not leave it for the user to discover.

## Replace the Canonical Recovery Checkpoint After Each Stage

Long tasks are prone to reconnects. After each stage, overwrite the following in the project's `RECOVERY.md` or the single Recovery section of PROJECT.

- Framer project / page path.
- Main component names.
- Added or modified variants.
- Synchronized page instances.
- Breakpoints checked.
- Work still pending or deliberately excluded.

Avoid appending multiple copies of the current checkpoint to working notes, the page Checklist, the end of PROJECT, and the final reply. This lets the next agent resume without rereading from the beginning or being misled by an old Session. Move completed or superseded implementation evidence to the request-specific Checklist / `HISTORY.md` as needed. Leave ordinary version changes to Git.

## Token-Efficient Delivery

Once the work is complete, avoid lengthy explanations of internal node IDs.

Briefly describe the following.

- What changed.
- Which device layouts were checked.
- Which interactions were restored.
- Whether any known limitations remain.

For local claims, capture only the target container. For whole-page composition claims, follow [evidence selection](image-workflow.md#evidence-selection) and use a low-resolution full-page contact sheet or composite.

Read back the smallest scope that establishes the claim. For shared effects or a whole-page inventory, include the necessary dependencies.

## Morrow & Grain Polish Retrospective

This task exposed two kinds of costly problems.

### 1. Mistaking Visual Completion for Website Completion

The mature page content, imagery, and Desktop composition made the site feel nearly finished. Yet the following work had been deferred until the end.

- Complete Phone navigation.
- Metadata, Heading, and Alt Text.
- `tel:`, `mailto:`, map, and social links.
- Text Styles, Color Styles, and component naming.
- Actual click tests in Preview.

These are fundamental website capabilities that go well beyond minor polish. Deferring them all forces the Agent to reread the whole site, reconstruct node relationships, and switch frequently between task types.

Going forward, apply the Definition of Done in `Framer/Basic/standards/website-baseline.md` to every Page / Section. Complete visuals, Styles, links, semantics, and responsive behavior together during the initial build.

### 2. Relying on Checks to Correct an Unsuitable Overlay Structure

The Phone Navbar Menu initially used a Fixed Overlay and a cross-Component Event Handler. This created a deep hierarchy, increased debugging effort, and deviated from Framer's default type for an anchored Menu.

Use the following structure directly in future.

```text
Menu Trigger
└── Relative Overlay
    ├── Close
    ├── Navigation Links
    └── Contact CTA
```

For the full method and verified parameters, see “Building the Phone Navbar Menu Overlay in one pass” in `Framer/Basic/patterns/motion-design.md`.

### Low-Cost Execution Rules

1. Decide which native capabilities to use before building. Avoid choosing the technical approach as the build unfolds.
2. Write similar content in batches, with one batch each for Metadata, Alt, and Links.
3. Complete interaction structure, content, links, and animation in one change.
4. Limit readback to the target Component, Variant, and breakpoint.
5. Exercise one complete path per key interaction in Preview. Avoid consecutive screenshots of the same state.
6. Begin a second round of changes only when verification uncovers a specific problem.
7. Final Polish should add no fundamental website capabilities. If any are still needed, revisit the initial build process.

## Token Budget per Round

Allocate calls as follows when practical.

```text
1 targeted read
1 batch apply
1 targeted review/readback
1 key Preview path
```

For complex tasks, repeat this unit per Component or Page if needed. Avoid repeating the entire process for every individual text item, image, or link.

Additional calls are allowed in these cases.

- The API explicitly rejects an attribute.
- Preview shows a visible error.
- A responsive breakpoint has a structural difference.
- The user changes requirements during execution.

Wanting “one more check” is insufficient justification for rereading the entire page or taking another screenshot.
