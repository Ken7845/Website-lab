# Template packaging

Use this workflow when preparing a Framer Marketplace template, auditing a package or resuming a release. Start at the [dispatcher](../../README.md#template-packaging). A page fix, ordinary site handoff or description-only request stays on its own route.

## Choose the scope

| Request | Work to perform |
|---|---|
| Audit or readiness check | Use `framer-qa` and report gaps. For “Is it ready for release?” assess available evidence and name missing checks. Run a final release audit or buyer trials only when explicitly delegated. Write a report only where requested. Leave the site and project records unchanged unless separately authorized. |
| Prepare the package | Produce the requested deliverables and synchronize the authorized project records. Include the [shared draw.io sitemap](#shared-drawio-sitemap) by default for full packaging. Continue independent work when evidence is missing. Follow explicit exclusions, including deferred copy. |
| Repair | Route each authorized defect through the [dispatcher](../../README.md#2-choose-one-primary-repo-skill). Recheck the edited properties and refresh affected text. Flag changed screenshot needs for the owner. |
| Publish or submit | Follow [authorization and task mode](change-control.md#authorization-and-task-mode). Verify the exact version, destination and approval separately for site publication and Marketplace submission. |

Apply the [authorization rules](change-control.md#authorization-and-task-mode) to each deliverable. Packaging alone grants no permission to change the site, remove drafts, incur charges, contact others or publish.

- **Preparation.** Prepare copy, naming changes, SEO values and guide content from approved sources. If the owner specifies local work only, stay offline. Label dated evidence and leave any Canvas-dependent verification open.
- **Live inspection.** Use the [Canvas gate](../../../AGENTS.md#live-framer-canvas-gate) for live reads, including the sitemap inventory for full packaging. Read-only comparison authorizes no site or record changes. For full preparation, use the verified inventory for the local map unless excluded.
- **Authorized draft changes.** Apply only delegated settings, copy, organization and guide changes. Check [batch targets and exclusions](../../README.md#bounded-implementation). Read back changed properties across pages, local components and breakpoints separately. Leave unaffected choices intact.
- **Handoff.** Follow [owner responsibilities](#owner-responsibilities). Keep release review, Marketplace submission and publication separate.

## Agent responsibilities

Use the rows below as completion criteria within the [chosen scope](#choose-the-scope). Without draft-edit authority, deliver proposed values or instructions and distinguish them from applied changes. Honor exclusions and narrow requests. For an authorized guide layout change, use [framer-layout-responsive](../../../.agents/skills/framer-layout-responsive/SKILL.md) for implementation and [framer-qa](../../../.agents/skills/framer-qa/SKILL.md) to verify the resulting guide. Verify the agent’s own work and keep owner duties separate. The project’s current Canvas governs implementation details. Label dated records when live access is unavailable. They cannot verify a Canvas-derived sitemap.

| Agent work | Evidence for completion |
|---|---|
| [Text SEO](preflight-audit.md#template-seo) | Read back site defaults, page overrides, CMS title and description variables, intended search visibility and affected headings. Check distinct records for missing values and duplication. Separate draft values from live output. |
| [Image alt text](preflight-audit.md#template-seo) | The agent writes, applies and verifies image alternatives as part of draft SEO. Check page images, component defaults and overrides, CMS fields and galleries. Preserve artwork, bindings and responsive inheritance. Record intentional decorative uses separately from missing text. |
| [Spelling and copy proof](preflight-audit.md#template-seo) | Proofread visitor copy, CMS samples, component labels and guide instructions. Fix clear spelling errors, preserve proper names and approved terms, and recheck affected variants. |
| [Stack and frame naming](../standards/layer-naming.md#packaging-review) | Check web pages, local components and nested Design Page layers separately. Apply [device names and numbered slots](../standards/layer-naming.md#device-and-slot-names) to breakpoints, repeated variants and replaceable image stacks. Verify every inherited label and local override, including hidden states. Preserve scroll IDs, bindings and state targets. |
| [Scroll Section naming](../standards/layer-naming.md#scroll-section-naming) | Check target names and IDs separately from ordinary layers. Verify each page’s anchor links, scroll effects and variant references across breakpoints. Record naming issues or the absence of targets. |
| [Styles, CMS and variable naming](../standards/layer-naming.md#styles-cms-and-variable-naming) | Check Text Style names, Color Style names, CMS collections, fields and items (titles and slugs), and Component Variable names (native Variables and React control titles) separately from layer names. Confirm clear buyer-facing names with no defaults, placeholders, duplicates or code-like abbreviations; preserve style/CMS bindings, published slugs, React prop keys and instance overrides. Record `N/A` when a template has no CMS collections. |
| [Component and style library organization](../standards/layer-naming.md#packaging-review) | Keep all component category folders inside one Assets folder named `Component`. Keep primary text styles in `Text` and primary color styles in `Color`. Preserve bindings, references, instances, exports, breakpoint variants and external-library folders (leave existing item names unchanged during a folder-only move; handle authorized renames under the naming rows above). Read back the nested folder coverage after moving references. |
| [Shared draw.io sitemap](#shared-drawio-sitemap) | For full packaging, reconcile the template tab with the current Canvas. Verify the saved map and preservation of every other tab. |
| [Home side cards](Template_Guides.md#home-side-cards) | Include Need Help? and More Templates in every template package. Match the current website and verify both links and their editor-only placement. |
| [Design Pages](Template_Guides.md) | Build the [five Design System boards](Template_Guides.md#design-system) with title-only headers, the current template’s styles and linked Canvas instances. Keep Getting Started separate for setup instructions and screenshot spaces. Verify both editor-only guides against [guide acceptance](Template_Guides.md#acceptance). |
| [Descriptions](../../../.agents/skills/project-description/SKILL.md) | Use approved priorities and proven features. Apply the [remix link delivery rule](../../../.agents/skills/project-description/SKILL.md#remix-link-delivery) to Stripe and Marketplace copy. Include a separate [payment confirmation](../../../.agents/skills/project-description/SKILL.md#stripe-payment-confirmation) under every Stripe section. Follow the [description format](../../../.agents/skills/project-description/SKILL.md#description-file-format) and reuse the opening Overview paragraph in the [Ken Studio introduction](../../../.agents/skills/project-description/SKILL.md#ken-studio-web-design-detail-page). Check requested channels, character limits, the support line and the [description file location](../../../.agents/skills/project-description/SKILL.md#description-file-location). Skip deferred copy. A separate copy request does not start a component release. |
| Draft settings, copy and links | Apply only authorized non-image settings. Compare saved values and effective targets to approved facts. Review visitor text and configured destinations for errors. Flag unknown inboxes or URLs. Do not guess, send forms or change a live service. |

Use the [example library](../../../Inspiration/portfolio/Template_Packaging_Examples.md) for patterns. An agent helping with packaging does not imply the [Agent Template designation](Template_Guides.md#optional-framer-agent-template).

## Shared draw.io sitemap

Full template packaging includes this local update unless excluded. For an offline-only package, leave the map unchanged and identify the missing live comparison. A request limited to a guide, naming, SEO, descriptions or another single deliverable does not trigger it. The sitemap step reads Canvas without editing it. For audits, compare and report gaps only. Verify preservation of unrelated tabs only when a before-and-after pair exists. A sitemap-only request can use these steps directly.

1. **Read the finished Canvas.** Complete the [Canvas gate](../../../AGENTS.md#live-framer-canvas-gate) before live work. After any authorized repairs, use fresh Framer MCP evidence from the confirmed project and branch. Reuse packaging reads for the Web Pages tree, paths, CMS templates and visible top-level sections in reading order. Check breakpoint overrides for unique sections. Use the actual Canvas over a planning map or marketing copy. With incomplete live evidence, keep the existing map intact, mark this row `Blocked` and continue independent work.
2. **Reduce to the site structure.** Use the template name at the center. Show each included web page once, including utility pages such as Privacy and 404 when present. Group subpages and CMS detail layouts under their actual parent. Show one layout per collection route, omit individual records and avoid guessing relationships. Use short section names. Collapse repeated items, shared navigation, footers and breakpoint copies. Exclude drafts, tests, retired routes, editor-only Design Pages, component canvases and off-page cards.
3. **Use one shared file.** Open the existing local `Content_Library/Ken_Studio/Sitemap/Sitemap.drawio` from the repository root. Match the recorded diagram ID first. If none is recorded, check the project name and known aliases. For a confirmed rename, rename the same tab. Treat a missing recorded ID or conflicting matches as ambiguous. Append one tab only when absent. Update the matching tab in place, preserving its ID, existing layout and manual notes where applicable. Leave an accurate tab unchanged. If the file is missing, invalid or the match is ambiguous, report the blocker instead of creating a replacement or duplicate.
4. **Match the existing diagrams.** Use native editable draw.io boxes and attached connectors. Follow the surrounding tabs’ dark blue project, blue pages, light blue subpages and compact gray section rows. Keep the map simple. No screenshots, descriptions, standalone project maps, permanent exports or new Framer pages.
5. **Verify the change.** Edit the draw.io XML locally. Stage changes temporarily, preserve every unrelated diagram byte for byte and keep the tab order and page count correct. Recheck the source before replacing it to avoid overwriting concurrent edits. Reopen the saved file and compare the target’s routes, hierarchy, section order and connector endpoints with the Canvas inventory. Check legibility using the draw.io CLI on a temporary one-tab preview or inspect the tab in draw.io. Discard temporary output. Report the shared file, tab, action (added, updated or unchanged), mapped page count and any gaps. When updating project records, reference that tab by name and ID.

## Owner responsibilities

The user owns the following work unless they explicitly reassign a specific task. Keep these responsibilities out of automatic agent follow-ups and completion gates.

- Interaction and device QA, including galleries, menus, keyboard, touch and reduced motion.
- Buyer experience, editing trials, guide walkthroughs, replacement tests and clean remixes.
- Final release audit, including performance, accessibility, licensing, dependencies, commercial terms and distribution.
- Standalone component packaging, installation, separate demos and release.
- Image selection, uploads, crops, replacements, guide screenshots, favicon, preview and social artwork. Alt text stays with the agent. The agent may prepare empty named frames and text instructions.
- Marketplace configuration, listing media, submission, pricing and publishing. Drafting text does not authorize posting it.

## Prepare the release

1. Read the manifest, current status and recovery pointer. Confirm the requested scope, audience, version and evidence before changing anything. Route an authorized repair through the dispatcher.
2. Apply the agent rows in scope. Finish the [shared sitemap](#shared-drawio-sitemap) after the page hierarchy and section names settle. Follow [evidence selection](image-workflow.md#evidence-selection) to verify the affected properties or design. Reuse current evidence. Record unexpected defects without expanding scope.
3. Keep the [website acceptance checks](../../checklist.md#website-done), [full preflight](preflight-audit.md), [Marketplace review](../standards/marketplace-guidelines.md#quality-review) and [release inventory](../standards/marketplace-guidelines.md#release-inventory) available to the owner. Use them as agent tasks only when explicitly delegated. Preserve the distinction between checking a configured target and testing a live journey.
4. For a separately delegated buyer test, use an authorized disposable remix. Check long titles, optional values, an added CMS record, the list and detail, mobile navigation and the main action. Image replacement requires its own delegation. For a delegated release audit, verify the matching preview, remix, rights, dependencies, support, pricing and terms. Recheck current platform instructions. Never infer publication approval.

## Record the outcome

For an audit, report only. For authorized updates, use the [current status owner](../../../Content_Library/README.md#current-state-contract). Keep one row per requested agent deliverable with its result, dated evidence and next step. Link the actual draft or source. Separate the owner handoff and retain known issues without assigning them back to the agent.

Use `Pass` for verified work, `Fix Required` for observed defects, `Blocked` for missing access or proof required for the requested action, `N/A` with a reason and `Deferred` by user direction. Label user responsibilities `Owner`. Exclude them from the agent result. Missing user screenshots do not block verified text and layout. A missing Canvas update still blocks a requested in-editor revision. Never turn package completion into a release or publication claim.

Only when authorized to update records, refresh the manifest's identity, sitemap and source links. Replace stale results, blockers and next action in Status. Synchronize the revision and active request in Recovery and link back to Status. Record only enduring approved choices in Decisions. Move valuable superseded evidence to History or retain its dated source link. Follow [observation closeout](../../../History/workflow-observations/README.md#closeout) for qualifying implementation work. A records-only pass needs no new construction log.

When something changes, refresh only dependent evidence. Recheck the shared tab when pages, CMS routes or section structure change during packaging. A renamed CMS field, style or component variable calls for rechecking its bindings, SEO references and guide instructions. If it also affects the owner's screenshots, identify the affected section.
