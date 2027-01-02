# Therapy

## 2026-12-29 Hero loader

- Task reference: Kitewell Therapy · Home · `Content_Library/Templates/Therapy/PROJECT.md`
- Request: Preserve the paint spread, remove negative phrases and make the thread unravel naturally in a nonlinear autoplay hero.
- Route selected: Therapy → Framer main → framer-components → rope motion references → local playback and Framer QA.
- Actions: Created KitewellLoader and placed Hero Loader on Home with inherited Tablet and Phone layouts. Added controls for playback, copy and artwork.
- Verification: Checked local autoplay, reduced motion and widths from 320 to 1920 px. Verified Framer source readback, empty compiler diagnostics and final Desktop, Tablet and Phone renders. Native Preview opened but its playback was not observed.
- Outcome: Partial — implemented and unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None
- Follow-up correction: Removed the logo, added uneven pulls and a centered percentage, and delayed the final pull until page load and font readiness. Local Chrome held near 85% on a delayed load and reached 100% after readiness. Fast load and reduced motion passed. Framer compiled cleanly, saved source matched, and all three final breakpoint renders were checked. Native Preview playback remains unverified.
- Follow-up correction: Added a nonlinear paint surge with staggered edges and a soft finish. Local Chrome animation checks, delayed loading and reduced motion passed. Sampled final paint paths matched at 390, 810 and 1200 px. Framer compiled without diagnostics and Home source and instance readback matched. Native Preview playback remains unverified.
- Follow-up correction: Interpolated rope simulation frames, reused the grain tile and stopped painting the settled background. Added separate easing sliders and a configurable title pop. Applied Lilita One and Nunito Bold using the native Google font selectors after plain names gave a thin fallback. Clean compile, exact code readback and three breakpoint setting checks. Local Chrome verified all four effects, timing, reduced motion and five widths. Local 95th percentile frame callback time fell from 3.9 ms to 2.6 ms in one comparison. The reported stutter was not reproduced. Native Preview playback remains unverified.
- Follow-up correction: Preserved the selected Rise effect and replaced its short fade with an upward entrance clipped to the moving paint. After a phone-sized trial showed a frame gap, moved the lifts to browser animations. The final local Chrome runs at 1440 and 390 px measured 100 ms between lines and a centered finish. Reduced motion passed at five widths. Framer compiled cleanly and the source and three breakpoint settings matched. Native Preview playback remains unverified.
- Follow-up correction: Replaced the staged paint swell with five quick overlapping releases and a damped finish. Cached brush profiles and tied the counter fade to the approaching edge. Final paint paths matched at three widths. Verified the compiled source and three Framer instances. Local Chrome preserved the heading stagger and reduced motion. The last desktop run had one 33 ms paint frame interval. Phone intervals stayed near 17 ms. Native Preview playback remains unverified.
- Follow-up: Retained Nunito Bold under Percent font and added Percent size (8–64 px, default 14 px). Compiler diagnostics were empty. Read back both controls at all three breakpoints. Local Chrome verified heading independence at 8, 14, 32 and 64 px.
- Follow-up correction: Smoothed the thread release using staggered pulls, bending resistance and a damped ripple. Preserved the initial tangle and confirmed alignment with the painted edge at six widths with Thread ease set to 0%, 48% and 100%. Chrome checks passed on desktop, phone, delayed tablet and reduced motion. Framer diagnostics were empty and source and breakpoint settings matched. Native Preview playback remains unverified.

## 2027-01-01 — Scroll paint

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Extend the bottom paint into the white section as the visitor scrolls.
- Route selected: Kitewell Therapy → official Framer MCP on main → framer-components → code component sizing → targeted QA.
- Actions: Added independent lower contours, Scroll spread and Scroll range. Enabled visible overflow, kept the menu above the paint and changed the fixed 1200 px instance to Fill.
- Verification: No compiler diagnostics. Read back matching source, 36% spread, 68% range and full width on Desktop, Tablet and Phone. Local Chrome at 1200 × 800, 810 × 900 and 390 × 844 showed the advancing edge, full return and stationary reduced motion. Native Preview playback was unavailable for observation.
- Outcome: Partial — implemented and unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None
- Follow-up: Added Color spacing to Hero Loader. Framer compiled without diagnostics and the saved source matched. Desktop, Tablet and Phone retained 65% spread and 100% range with spacing at 100%. At 390, 810 and 1200 px, local Chrome showed increasing band widths at 0%, 50%, 100%, 150% and 200% while the paint perimeter stayed fixed. Native Preview playback remains unverified.
- Follow-up: Added Gold, Rose, Coral, Mint and Blue under Color offsets. Read back 65% spread, 100% range, 200% spacing and zero offsets on all three breakpoints. Framer compiled cleanly and the source matched. Local Chrome verified each control and reset at 390, 810 and 1200 px with a consistent canvas rendering mode. Replaced the Menu logo with a 575 × 139 SVG using Lilita One outlines and the existing smiling K. Verified the logo reference on D1, D0, Tablet and Phone. Native Preview playback remains unverified.
- Follow-up: At Blue +100% the former interpolation flattened the lower edge and the fill could leave notches in the mask. The extended contour now uses fixed brush detail, with gentler variation on narrow screens. Framer compiled without diagnostics. Source and settings matched on all three breakpoints. Local Chrome at 390, 810 and 1200 px showed the curved edge, matching contours after a return scroll and a stationary reduced motion state. Native Preview playback remains unverified.

## 2027-01-01 — Word Pop

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Match the recorded spring entrance word by word and provide a title size control.
- Route selected: Kitewell Therapy → official Framer MCP → framer-components → hero sizing and motion → local Chrome and Framer readback.
- Actions: Added centered full-opacity scale animation, Word stagger, Spring and Title size. Activated Word Pop and retained the existing hero controls and overrides.
- Verification: Final Framer compile clean, source identical, all three instances set to Words. Checked stagger, peak scale, settled lettering, 38 px sizing, 230 px fitting and reduced motion in local Chrome at 390, 810 and 1200 px.
- Outcome: Partial — implemented and unpublished. Native Preview playback remains unverified.
- Later-discovered issue: The first local preview showed adjacent words touching at peak scale.
- Correction: Increased spacing for Word Pop and verified positive horizontal gaps throughout the sampled spring.
- Workflow candidate: None

## 2027-01-01 — Title parallax

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Adjust title speed during scrolling, with faster movement selected.
- Route selected: Kitewell Therapy → official Framer MCP → framer-components → targeted QA.
- Actions: Added Title parallax from −60% to +60%, default +30%. The whole heading moves independently of the word spring and paint.
- Verification: Clean Framer compile and exact source readback. Confirmed +30% on Desktop, Tablet and Phone. Local Chrome at 390, 810 and 1200 px verified 130 px of travel for 100 px of scrolling during and after Word Pop, both extremes, zero and reversal. Verified reduced motion on Phone.
- Outcome: Partial — implemented and unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

## 2027-01-01 — Service preview

- Task reference: Kitewell Therapy · /code-lab · Service Preview
- Request: Match the reference image spring across service rows with optional blur.
- Route selected: Kitewell Therapy → official Framer MCP → framer-components → framer-qa.
- Actions: Added one page-local layer with three project photos, continuous pointer tracking, tilt, crossfade, adjustable blur and inactive row dimming. Preserved native rows and dividers.
- Verification: Clean compile, exact source readback, one instance on /code-lab and identical resting screenshots. Native Framer Preview verified a 332 px overlay over three 108 px rows and four 2 px rules, all three photo switches, reversal, settling and exit. Local Chrome tested 810, 1200 and 1440 px, blur off, Escape, reduced motion and simulated touch at 390 px.
- Outcome: Pass for the requested draft interaction. Unpublished. Physical touch was not tested.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Service preview pop

- Task reference: Kitewell Therapy · /code-lab · Service Preview follow-up
- Request: Add a bouncier row spring and optional first-hover pop matching the supplied settings. Pop away on exit too.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Added Effect with Pop, Fade and None. Set Pop and 56% Bounce. Kept Blur off and preserved the native rows and image controls. Scale uses 400 stiffness, 20 damping and 1.2 mass. Row changes retain velocity and blend images without restarting the pop.
- Verification: Clean compile and exact saved source. Native Preview showed full-opacity entry, row changes, a slight outward lift and shrink to zero. Local Chrome measured 8.7 px overshoot per 110 px step and continuous re-entry from 49% scale. Tested all three modes, blur, Escape, reduced motion and simulated touch.
- Outcome: Pass for the requested draft motion. Unpublished.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Hover Preview row detection

- Task reference: Kitewell Therapy · /code-lab · Hover Preview
- Request: Give the add-on a general name and automatically detect rows with editable photos.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Renamed the component and layer in place, retaining the original source path and default export identity. Replaced three equal zones with measured row bounds and an ordered Photos array. Gave the duplicate fourth row an independent copy of the third photo.
- Verification: Clean compile and exact source readback. Verified four photo entries, preserved motion controls, rows and dividers. In native Preview each of four rows activated its own photo, including both sides of the last divider. Verified exit. Local Chrome covered three to five rows, unequal heights, gaps, hidden and removed rows, new image assignment, fallback, Pop, reduced motion and simulated touch.
- Outcome: Pass on the unpublished draft. Row bounds sync automatically. Photos are assigned by position.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Paint Flood

- Task reference: Kitewell Therapy · /code-lab · Paint Flood
- Request: Fill the screen with separate colors from the top, with adjustable spacing and direction.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Placed a 100vh section before the existing services card. Linked five shared colors. Added Direction, Color gap, Duration, Grain and Canvas frame.
- Verification: Clean Framer compile, exact saved source and Canvas screenshot. Confirmed native controls. Local Chrome verified all four directions, five spacing values, full coverage at five widths and reduced motion.
- Outcome: Partial — draft saved and unpublished. Native Preview playback was not observed while the owner was editing settings.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Paint Flood menu variants

- Task reference: Kitewell Therapy · Menu · Paint Flood
- Request: Add Filled and Unfilled choices for the expanded and collapsed menu.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Added Variant, clipped the grain to the paint and made each band reversible. Kept Filled as the default. Set the D0 paint layer to visible, pointer-transparent and Unfilled.
- Verification: Framer compilation, exact source and variant readback, and D1 and D0 Canvas screenshots. Local Chrome checked toggling, mid-motion reversal, all four directions, transparent pixels, phone size and reduced motion.
- Outcome: Partial — draft saved. Native Framer Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

- Later-discovered issue: The creator found the upward reversal unnatural when closing Menu.
- Correction: On Jan 1, updated Paint Flood to continue in its original direction when closing. Verified clean Framer compilation and matching source. Local Chrome verified the trailing edge, four directions, interruption, transparent completion and reduced motion. Native Preview playback remains unverified.

### 2027-01-01 — Menu hover and restart

- Task reference: Kitewell Therapy · Menu · Paint Flood and Hover Preview
- Request: Prevent service photos appearing over the menu, speed up closing and restart from the top when interrupted.
- Route selected: Video review → official Framer MCP → framer-components → framer-qa.
- Actions: Dismiss and suppress covered previews during menu motion. Added Exit duration and retained the opening duration. Start a new incoming wave while the old paint finishes leaving.
- Verification: Both Framer files compiled and matched local source. Checked the new 0.4 s control across menu variants. Local Chrome checked active and suppressed hover, restored hover, 1.1 s exit, three rapid reopenings, transparency, reduced motion and phone size.
- Outcome: Partial — draft saved and unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

- Later-discovered issue: The pointer target check could suppress Hover Preview under a transparent wrapper after closing the menu.

### 2027-01-01 — Folded menu hover repair

- Task reference: Kitewell Therapy · Home and /code-lab · Hover Preview
- Request: Diagnose missing hover after the menu fix.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Removed the generic pointer target check. Only visible active paint over the pointer suppresses the preview.
- Verification: Reproduced locally with a transparent overlay. Retested three rows with the wrapper, a hidden paint copy, open and closing states, rapid toggles and reduced motion. Verified clean Framer compile and matching source.
- Outcome: Partial — saved in draft. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Blue offset reach

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Increase visible separation between Blue 0% and +100% while keeping paper visible.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Extended the outer blue contour and allocated extra canvas for positive offsets. Kept inner stroke travel and all instance settings unchanged.
- Verification: Local Chrome measured 185 px more reach from 0% to +100% on desktop, 188 px on tablet and 200 px on phone. Checked reverse scrolling and reduced motion. Framer returned no diagnostics and saved source matched.
- Outcome: Partial — saved in draft. Native Preview scrolling remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Page plan

- Task reference: Kitewell Therapy · Site structure and Menu
- Request: Remove Journal and plan every remaining page around Client Stories.
- Route selected: Official Framer MCP → framer-components and the local site plan workflow.
- Actions: Replaced the Journal label in the shared About group. Updated the existing Kitewell draw.io tab, PNG and plans for seven main pages, one service layout and two utility pages.
- Verification: Framer main had only Home and /code-lab and no CMS collections. Read back Client Stories on D1, D0, Tablet and Phone. Checked the exported diagram and preserved the other four tabs.
- Outcome: Complete for planning and menu copy. The draft is unpublished. The /stories destination still needs building and linking.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Spring button

- Task reference: Kitewell Therapy · /code-lab · Spring Button
- Request: Create a reusable button matching the recorded pill-to-circle interaction.
- Route selected: Video Understanding → official Framer MCP → framer-components.
- Actions: Added KitewellButton.tsx and one centered demo with the existing Nunito Bold selector. Left the original Home button in place.
- Verification: Clean compile, matching source and one saved demo with the expected controls. Local Chrome measured 164 × 48 px at rest, 164 × 164 px on hover and stationary text at four widths. Tested the expanded hit area, rapid reversal, touch emulation, keyboard, reduced motion, links and multiple instances.
- Outcome: Partial — draft saved and locally tested. Native Preview remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Paint spread edge

- Task reference: Kitewell Therapy · /code-lab · Paint Spread Edge
- Request: Replace a hard section boundary with single or overlapping paint, adjustable direction, distance and scroll spread.
- Route selected: Official Framer MCP → framer-components.
- Actions: Added the reusable PaintSpreadEdge.tsx component and two examples sharing a gold boundary. Blended grain into the base and kept decorative layers transparent to pointer input.
- Verification: No Framer diagnostics. Source matched the tested file. Verified both instances and the existing example order. Local Chrome checked four directions and two modes at five widths, distance and gap extremes, seams, transparency, reverse scroll, Canvas stills and reduced motion. Tested paired examples at two widths. Preserved the later Single grain setting of 0%.
- Outcome: Partial — saved to the unpublished draft and verified locally. Native Preview scrolling remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Menu pointer repair

- Task reference: Kitewell Therapy · Home · Menu
- Request: Restore Menu clicks while keeping the homepage button hover.
- Route selected: Official Framer MCP → framer-interactions.
- Actions: Preserved None on the fixed Home instance. Restored Auto on the tap frame and enabled the open navigation group and paint wrapper. Kept the folded group and paint wrapper on None.
- Verification: Checked all four menu variants and three Home breakpoints twice. Local Chrome reproduced the previous failure, then passed toggle, quick reopening, backdrop and button hover checks at 1200, 810 and 390 px using the saved pointer settings.
- Outcome: Partial — saved in the unpublished draft. Native Framer Preview stayed in the editor during testing.
- Later-discovered issue: None
- Correction: Pointer settings belong on the instance and descendants. The variant root rejected the setting.
- Workflow candidate: None

### 2027-01-01 — Loader scroll lock

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Keep scrolling from ending the intro early.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Removed scroll acceleration. Held page scrolling until the last title frame and released the lock on cleanup. Limited the wait for stalled resources to eight seconds.
- Verification: Framer returned no diagnostics. Read back the exact saved source and unchanged Home overrides on Desktop, Tablet and Phone. Local Chrome passed wheel, keyboard, touch, delayed and stalled fonts, reduced motion, static rendering, disabled autoplay and unmount checks.
- Outcome: Partial — saved on main, unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None

### 2027-01-01 — Paint scroll handoff

- Task reference: Kitewell Therapy · Home · Hero Loader
- Request: Block scrolling while the thread unravels and resume smoothly when paint spreads.
- Route selected: Official Framer MCP → framer-interactions → framer-qa.
- Actions: Linked scroll input and effects to the first paint frame. Removed the temporary overflow change and preserved scroll interpolation through the final word.
- Verification: Framer compiled cleanly. Saved source matched. Home loader and Smooth Scroll controls matched across all breakpoints. Local Chrome passed wheel, keyboard, touch, continuous scroll, delayed fonts, bypass and cleanup checks.
- Outcome: Partial — saved on main, unpublished. Native Preview playback remains unverified.
- Later-discovered issue: None
- Correction: The earlier version waited until the final word. The revised interaction unlocks as painting begins.
- Workflow candidate: None

### 2027-01-01 — Paint Wall

- Task reference: Kitewell Therapy · /code-lab · Paint Wall
- Request: Leave paint wherever the cursor hovers.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Created PaintWall.tsx and placed one full-width example with optional doodles below Paint Spread Edge. Kept Home unchanged.
- Verification: Framer compiled the file with no diagnostics. Verified matching source, instance controls and screenshot. Local Chrome passed hover, fast strokes, re-entry, keyboard palette choices, clear, resize, touch, static rendering and widths from 320 to 1440 px.
- Outcome: Partial — saved on main, unpublished. Native Preview interaction remains unverified.
- Later-discovered issue: None
- Correction: Keyboard color changes now start a fresh stroke. Framer rejected the explicit color array on insertion. The saved instance inherited the intended five colors from the export, confirmed in two reads and the rendered image.
- Workflow candidate: None

### 2027-01-01 — Paint Wall controls

- Task reference: Kitewell Therapy · /code-lab · Paint Wall
- Request: Fade strokes, adjust paper edges, draw beneath layers and add a press-only mode.
- Route selected: Official Framer MCP → framer-components → framer-qa.
- Actions: Extended PaintWall.tsx in place. Preserved the instance overrides and kept native links and buttons interactive.
- Verification: Framer reported no diagnostics. Checked source, all controls and the rendered paper. Tested a local absolute wall behind a text layer and button, separate fade ages, both drawing modes, touch, resize and seven edge options.
- Outcome: Partial — saved on main, unpublished. Only a relative Code Lab instance was present. Native Preview and the creator’s exact overlay remain unverified.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: None


### 2027-01-02 — Component text style detachment

- Task reference: Kitewell Therapy · Reusable components & Home Menu P0
- Request: Document Framer's component Text Style breakpoint bug in repository rules and detach Text Style presets inside all reusable components while matching the shared style's Desktop, Tablet and Phone sizes.
- Route selected: Official Framer MCP on main → framer-components → website-baseline component text contract → knowledge-maintenance → targeted QA.
- Actions: Clarified the shared component text contract in `website-baseline.md` and `framer-components/SKILL.md`. Detached `textStylePreset` across `Label 2`, `Menu`, `Footer`, `Card: Story`, `Row: Services` and `Row: Contact Step`; applied explicit Desktop, Tablet and Phone font sizes matching `Navigation`, `Label`, `Body` and `Heading 4`; added `Tablet` variants for `Row: Services` and `Row: Contact Step` and wired them on Home Tablet; adjusted `Menu` `P0` closed wrapper offset (`-660px`) and set `P0` card and `Paint Flood` pointer events to `none`. Kept page-level Text Styles outside components unchanged.
- Verification: Live readback confirmed zero remaining `textStylePreset` bindings inside all nine components and all variants, while Home page headings outside components retained their presets. Screenshots verified the visible `Menu` pill on Home Phone Hero and Phone Services, `32 px` Tablet and `24 px` Phone `Row: Services`, and `14 px` Phone `Footer`.
- Outcome: Pass for Canvas structure and rendered screenshots (changes saved on `main`, awaiting republish). Native Preview tap/scroll interaction on `P0` remains unverified.
- Later-discovered issue: `Row: Services` Phone initially kept a replica-level `textStylePreset` override after detaching on Primary; cleared directly on the Phone replica with `textStylePreset: null` and `fontSize: "24px"`.
- Correction: Applied in the same pass and confirmed via full-project component readback.
- Workflow candidate: Promoted into `website-baseline.md#component-text-contract-across-three-devices`, `website-baseline.md#3-style-system`, and `framer-components/SKILL.md` in `V3.0.3`.


### 2027-01-02 — Hover Preview published SSR fix

- Task reference: Kitewell Therapy · Home · `ServicePreview.tsx`
- Request: Diagnose why Hover Preview worked in Framer Preview but not on the published website in Safari, and repair it.
- Route selected: Published HTML/CSS inspection → official Framer MCP on main → `framer-components` → targeted readback.
- Actions: Updated `ServicePreview.tsx` to unwrap `.ssr-variant` (`display: contents`) wrappers when resolving the parent stack, collecting in-flow row elements, attaching `ResizeObserver` targets, and re-observing rows on `resize` (filtering out hidden breakpoint copies with `display: none` and `<= 8 px` dividers using `rect.height`).
- Verification: Framer compiled `ServicePreview.tsx` with zero diagnostics and exact readback of the patched lines. Live published Safari verification awaits republishing `main`.
- Outcome: Partial — fix saved on `main` and compiled cleanly; awaits republish and live Safari verification.
- Later-discovered issue: None
- Correction: None
- Workflow candidate: Code components traversing sibling rows in Framer stacks must unwrap `display: contents` (`.ssr-variant`) wrappers present in published builds.


### 2027-01-02 — Character Board

- Task reference: Kitewell Therapy · `/code-lab` · `CharacterBoard.tsx`
- Request: Recreate the interactive scattered/organized tactile stamp-board effect from the supplied reference video in Kitewell Therapy's style, replacing stamps with Kitewell characters, and place it on `/code-lab`.
- Route selected: Reference video review → official Framer MCP on `main` → `framer-components` → `website-baseline.md#code-component-sizing` → targeted Canvas readback and screenshot QA.
- Actions: Created `CharacterBoard.tsx` (`Character Board`) with warm paper surface, subtle sketchbook pattern options, Kitewell Navy/Gold `Organize` and `Shuffle` toolbar, pure gouache character silhouettes (no rectangular stamp frames or glossy shadows), pointer drag with velocity tilt and lifted silhouette shadow, soft collision nudging, throw momentum with wall bounce, tap spring hop, keyboard controls, reduced-motion support, and editable `Characters` array controls. Placed one full-width (`1fr × 680 px`) instance on `/code-lab` populated with six project-hosted Kitewell character assets (`Pogo`, `Otto`, `Momo`, `Fuzz`, `Cleo`, `Sun`) and project Navy/Gold tokens.
- Verification: Framer compiled `CharacterBoard.tsx` with zero diagnostics. First Canvas screenshot caught Framer's `ControlType.Array` stripping default `ResponsiveImage` objects and showing fallback circles; added per-item image fallback plus explicit project asset references on `/code-lab`. Second Canvas screenshot confirmed all six transparent gouache characters, balanced scattered placement, and toolbar rendering cleanly inside `/code-lab`. Native Preview drag/physics/organize/shuffle playback remains unverified.
- Outcome: Partial — saved on `main`, visually verified on Canvas, unpublished; native Preview interaction remains unverified.
- Later-discovered issue: None
- Correction: Replaced unpopulated default `ResponsiveImage` array values with explicit asset references on the `/code-lab` instance and a runtime fallback map inside `CharacterBoard.tsx`, confirmed via fresh Canvas screenshot.
- Follow-up: Removed the `Organize` / `Shuffle` toolbar (shuffle-only mode) and removed the floating character name pill on hover/grab while preserving the `/code-lab` instance's `grid` pattern, 6 character assets, and physics. Verified clean compile (`0` diagnostics) and fresh Canvas screenshot.
- Workflow candidate: None
