# Framer Advanced Design Guide

This directory collects advanced component and interaction patterns alongside source references. Each entry states its evidence limits. Routine Framer tasks do not require reading it. First use [`../README.md`](../README.md) to choose one primary Skill from `framer-interactions`, `framer-components` and `framer-layout-responsive`, then read only the relevant pattern.

## Scope and limits

- `Canonical` marks the preferred starting point for similar tasks today. The project dimensions in these documents are specific to each example.
- `Reference` marks evidence that requires adaptation or additional verification. Source alone establishes no live installation, design approval or runtime result.
- `Legacy` marks material preserved for lossless migration and historical reference. Start new work with the corresponding Canonical document.
- Project names, dates, component names, dimensions, offsets and transitions document the provenance of each example. When reusing a pattern, preserve the underlying contract and retest with the new project's external instances, breakpoints and content.
- Read this directory selectively. For components with fixed coordinates, tracks or clipping, test the first, middle and last items in an external Page Instance and change the available width at least once.
- Advanced patterns must meet the existing Basic requirements for links, alt text, headings, focus, Reduced Motion, breakpoints and content replacement. After implementation, return to [`../checklist.md`](../checklist.md) for evaluation.
- Use [`knowledge-maintenance`](../../.agents/skills/knowledge-maintenance/SKILL.md) when adding, migrating, reclassifying or deduplicating patterns. Preserve provenance and exact evidence, update this index and run the strict validator before closing.

## Pattern Index

| Pattern | Status | Provenance | When to read |
|---|---|---|---|
| [Button Hover with a Filler Overlay](aurelia/button-filler-hover.md) | Canonical filler pattern with legacy component provenance | AURELIA `ButtonPrimary`, 2026-08-12, predating the current `Button` White / Dark Small system | Only when an internal filler must cover the button from the bottom up without changing its outer dimensions. For the current Button state contract, read the [button standard](../Basic/patterns/buttons.md). |
| [ChefStoryRow](aurelia/chef-story-row.md) | Canonical, project-specific | AURELIA `/chefs`, four authored widths and eight paired states | When a portrait, identity and long story need to expand and collapse within the same row at each breakpoint. |
| [Reel Text + Button Arrow](aurelia/reel-relative-design.md) | Reference derived from multiple projects | AURELIA `Reel Text`, 2026-08-16 live Canvas definition and Navbar / Footer instances. Submit Roofing `Controls/Button`, 2026-10-02 live structural readback | When short, editable, single-line labels need to roll vertically on Hover, or two arrows inside a Button need to roll horizontally through a fixed window without changing the outer dimensions. |
| [Dish Selector Image Matrix and Text Reels](aurelia/dish-selector-image-matrix.md) | **Canonical selector / reel** | AURELIA, exact instance with 7 fixed items, 2026-08-10 | For a fixed-count image selector with one Image Strip and multiple synchronized text reels. |
| [Expandable Editorial Card](aurelia/expandable-editorial-card.md) | Canonical, project-specific | AURELIA `MenuDishCard`, verified 2026-08-11 | When Desktop / Tablet expand to show a long story and Phone uses a separate static reading layout. |
| [Image Strip + Number Reel](aurelia/image-strip-number-reel.md) | **Legacy, preserved in full** | AURELIA, earlier implementation and derivation notes from 2026-08-06 | To trace the earlier implementation, optical corrections and migration sources. For a new selector, read the Canonical document above first. |
| [Archive Folder Sticky Stack](ken-studio/archive-folder-sticky-stack.md) | Project-specific reference. The contract for exact reproduction is incomplete. | Ken Studio Works, Sticky Folder / Archive Row experience from 2026-07-14 onward | For folder tab layering, sticky overlap, scroll space and archive row width dependencies. Reread the current project structure before implementation. |
| [Custom Cursor Hover Preview](ken-studio/custom-cursor-hover-preview.md) | Reference with mixed provenance | Ken Studio Works, later extended with the AURELIA Fixed Cursor Reel | When the task explicitly requires a Desktop pointer preview, a shared Cursor Component or a fixed Reel. Read only the applicable sections. |
| [Submit Roofing Navbar Component Hierarchy](summit-roofing/navbar-component-architecture.md) | Project-derived reference. Structure verified, runtime unverified. | Submit Roofing Navbar, three menus, Text Row / Text Link / Menu Button / Button, official live readback on 2026-10-06 | To study nested state ownership in a complex Navbar, Property types, Control Reference, repeated static / CMS rows and the Drawer across three device classes. Recheck dimensions and runtime behavior before relying on either. |
| [Scroll Reveal Text](summit-roofing/scroll-reveal-text.md) | Project-derived reference | Submit Roofing `ScrollRevealText.tsx` and `/reveal-text-test`, live source / instance readback on 2026-08-26 | When a passage needs to change from a low-contrast color to its final color character by character on scroll, and a code component and the per-character DOM cost are acceptable. |
| [Counter source](counter.tsx) | Reference · source only | Local React component. It uses a one-time in-view trigger at 0.4 and displays the final value for static rendering. Live placement and runtime behavior are unverified. The source ignores the root `style` prop, lacks a reduced-motion branch and uses different suffix defaults in code and controls. | For authorized code work only. Confirm the number and units from approved evidence. Test formatting, static and animated output, reduced motion and breakpoint fit before adoption. |
| [Cloth Flex](Mina_Calder/Cloth_Flex.md) · [TSX](Mina_Calder/Cloth_Flex.tsx) | Reference | Mina Calder source synced 2026-12-15. Lab Preview checked 2026-12-12 | Use for a photograph with scroll bending, pointer deformation and an optional lightbox that tracks the thumbnail while scrolling. |

## Choosing between Canonical and Legacy

```text
Image selector / number-title-description reel
├── New work, repairs or productization → dish-selector-image-matrix.md
└── Tracing the earlier AURELIA implementation → image-strip-number-reel.md (Legacy)
```

Never delete, truncate or silently rewrite Legacy files. The original Legacy text remains the evidence for any historical parameters the Canonical document cannot explain.
