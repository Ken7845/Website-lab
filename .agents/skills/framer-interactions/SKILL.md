---
name: framer-interactions
description: "Design, diagnose or adjust native Framer motion and interaction including Variants, Overlays, Lightbox, menus, cursor previews, scroll effects, transitions, and reduced motion. Use when the main risk is trigger/target routing, motion responsibility, pointer versus touch behavior, or advanced interaction fidelity. For live Canvas work, complete the official Framer MCP Canvas Gate; this Skill never replaces the platform connection. Do not use for static layout-only changes or final QA."
---

# Framer Interactions

Use the smallest native pattern that communicates hierarchy, story, feedback, or state change.

## Platform gate

Use the [Framer dispatcher](../../../Framer/README.md#2-choose-one-primary-repo-skill) to confirm task mode and primary ownership. For live reads or writes, follow the canonical [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate). The gate remains closed if required evidence is missing. Show the Framer MCP gate receipt before implementation. This Skill guides project work. Repository-only work skips the live connection.

## Audit the existing behavior

1. For live work inspect the trigger, target, transition, variants, effects and breakpoint-specific behavior. For a proposal from supplied materials identify unverified states without accessing the site.
2. Check whether the interaction or an equivalent component already exists before creating one.
3. Identify the interaction's purpose in one sentence. If it has no communicative purpose, omit it.
4. Preserve approved project motion language. Generic motion defaults never override the current Canvas or user direction.
5. On second or later revisions, apply [change-control.md](../../../Framer/Basic/workflows/change-control.md) before writing.

## Select the native model

- Disclosure or in-place expansion: paired `Closed / Open` or breakpoint-specific Variants.
- Anchored menu, dropdown, or popover: Relative Overlay when the anchor relationship matters.
- Simple image enlargement: Lightbox Effect.
- True page-level modal: Fixed Overlay outside ComponentNode scope.
- Hover feedback: Gesture Variant with identical external geometry.
- Cursor preview or fixed reel: use the verified advanced pattern only when desktop pointer behavior is explicitly valuable.

For a native interaction, introduce Custom Code only when the approved behavior needs it and the user authorizes the added cost. An explicit request to create or repair a React export goes through [code components](../../../Framer/README.md#code-components). Keep source-only work offline. A fill-only fix to an existing variant stays with the component owner.

## Protect state and breakpoints

- Bind every trigger to the exact target state for the same breakpoint.
- Keep content differences in Properties and state differences in Variants.
- Do not let Phone inherit hover-only access to information. Transform or remove Desktop pointer behavior for touch.
- Preserve keyboard operation, visible focus, logical reading order, and a usable static/reduced-motion result.
- Motion may animate presentation, not change the only route to content.
- Keep fixed viewport/slide/window geometry stable when pixel offsets drive the animation; verify the external Page Instance at first, middle, last, and one width change.

## Verify after implementation

1. Read back trigger, target, route, transition, effect scope, and representative instances.
2. Test the actual interaction when live behavior cannot be proven structurally. Use one necessary Preview path or request focused user visual confirmation for advanced behavior.
3. Verify pointer, touch, keyboard, and Reduced Motion paths that apply.
4. Invoke `framer-qa` only after the interaction is implemented.

## Conditional references

- Native selection, motion, overlay, and Lightbox details: relevant headings in [motion-design.md](../../../Framer/Basic/patterns/motion-design.md)
- Fast pattern decision: [pattern-recipes.md](../../../Framer/Basic/patterns/pattern-recipes.md)
- Navbar drawer and relative menu: [navbar-footer.md](../../../Framer/Basic/patterns/navbar-footer.md)
- A specific advanced device: select one document through [Advanced_Design/README.md](../../../Framer/Advanced_Design/README.md)
- Any screenshot, Gallery image, crop, or cursor-preview asset: read [image-workflow.md](../../../Framer/Basic/workflows/image-workflow.md) before viewing
- Marketplace interaction replacement stress: [marketplace-guidelines.md](../../../Framer/Basic/standards/marketplace-guidelines.md)
