## 2026-12-28 — Draft Reveal

- Request — Adapt a scroll-driven logo construction sequence to architectural photographs using The Red Leap.
- Route — Official Framer MCP via the repository client, framer-components and targeted framer-qa.
- Actions — Added DraftReveal.tsx and one inherited Home instance. The source photo uses measured SVG paths and a steel silhouette mask. Replacement images use automatic contour extraction.
- Verification — Framer compiled the component and returned the expected source, image, alt text and controls on Desktop, Tablet and Phone. Local Chrome passed forward and reverse scroll at 320, 390, 810, 1200 and 1440 px, reduced motion and a contour extraction check. The offline demo passed separately.
- Outcome — Partial verification. Native Framer Preview scrolling remains unconfirmed. Preserved the subsequent gray and white instance edits. Unpublished.
- Later-discovered issue — Portrait photos made oversized Canvas frames and replacement images lacked the separate sky reveal.
- Correction — Updated the shared pinned component to size the Canvas by breakpoint and infer a skyline from color edges. Preserved the original steel mask and individual settings. Framer returned three frames at each of 1200 × 750, 810 × 1080 and 390 × 844. Local Chrome verified all three photos in both directions, including a subject-only phase, reduced motion and custom height. The native editor changed during Preview access, so native playback remains unconfirmed. Unpublished.
- Panel correction — Kept three photos on one DraftReveal export, made Detail and Sky Edge available on the measured photo, and removed all property helper descriptions. Restored Fill width on the collapsed glass-building instance. Framer compiled cleanly and confirmed three correctly sized instances at each breakpoint. Local Chrome verified the same 12 pinned controls for all three photos and tested slider changes and reverse scrolling. Unpublished.
- Fit and guide correction — Added intrinsic sizing and four-sided Padding (24 px default) to DraftReveal. The glass-building instance now uses Fit for both axes with a 100% width limit and breakpoint-specific Canvas H on Tablet and Phone. Framer measured 488 × 750, 682 × 1080 and 390 × 844. Preserved the first layer’s 463 px setting and capped it at the available width after it overflowed on Phone. Framer compiled cleanly and rendered the middle drawing on Desktop and Phone. Local Chrome verified guide boundaries at zero, default and asymmetric padding, reduced motion and reversible subject-before-sky playback for all three photos. Native Framer Preview playback remains unconfirmed. Unpublished.
- Fixed width correction — The previous width heuristic applied a phone aspect ratio to narrow desktop layers. DraftReveal now sizes automatic canvas height from artwork, guide space and labels while preserving Fit, explicit Canvas H and the pinned viewport. Framer compiled cleanly and measured the first Desktop layer at 463 × 384 instead of 463 × 1002. All instance values were preserved. Local Chrome verified the 443 × 665 portrait, Manual progress, guide visibility, Fit, reduced motion and reversible foreground and sky reveals. Native Preview playback was not verified. Unpublished.
- Interaction and native height update — Added Click and Hover to the same DraftReveal export. Framer Size now controls Height. Canvas H is hidden, with old pinned Fit settings retained for compatibility. Automatic height provides the pinned scroll distance. An explicitly sized track shorter than a viewport uses in-view progress. Framer compiled cleanly and confirmed five Trigger options and unchanged geometry and settings on all nine Home instances across three breakpoints. Local Chrome verified mouse, touch, keyboard, reduced motion, scroll, height and both offline demos. Home remains on Pinned Scroll. Native Preview playback remains unverified. Unpublished.
- Fixed Height scroll correction — The earlier Fixed implementation used in-view progress when the selected height was shorter than the viewport, skipping the initial drawing in the 573 px example. Pinned Scroll now separates the visible stage from the scroll track and reserves space in the immediate Framer wrapper. Home settings and geometry remained unchanged after a clean compile. Local Chrome reproduced the 1200 × 750 viewport with a 573 px fixed layer, 256 px top padding and 325 vh distance, and verified forward and reverse progress, adjacent layers, mode cleanup, reduced motion, and touch and keyboard triggers. Native Framer Preview switched pages, so Fixed playback there remains unverified. Unpublished.
- Architectural tracing update — Replaced the brightness-only chain tracer with two-scale color gradients, orientation-aware contour following and supported straight segments for intersecting facade lines. Guides now follow straight sections, and unsupported skyline segments are excluded from the drawing. Framer compiled cleanly, verified one shared export and unchanged Home instance settings and bounds, and rendered the tower guides and glass facade on Canvas. Local Chrome checked nine photographs, eight interactive before/after comparisons, Fixed and Fit scrolling, other triggers and reduced motion. Fine texture and reflections can still produce extra strokes. The new tracing was not tested in native Preview. Unpublished.
- Fit and Fixed Preview sizing — Draft Reveal now calculates pinned artwork from the same design height in Canvas and Preview. Short viewports can shrink the artwork, and taller ones preserve its size. The shared export compiled without diagnostics and read back unchanged controls and Home geometry across all three breakpoints. Settings on all six /draft-reveal instances were preserved. Local Chrome reproduced the original 855 vs 653 px width discrepancy at 1200 × 750 and verified 653 px in both modes after the fix. Twelve sizing comparisons, scroll reversal, interaction, reduced motion and offline demos passed. The native Framer Preview check timed out. Unpublished.
- Nested stack pinning — Draft Reveal now corrects displacement when a stack captures sticky positioning and reserves scroll space in fixed-height wrappers that have extra elements. The shared export compiled without diagnostics, the source matched readback, and no Canvas nodes were edited. Home remained on Pinned Scroll at 200vh across Desktop, Tablet and Phone. Local Chrome passed 20 nested stack cases, 18 breakpoint cases and six additional checks including the 225px Phone height, plus reverse scrolling, Fit/Fixed sizing, trigger cleanup, reduced motion and both demos. Native Framer Preview playback remains unverified while the editor was in active use. Unpublished.
- Phone Fit height and heading gap — The shared Draft Reveal component now caps Fit by the actual image, guide and label space at the measured width. The artwork enters in stack flow and pins near the top, with the scroll distance measured separately. Framer compiled without diagnostics, source matched readback, and the Home Phone stack rendered with a 32px gap and its existing 366 × 225px Fixed layer. Desktop Fit remained 573px and Tablet Fit became 551px. Local Chrome at 390 × 844 measured 286.64px Fit, 225px Fixed and a 32px initial gap in both, down from 341.5px with Fixed. Twenty spacing checks, twenty stack cases, twelve sizing cases and interaction and demo checks passed. Native Preview was unavailable. Unpublished.
- Draft Reveal defaults — Matched the supplied settings on the shared export. New instances use The Red Leap when the responsive image field is empty, Detail 55, Sky Edge 55, Pinned Scroll, Progress 0%, Distance 200vh, Ink #ADADAD, Paper #FFFFFF, Line 1.15px, Guides on, Padding 64px and Labels off. The responsive image control has no native defaultValue. Framer compiled cleanly and read back the defaults. Preserved all existing example settings including 24px padding on the six examples. Local Chrome verified a fresh render, playback and overrides. The fallback asset URL returned HTTP 200. Unpublished.

## 2026-12-28 — Scroll Focus

- Request — Study references and reproduce the supplied image scroll effect on a new Code Component Lab page.
- Route — Website_Lab, official Framer MCP, design-taste, framer-components and framer-qa.
- Actions — Created the draft /scroll-focus first, then added ScrollParallax and EdgeFocus. Three project photographs have editable captions and a shared bottom blur.
- Verification — Clean component builds, matching source readback and Desktop, Tablet and Phone screenshots. Local Chrome confirmed reverse scrolling, crop coverage, fixed blur falloff and reduced motion across widths from 320 to 1512px.
- Outcome — Partial verification. Native Canvas synced, but native Preview playback was not observed. Unpublished.

## 2026-12-28 — Edge Focus

- Request — Give Edge Focus its own page and add Smooth Scroll.
- Route — Website_Lab, official Framer MCP, framer-layout-responsive and targeted framer-qa.
- Actions — Added /edge-focus with four editable images, captions, a fixed bottom Edge Focus layer and the existing Lenis component at intensity 12. Kept the gallery fluid with no parallax.
- Verification — Read back both components and inspected Desktop, Tablet and Phone screenshots. Offline Chrome tested forward and reverse wheel input, end clearance and overflow at five widths from 320 to 1512px. Pixel comparison verified the progressive blur. The demo disables smoothing for reduced motion.
- Outcome — Draft, unpublished. Native Preview playback unconfirmed. The gallery intentionally follows viewport width despite the generic max-width suggestion.
- Strong blur correction — The user spotted a band at 24px and requested material studies. After reviewing Apple scroll edges, Josh Comeau’s frosted glass and Igor Reif’s Gradient Depth Blur, framer-components and framer-qa updated and checked the shared export through official MCP. Earlier blur passes now stay visible at high strength. Natural preserves the original through 8px. Frost, Smoke and Tint are optional. Framer compiled without diagnostics and readback matched across both pages and three breakpoints. Local Chrome showed no stripe contrast rebound at 24px, identical 8px photo renders and successful scroll tests at five widths. Native Desktop Preview opened but screenshot access timed out, leaving playback unverified. Unpublished.
- Low blur correction — The original masks retained through 8px let detail return near the edge at 5px. Extended cumulative blur across the range and widened the weaker ramps. Framer MCP compiled the shared component without diagnostics and confirmed identical instance settings on both pages at all three breakpoints. At 5px, peak stripe contrast rebound fell from 40 to 1 level in local Chrome at 1× and 2×. The 12, 16 and 24px gallery crops matched the previous version exactly. Native playback unverified. Unpublished.

## 2026-12-28 — Combined Home and responsive pages

- Request — Keep a dedicated page per component, combine the examples on Home, align page padding with Draft Reveal and maintain one Smooth Scroll layer per page.
- Route — Official Framer MCP, responsive layout and targeted QA, then local project records.
- Actions — Added Tablet and Phone to Draft Reveal. Aligned all four page roots, removed redundant gallery padding and kept Lenis out of Stack spacing. Reused the three exports on Home and scoped the sticky bottom blur to Edge Focus. Preserved the dedicated examples.
- Verification — Framer readback matched all 12 layouts and the Home gallery content and order. Four Phone renders reviewed. A local Chrome reconstruction passed at 320, 390, 810, 1200 and 1440 px with wheel input, pinning, reversed parallax, section blur limits and 256 px bottom clearance.
- Outcome — Partial. Native Preview playback and Desktop and Tablet visual review remain unconfirmed. No publication.

## 2026-12-28 — Native image sizing

- Request — Make Draft Reveal and Scroll Parallax behave like editable Framer images inside Stacks. Record how to prevent the same failures.
- Route — Framer auto-sizing, Stack and responsive image references, official Framer MCP, component repair and targeted QA.
- Findings — The original 1136 px Draft Reveal layer displayed about 668 px of artwork because Fit was capped by an old height plus internal insets. Scroll Parallax relied on an absolute child and collapsed in a local Fit-height case.
- Changes — Both existing exports honor assigned dimensions, derive Fit from the source ratio and expose Image Fit. Drafting guides extend independently of the photograph. Scroll Parallax has an in-flow size and bounded motion.
- Verification — Clean builds, matching source readback, 39 instances checked, and six Home Canvas screenshots across three breakpoints. Local Chrome passed 30 sizing cases, five pin and reversal cases, responsive resizing, keyboard, hover, reduced motion and parallax checks.
- Outcome — Native Preview playback and touch unverified. Unpublished.

## 2026-12-28 — Component page headings

- Request — Apply the owner’s date and code type to the three dedicated demos and retain the pattern in the Lab page rules.
- Route — Official Framer MCP on main, shared component instance and breakpoint checks, then local maintenance.
- Change — Replaced the standalone Scroll Parallax heading with Heading w Line. Connected the Phone labels to Date and Title 2. Draft Reveal and Scroll Focus already had the correct values. Home remained separate.
- Evidence — Read back the bindings, one instance per dedicated breakpoint and the original following content. Reviewed nine Canvas heading screenshots at 1200, 810 and 390 px. All display Dec 28, 2026 and React. No Preview or publication.
- Follow-up — Verified the live TSX and updated Title 2 for each technique. Draft Reveal uses React + Canvas 2D, Scroll Parallax uses React + CSS transforms and Scroll Focus uses React + CSS backdrop filters. Nine new Canvas screenshots confirmed the longer labels fit. Home, dates and titles stayed unchanged.
- Formatting follow-up — Matched the owner’s Code Type field and React Canvas2D example. Applied React CSSTransforms and React CSSBackdropFilters to the remaining headings. Verified one space between labels and none inside each label on all nine Canvas headings.

## 2026-12-29 — Hover Index

- Request — Recreate the recording’s moving row highlight in Code Component Lab. Retain horizontal rules and omit the vertical grid.
- Route — Official Framer MCP via Codex on main, framer-components and framer-qa.
- Actions — Added a shared HoverIndex export, a dedicated draft and a third Home example. Left sample destinations empty.
- Verification — Clean code diagnostics, matching source checksum, six Canvas screenshots and movement in native Framer desktop Preview. Local Chrome checked cross-column travel, exit, responsive layout, reduced motion, keyboard and touch with test links.
- Outcome — Installed and unpublished. Home playback, additional native Preview sizes and physical devices remain unverified.

## 2026-12-29 — Orbit Gallery

- Request — Build the recording’s draggable 360° project gallery as a Framer Code Component.
- Route — Code Component Lab on main through official hosted Framer MCP via Codex, framer-components and framer-qa.
- Actions — Added one shared export, a dedicated draft and the fourth Home example. Both have 15 editable Demo entries. Preserved concurrent layout edits, including the full-height dedicated instance and shared Home heading.
- Verification — Framer compiled cleanly, source matched, six breakpoint instances retained media and alt text. Reviewed Canvas layouts and the revised Phone composition. Local Chrome tested sizing, focus, navigation, touch emulation, reduced motion and scroll-to-open. Isolating the card layer fixed intercepted panel clicks.
- Outcome — Installed and unpublished. Native Preview playback and physical devices remain unverified.

- Follow-up — Matched the wider camera motion and looser placement in the second recording. Added five adjustable controls, an independent wireframe and animated filters for both views. Preserved live sizing and fit overrides. Only the shared TSX changed in Framer.
- Follow-up verification — Clean compilation, matching local and live source, 22 controls and six Canvas screenshots. The 15 Demo entries and their alt values were unchanged in both placements. Local Chrome checks covered 320 through 1440 px, rapid changes, reduced motion, vertical limits and cleanup. Native Preview playback remains unverified. No publication performed.

## 2026-12-29 — Hover Index typography

- Request — Explore linking font settings to Framer text styles. The owner then asked to remove the added Title Style and Label Style controls.
- Route — Official Framer MCP via Codex on main, framer-components and framer-qa.
- Actions — Removed both connectors, the style reader and all temporary samples. Kept the extended Title Font and Label Font controls.
- Verification — Clean compilation, matching local and live source, 16 controls and six breakpoint readbacks. The dedicated page starts at 01 and Home at 02.
- Outcome — Unpublished. Native Preview was not repeated for this change.

## 2026-12-29 — Lab settings help text

- Request — Remove existing help text beneath settings across the Lab and synchronize the repository.
- Route — Code Component Lab maintenance, official Framer MCP via Codex on main, framer-components and framer-qa.
- Actions — Removed the Show in Canvas hint from Edge Focus and the World Size, Field of View and Up / Down hints from Orbit Gallery. Synchronized both TSX working copies. Draft Reveal, Scroll Parallax and Hover Index already had no hints.
- Verification — Both edits compiled without diagnostics. The saved property control blocks for all five exports matched the working copies exactly. All 62 top-level controls remained. At 1200, 810 and 390 px, the same 54 instance readbacks retained their dimensions and control values, including the two 15-entry project lists. Home order and global placement matched the index.
- Outcome — Passed source and property checks. No visual inspection of the settings panel or Preview playback. Runtime code was unchanged. Unpublished.

## 2026-12-29 — Orbit Gallery auto rotation

- Request — Add automatic motion, a toggle and continuous 360° and Grid transitions.
- Route — Official Framer MCP via Codex on main, framer-components and framer-qa.
- Actions — Extended the shared OrbitGallery export with Auto Rotate, Rotate Speed, Switch Time and visitor Play/Pause. Matched the curved cards to measured grid faces and reversed the same animation on a second switch.
- Verification — Clean compile and exact source match. Six placement checks and screenshots at 1200 / 810 / 390 px confirmed the control and preserved content on both pages. Local Chrome checked motion, interruption, position and scroll retention, reduced motion, static rendering, offscreen pause, focus, keyboard and touch emulation.
- Outcome — Saved and unpublished. Native desktop Preview showed the previous controls after reload. A second live read confirmed all six updated placements. Verify playback in a synchronized Preview and check header clearance on Home.

## 2026-12-29 — Orbit Gallery column layout

- Request — Keep automatic rotation running on hover, shorten the restart delay, fill columns with naturally sized photos and preserve the wireframe beside fitted images.
- Route — Official Framer MCP via Codex on main, framer-components and framer-qa.
- Actions — Removed hover cooldown, blended rotation with drag inertia, made the Fit gutters transparent and stacked Grid cards per column. Adjusted view transitions for changing aspect ratios.
- Verification — Clean compile, exact source match and six unchanged placement readbacks on both pages. Six static Canvas captures included the line reaching both sides of The Spiral in the dedicated Desktop view. Local Chrome reproduced the defects and verified motion, portrait line coverage, aspect ratios, column gaps and reversal. The old tablet test tracked a now offscreen item. The revised test measures every visible landing rectangle.
- Outcome — Saved and unpublished. Native desktop Preview was unavailable for playback verification.

## 2026-12-31 — Particle Logo

- Request — Recreate only the interactive particle mark from a supplied recording after studying examples.
- Route — Code Component Lab, official Framer MCP through Codex on main, design-taste, framer-components and framer-qa.
- Actions — Added one shared WebGL logo, the dedicated page and an inline Home section. Preserved existing sections and reconciled the old Home blur link with its current gallery.
- Verification — Clean compile, exact local source match and nine controls. Reviewed both placements, headings, gutters, one Lenis per page and six Canvas images at 1200 / 810 / 390 px. The dedicated desktop Preview at 1200 × 750 showed the bright cloud changing shape. Local Chrome verified pull, reversal, return, emulated touch and release, static and reduced motion, and six sizing combinations per width at 320 / 390 / 810 / 1200 / 1440 px.
- Outcome — Saved and unpublished. Native Home, Tablet and Phone playback and physical touch remain untested.

- Follow-up — Add an SVG file control to the existing interactive logo. Updated the shared export with Logo, conditional Mask and automatic fitting. Preserved the dedicated Pull 0.55 setting and Home Pull 1.
- Verification — Clean compile, exact source match and 11 controls. An SVG rendered in three dedicated Canvas sizes. After clearing it, verified all six original placements. Chrome covered SVG and Ken Studio PNG interaction, touch emulation and reduced motion. The native editor showed the original mark during testing. Native picker and custom-logo playback remain unverified. Saved on main and unpublished.

- Follow-up — Keep Attract and introduce Repel. Review the recording for white grain movement and the way the cloud releases. On main through official MCP, updated the shared renderer and controls, removed timed brightness pulses and tuned pressure and release against the reference. Preserved the owner's current Attract settings, original Home mark and dedicated Ken Studio banner.
- Verification — Clean compile, exact source match and 12 controls. Verified six Canvas placements at 1200 / 810 / 390 px. Local Chrome covered both modes, SVG, banner, emulated touch and reduced motion. Checked steady idle colors across 90 frames and simulated sweeps at 30 / 60 / 120 fps. Native playback of the revision and physical touch remain unverified. Saved and unpublished.

- Follow-up — Match uploaded logo colors and separate grain speed from whole-logo movement. Updated the shared export through official MCP on main with Match Colors, Particle Speed, Float and Float Speed. Preserved existing settings.
- Verification — Exact source match, clean compile and 16 controls. Six Canvas checks at 1200 / 810 / 390 px confirmed the black and blue Ken Studio banner and the original Home colors. Local Chrome covered SVG and PNG sampling, manual palette, independent speed changes, Repel and Attract with idle movement paused, and reduced motion. Native playback and physical touch remain unverified. Unpublished.

- Task reference: Particle Logo on Dec 31, including upload, modes, motion, color matching and speed controls.

## 2027-01-01 — Edge Focus radius

- Task reference: Code Component Lab, Edge Focus radius control.
- Request — Add a radius setting to the shared blur.
- Route — Website_Lab, official Framer MCP on main, framer-components and targeted QA.
- Actions — Added native uniform and per-corner Radius to EdgeFocus.tsx with a 0px default. Clip the blur and all material layers together.
- Verification — Clean compile, exact source readback and preserved settings on Home and /edge-focus at 1200 / 810 / 390 px. Local Chrome covered all materials on both edges, unchanged pixels at 0px, and fixed and sticky sizing across five widths.
- Outcome — Saved and unpublished. Native panel and Preview were not inspected.

## 2027-01-01 — Scroll Parallax radius

- Task reference: Code Component Lab, Scroll Parallax radius control.
- Request — Add the same Radius setting as Edge Focus.
- Route — Website_Lab, official Framer MCP on main, framer-components and targeted QA.
- Actions — Added native uniform and per-corner Radius to ScrollParallax.tsx. Fill clips the viewport and Fit rounds the visible photo. Both default to 0px.
- Verification — Clean compile and exact source match. Preserved settings across 15 placements on Home and /scroll-parallax at 1200 / 810 / 390 px. Reviewed dedicated Canvas screenshots. Chrome covered both image modes, portrait and landscape, scroll reversal, unchanged 0px pixels, reduced motion and sizing.
- Outcome — Saved and unpublished. Native Preview and panel interaction remain untested.
