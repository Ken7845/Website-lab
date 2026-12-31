# Framer Image Processing and Visual Review

This workflow covers asset inventory, selection, reuse across pages, cropping, repair, upload, placement, and responsive checks for Framer websites. Start here even when selecting or reusing existing Canvas images. Working without local files does not exempt you from checking the narrative role of assets or controlling repetition. Protect visual quality, web performance, session stability, and the ability to resume after an interruption.

## 0. Highest Priority — Visual Budget and Stop Conditions

For an audit that forbids writes, keep all checkpoints and visual findings in temporary context. References below to saving Recovery apply when persistent updates are authorized.

Treat image viewing as a budgeted verification step. Avoid using it for routine exploration. Before the first visual call, write an `Image Review Plan` for this round covering the following.

- Exact number of assets or nodes.
- One question for each image to answer.
- Choice of contact sheet, target node screenshot, or interactive Preview.
- Maximum number of attempts and the structural fallback if they fail.

Apply these hard limits.

- View at most one contact sheet or at most three individual images per Part. Do not combine the two allowances.
- Inspect the same file, Framer screenshot URL, or unchanged visual state once per task. Record the source and finding in the authorized Recovery location or in temporary context for an audit that forbids writes.
- Allow at most two attempts per asset across local downloads, Framer screenshots, browser use, and visual tools combined. After two failures, stop visual inspection immediately and audit Fill, Rect, Style, Alt, Effect targets, and instance properties instead.
- Never cycle through fallbacks such as `curl → browser → screenshot → curl`. Allow only one clearly defined alternative.
- When the user specifies filenames, process only those files. Do not scan the entire directory looking for a potentially better image.
- Skip screenshots for Rename, text, link, Property, or other edits that leave the visual result unchanged.
- Complete and save structural work first. Visual verification may be marked `Blocked` separately and must not hold up unrelated work.

Stop conditions protect overall task completion. Reaching one is not itself a failure. End the current image review immediately if a visual tool returns no output, the CDN fails twice, a file remains dataless, a single output starts to grow excessively, or the review cannot answer its original question.

The visual budget limits call counts while retaining the obligation to verify visuals. A Section screenshot establishes only that Section's appearance. Page-level composition, colour rhythm, or cross-page similarity requires one efficient whole-page screenshot or a Desktop/Phone composite. If the visual evidence required by the contract is unavailable, mark Visual status `Blocked` or `Fix Required`. Structural fallback checks cannot establish aesthetic conclusions.

## Evidence selection

Choose the least evidence sufficient for each claim first, then allocate the visual budget. Do not inspect an unchanged state twice. An actual edit creates a new state that can be rechecked within the remaining budget. The budget belongs to the declared Part. Renaming it cannot reset the two-attempt limit for failed assets.

| Claim | Required evidence | Limits of the evidence |
|---|---|---|
| Rename / Link / nonvisual Property | Targeted values, counts, and valid destinations | No screenshot or site-wide Preview required |
| Static Section / Component composition | Readback of the affected owner + a bounded screenshot | A local screenshot cannot establish whole-page rhythm |
| Page rhythm / cross-page comparison | Efficient whole-page contact sheet or compiled representative Desktop/Phone view | Clean diagnostics or a single Section cannot earn a Visual Pass |
| Hover / Overlay / Cursor / Scroll | State graph readback + one actual necessary interaction path, or explicit user confirmation of that path | Settings cannot establish runtime behavior. Check touch/static behavior on Phone and exclude Hover |
| Keyboard / focus / form / navigation | Actual relevant runtime path with tested states and widths recorded | Paths that cannot be exercised remain Blocked |

The Agent completes necessary Preview checks available within the authorized scope. When a path is unavailable, the Agent may request focused user confirmation and must specify the unverified scope. Do not count the request itself as Pass. Actual observations confirmed by the user can provide evidence for the specified path, but cannot substitute for unobserved submission/service tests. If visual inspection fails, continue independent structural work and keep the required visual/runtime evidence Blocked.

Check the active Framer MCP tool descriptions for supported screenshot targets and outputs. Dated project records remain historical evidence.

## 1. Protect Originals

- Do not call visual inspection tools directly on multiple original-resolution images.
- Do not load multiple originals into context in the same round.
- Never overwrite original assets in `content-library`. Write compressed, sliced, cleaned, and generated results to a separate working directory.
- Before AI repair, retain the compressed editing input and version the outputs.
- Treat originals as sources of fact. Select web exports separately by default.

### 1.1 Confirm Files Are Locally Available Before Preview

A file can appear in a directory and `stat` can report its logical size even when the image data is unreadable. macOS / iCloud
may retain placeholder files flagged `compressed,dataless`. A decoder, `file`, image preview tool, or batch script
that encounters one may produce no output for a long time instead of reporting an immediate error.

Before preview, screen files without decoding their contents.

```text
1. List filenames and logical sizes.
2. Check flags using ls -lO@ or an equivalent method.
3. For locally available files, read pixel dimensions with a time limit per file.
4. Stop reading file contents when you encounter a dataless / offline / cloud-only file.
5. Download the original in Finder first, or explicitly skip it and record Missing / Blocked.
6. Include only confirmed local files with readable dimensions in contact sheets and individual checks.
```

Compressed file size does not establish the actual load on a visual tool. A 500KB WebP may still measure
`4644 × 3253`, or approximately 15MP when decoded. Consider all the following before direct inspection.

- Whether the file is actually available locally.
- Pixel dimensions of each image.
- Total pixel count of all images for this round.
- Decoded memory footprint as well as compressed size in KB / MB.

Ken Studio's 7 Painting WebP files measured only about 0.18–0.67MB each, yet totaled approximately 70MP
and occupied about 280MB when decoded as RGBA, excluding overhead from visual tools and context duplication. Avoid treating them as
“small files” suitable for direct inspection one by one in a single round. The verified safe path was to generate a roughly `948 × 834`,
74KB JPEG contact sheet and inspect only that sheet once.

The following are prohibited before completing this step.

- Running `file`, image dimension probes, or batch decoding directly against an entire unknown directory.
- Passing originals of unknown status directly to `view_image` or other visual inspection tools.
- Continuing to wait or resubmitting the same batch of reads merely because the tool did not immediately report an error.

In the Ken Studio retrospective of 2026-07-26, `images/works/shadow/shadow-8.JPG` carried the
`compressed,dataless` flag. An unbounded batch `file` read on the directory containing it kept returning no output.
Ken Studio-4 and Ken Studio-5 were both interrupted after reaching the image viewing stage. The file state is a verified
blocking risk. The chat history contains no explicit `view_image` error, so the visual tool cannot be recorded as
the sole root cause. The supported conclusion is that the unscreened asset read process lacked local availability checks, timeouts, and a fallback.

The task records further confirm the following.

- In Ken Studio-4, the browser screenshot call completed successfully in about 156ms. The task was marked
  `interrupted` later, with no screenshot or image tool error.
- Ken Studio-5 last reported “evaluating how to view the images” and was then marked `interrupted`.
  The record shows no actual `view_image` call and no returned error.
- The first rounds of the two tasks lasted about 649s and 612s respectively. Extensive reading of standards, Framer connection, canvas review, and
  image assessment all took place in the same round. This left the image stage as the last visible step, which cannot establish it as the sole root cause.

Distinguish the following cases in future diagnosis.

```text
Explicit tool error
≠ Task interruption at the image stage
≠ A read with no output caused by a cloud placeholder
≠ Decoding or context pressure from high-resolution assets
```

A further retrospective on 2026-07-30 found another chat stall near image review. Overlapping verification paths accounted for the waste, with no single image tool responsible. Confirmed contributing factors included the following.

- Repeated downloads and inspections of assets already identified by filename or stable URL.
- No advance division of responsibilities between whole-page screenshots, targeted node screenshots, browser screenshots, and local original inspection.
- Continued retries with different tools after temporary CDN / SSL failures.
- Repeating nearly Page-level visual reviews for every small edit.
- Combining image verification, rule reading, structural changes, and final QA in one long round.

Going forward, choose one visual evidence path first, then review according to risk. Do not add sources of evidence without limit in pursuit of greater certainty.

Before the first visual inspection, record the confirmed project and branch, completed reads, the exact visual target, and the fallback. Use the canonical Recovery owner when persistent updates are authorized. Keep an audit that forbids writes in temporary working context.

### 1.2 Framer Canvas screenshot workflow

Read the affected structure through MCP, then request a bounded screenshot if the active tools support the required page, node, or variant. If the tool returns an image, inspect it directly when it fits the visual budget. If it returns a URL, inspect one bounded temporary copy when permitted. Keep transient images outside the content library and avoid printing raw image bytes.

Scope section claims to the affected node or variant. Claims about whole-page rhythm require a bounded overview of the relevant breakpoint. If capture cannot provide the required evidence, record the visual limitation and continue with supported property, geometry, link, and effect checks. Use an authorized fallback only under the [Live Framer Canvas Gate](../../../AGENTS.md#live-framer-canvas-gate).

Ken Studio verified on 2026-07-27 that all three Footer Variants and the Home Creation node could be reviewed visually via
Framer on-demand screenshot → temporary JPEG → `node_repl.emitImage`,
without invoking `view_image` on any Painting original.

### 1.3 AURELIA 2026-08-04 — Consecutive Tall Full-Page Screenshots in Context

Task logs confirmed the interruption of AURELIA-1. Both original asset decoding failure and Framer write failure were ruled out.

- The post-Hero sequence `Vision → Chef → Space → Craft → Experience → Signature → Invitation`
  was written successfully to Desktop, Tablet, and Phone. Navbar anchor and Footer copy adjustments were also complete.
- Framer successfully generated two full-page on-demand screenshots covering Desktop and Phone.
- Both local `view_image(detail="high")` calls returned successfully without tool errors. The serialized visual outputs contained approximately
  108,644 and 63,720 characters respectively.
- After the second full-page image entered context, no further output appeared for about 5 minutes. The task was eventually marked
  `interrupted` manually. Reporting that “`view_image` returned an error” would be inaccurate. The same long round had loaded
  two detailed, tall full-page screenshots in succession on top of an already very long context, rendering visual reasoning unresponsive.

Even when compressed files of this type are small, page height can greatly inflate the total pixel count, Base64 transfer, and visual
context. Apply the following additional hard limits to future Framer page QA.

```text
Read back the structure and save a recovery checkpoint
→ Select only the single most important breakpoint for the current review
→ Choose a local crop or low-resolution full-page contact sheet according to the claim
→ Keep the preview's longest side ≤ 1200px, total pixels preferably ≤ 2MP, and file size ≤ 1MB
→ Make one visual inspection call at a time
→ Immediately overwrite the canonical Recovery record with the conclusion
→ Defer the next breakpoint to the next round or next visual Part
```

- Never invoke `view_image` consecutively on tall full-page Desktop and Phone screenshots, regardless of file size.
- Do not use `detail="high"` as the default final check for a tall Framer full-page screenshot. Downsize it first and crop it to
  the single bounded region needed for the current question.
- For responsive QA, first batch-check the node tree, Rect, text wrapping, Fill, Alt, links, and Effect properties.
  Use a visual tool to answer only one compositional question that structural data cannot resolve.
- When whole-page rhythm must be checked, first generate a low-resolution contact sheet or one Desktop/Phone composite.
  Plan applicable breakpoints according to the claim. Local screenshots cannot substitute for missing whole-page evidence.
- After a visual result returns, form a judgment and overwrite canonical Recovery before loading a second image.
- For long tasks whose writes are complete, mark `Visual QA incomplete` and hand off normally if visual verification exceeds budget.
  Do not let the last image prevent a task response for completed Framer changes.

## 2. Contact Sheets First

Start asset inventory by generating a contact sheet before inspecting individual images.

- Limit each asset's longest side to 1200px.
- Use JPEG quality of approximately 50–60%.
- Aim to keep each contact sheet within 1MB.
- View at most one contact sheet per round.
- Include sequence numbers or short filenames on the contact sheet so each source file can be located.
- Generate contact sheets only from files confirmed to be local. Exclude any dataless files first and flag them in the labels.
- Have visual tools inspect only the resulting small JPEG / PNG contact sheet. Do not inspect unknown originals or a group of WebPs directly.

Suggested categories follow.

- Hero / Exterior
- Food / Product
- Atmosphere / Interior
- Menu / Text Source
- Contact / Hours / Map
- Reviews / UI Screenshots
- Reject / Blurry / Duplicate

Only selected assets proceed to individual inspection, repair, and web export.

## 3. Four-in-One Images, Collages, and Batch Slicing

When a single source image combines multiple photos, take the following steps.

1. Read the pixel dimensions first and confirm the grid pattern.
2. Slice the entire batch with one script, keeping filenames in a stable order.
3. Generate a contact sheet of slices and check boundaries, duplicates, black borders, and misalignment.
4. Rework only problematic slices. Avoid repeated manual cropping of every image.
5. Generate web-sized versions before uploading and keep the source slices for recovery.

When the rules are clear, use one batch script to complete all slices. Avoid 20 separate tool calls.

## 4. Web Export Dimensions

- Choose output dimensions based on actual container and device pixel requirements. Avoid using the original resolution for every asset.
- Keep larger versions of Hero images, full-width images, and Gallery enlargements. Use smaller versions for card thumbnails.
- Prefer modern web formats. For compatibility, use reasonably compressed JPEG/PNG files.
- Before uploading, record the mapping between original files, web exports, and Framer placements.
- Never directly upload oversized screenshots that clearly exceed the container's needs.

### 4.1 Explicit User Requests for WebP, File Size Limits, and Removal of Old Formats

Activate this workflow only when the user explicitly specifies WebP, a per-file size limit, the replacement scope, or removal of old formats, individually or together. Never turn a project-specific value such as `500KB` into a default standard. Without deletion authorization, continue following the original protection rules in Section 1.

1. List the exact targets, check local file availability, and record the format, byte limit, and directory scope specified by the user. Confirm the external source directory and the project asset library separately.
2. Generate a matching `.webp` output for each target with the same stable, short base filename. You may reduce quality and pixel dimensions in stages while preserving enough clarity for the image's narrative role.
3. Treat an output as successful only after verifying all three conditions. The extension must be `.webp`, the decoder must report WebP, and the file size must stay within the user's limit. If any check fails, keep the old file, mark the failure, and do not proceed with deletion.
4. Only with explicit user authorization to delete may you remove an old JPG/PNG for that same target after its corresponding WebP passes all three checks. Never delete files outside this round's inventory, unverified outputs, or any other project assets.
5. When replacing assets in Framer, inventory and update all actual references, including static Fill, CMS image fields, page/Root social images, favicon, dark favicon, Apple icon, and any visible Logo explicitly requested by the user. Then use targeted readback to confirm these URLs point to WebP. Preserve existing Alt text or update it to a factual description.
6. In the project's current state, record the target directories, file counts, limits, verification method, deletion authorization, and remaining unreplaced references. Do not copy process logs into a second current state.

Summit Roofing on 2026-08-23 is the verified project-level source. The user requested conversion of all assets to WebP, a `500KB` maximum per image, and removal of old formats. The Desktop source directory and project asset library underwent separate byte and decoding checks, followed by targeted readback of static Framer images, CMS images, and site icons. This conditional workflow sets no default size or deletion rules for other projects.

## 5. First Principles of Cropping

Judge a crop by whether it preserves the essential visual information. Avoid mechanically requiring the entire image to remain visible.

First identify the subject the image conveys.

- Main dish and key accompaniments
- Building entrance and signage
- A person's action
- Spatial relationships
- Essential text

When the key information remains clear, use cover, detail enlargements, column spans, and a mix of landscape and portrait ratios to create rhythm.

Do not force cover if it would do any of the following.

- Cut through the main dish.
- Hide key accompaniments or product details.
- Disrupt relationships involving buildings, people, or space.
- Remove essential text.

In such cases, adjust the focal point, container ratio, or column span, or replace the asset.

“Preserving complete content” does not require a uniform ratio, `contain`, or uncropped display across all images. Gallery and homepage images should have rhythm, and every crop should be justifiable in terms of what information it retains.

### 5.1 Prioritize Image Content Integrity over Layout Convenience

Layout must respect image content. Before placing an image on a page, identify its narrative contribution. The container ratio, `cover` crop, and focal point must all serve that information. A uniform grid or visual neatness alone cannot justify them.

- If a crop removes so much of a person, main dish, hand gesture, spatial relationship, tool, service activity, or essential text that the original meaning is no longer legible, stop using that image in that position.
- When this risk arises, try these options in order. Adjust the focal point, use a container ratio closer to the source, display the original ratio or use `fit-image`, change the column span or reading order, or replace the asset with one that better serves the intended informational role.
- Never force important content into an unreadable crop for the sake of a fixed height, uniform card ratio, or purely compositional preference.
- Reassess every image placement on Desktop, Tablet, and Phone. Do not mechanically inherit Desktop crops and focal points on narrow screens.

### 5.2 Asset Selection and Repetition Control Across Pages

Before selecting images for a new page or Section, search the current project's `Content_Library/<project>/images/` for directories, filenames, existing placements, and corresponding narrative roles. Follow this file's local availability checks, visual budget, and contact sheet rules when selecting assets that best support the current section.

- Match the narrative function first, then consider color, proportion, and decorative qualities. Do not casually reuse images from other pages to fill space quickly.
- The same image may recur if it genuinely serves a different informational role and preserves the page's independent narrative. Otherwise, favor unused assets that better match the current content.
- Record the images, Alt text, and narrative purpose on the current page to prevent unintentional repetition across pages.
- Asset review must still follow this file's safeguards against stalls. Check local availability and dimensions first, then inspect a limited number of contact sheets or targeted individual images. Never read the whole image library without bounds to “find more images.”

For a new Page or substantial Section design work, establish a project-level Asset usage ledger before selecting images. PROJECT records only current assignments and actual usage. Do not duplicate this workflow there.

| Asset | Narrative qualities | Approved role | Current use | Reuse decision / reason | Crop / focal notes | Status |
|---|---|---|---|---|---|---|

- `Current use` must include the Page / Section where the asset is in use. “Uploaded” alone is insufficient.
- When reusing an image from a sibling page, explain how it serves a new informational role. “Already uploaded” and “faster” are insufficient reasons.
- Mark each assigned asset `Used`, `Reassigned — reason`, or `Blocked — reason`. Do not silently omit an asset and report completion.
- Compile only this round's selections into the Asset map in the Visual Direction Contract and link the PROJECT owner. Do not duplicate the full inventory.

## 6. Responsive Image Checks

Check Desktop, Tablet, and Phone separately.

- Desktop may use wide images, column spans, and more complex compositions.
- On Tablet, simplify column spans and recheck focal points.
- On Phone, usually switch to a single column or a simpler rhythm and reset heights and focal points.
- Do not copy Desktop fixed heights or multi-column crops directly to Phone.
- Prefer original ratios and `fit-image` for portfolio, photography, and case study covers. Reserve fixed-ratio cover for uniform card matrices.

## 7. Screenshot Cleanup and AI Enhancement

- Repair or regenerate images containing Google Maps publisher information, black blocks, corner buttons, bottom controls, or screenshot artifacts. Cropping to hide them is insufficient.
- Enhance blurry images only when the content is important and no alternative asset exists.
- After enhancement, check whether AI altered architecture, dishes, signage, text, or spatial structure.
- AI output cannot replace fact-checking, especially for menus, prices, signs, and addresses.

## 8. Menu and Text Screenshots

- Use menu screenshots as factual sources and provide a separate primary reading interface for the final site.
- Prefer OCR or manual proofreading to extract dish names, categories, descriptions, and prices, then lay them out as real text.
- Never guess at unconfirmed content. Omit it and flag it for verification.
- A notice that “prices and availability may change” cannot excuse transcription errors.

## 9. Image Structure in Framer

Use this recommended structure for image hover.

```text
Image Frame
└── Image Content
```

- The outer frame controls dimensions, corner radius, border, and `overflow: clip`.
- The inner image handles slight hover scaling.
- Do not scale the entire card, border, and layout container together.

Prefer a Lightbox Effect for simple Gallery enlargement. Do not create 20 Variants or Overlays for different photos. For the same structure with different photos, use an Image/Fill Property or replace Fill directly.

## 10. Alt Text

Make an explicit choice for every image.

- For informative images, provide brief, specific Alt Text relevant to the context.
- For decorative images, set Alt explicitly empty.

Never leave Alt undefined. Describe the information the image conveys without keyword stuffing or repeating the adjacent heading.

## 11. Batch Work and Reconnect Safeguards

Split Framer uploads, image generation, and large-scale asset processing into recoverable stages.

```text
Inventory assets
→ Process in batches
→ Place on Desktop
→ Adjust Tablet
→ Adjust Phone
→ Check Preview / Lightbox
```

At each stage, overwrite the following in the project's `RECOVERY.md` or the single Recovery section in PROJECT.

- Project and page paths.
- Confirmed Framer MCP project and branch.
- Processed assets and output paths.
- Uploaded content.
- Completed breakpoints.
- Outstanding items.

Follow these stability rules.

- Give temporary scripts clear names.
- Use one repeatable script for batch processing. Avoid relying on anonymous commands.
- Keep the confirmed MCP project and branch across batches. If the context is lost, reconfirm it and read back the affected scope before continuing.
- Do not upload or inspect large numbers of originals in a single call.
- Pass only one verified file per visual inspection. Prefer a contact sheet smaller than 1MB with a longest side of at most 1200px.
- For Framer Canvas, prefer precise node screenshots. Never print screenshot Buffers or reread originals for visual QA.
- Before the first visual inspection, check file flags, size, and decoding availability.
- Batch reads in an unknown directory must have per-file limits. Skip anomalous files so they cannot block the entire batch.
- After a long tool wait, first read the current state. Do not resubmit the same batch of writes.
- When a command produces no output, use the page tree, asset status, or Preview for readback. Command termination alone cannot establish success.
- When taking over an interrupted task, read the last successful state first. Avoid starting over.

### Fixed Fallback After Image Preview Failure

```text
Stop further previews
→ Record the last successful file and the suspected problem file
→ Check dataless / offline flags
→ Regenerate a smaller contact sheet from locally available assets
→ Retry the contact sheet at most once
→ If it still fails, complete structural review using filenames, dimensions, Framer node Fill, and existing screenshots
→ Mark the visual judgment Blocked and keep the rest of the Framer task moving
```

Image inspection is a substep with a fallback. Its failure must not stall an entire long task. If targeted Framer reads can still verify structure, copy, Styles,
Breakpoints, or Layer naming, continue that read-only work
without waiting for visual tools to recover before advancing the rest of the task.

## 12. Startup Checklist

- [ ] Original file locations are known and protected against overwriting.
- [ ] This round's assets have no remaining dataless / offline / cloud-only files. Problem files have been skipped or downloaded.
- [ ] A compressed contact sheet has been generated.
- [ ] Only one contact sheet needs inspection this round.
- [ ] The batch script and output directory are clearly defined.
- [ ] Cropping rules follow content requirements independently of any uniform grid.
- [ ] Usage has been planned for Desktop, Tablet, and Phone.
- [ ] The MCP project, branch, and canonical Recovery owner are recorded in one current checkpoint.
- [ ] Alt Text handling is included in this round.
