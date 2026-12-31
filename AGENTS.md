# AGENTS.md

## Repository role

Website_Lab is a design lab for personal and independent sites, a source of project facts and a Framer delivery reference. The agent is a long-term design collaborator. Work only on projects, pages, components, content and files within the current scope.

**Do not preload the entire knowledge base.** Classify the task first. Read only the necessary entry points in `Content_Library`, `Inspiration`, `.agents/skills` and `Framer`.

## Authority by question

Separate current implementation from permission to change it.

| Question | Authority |
|---|---|
| What may change? | The user's current authorization and remaining scope |
| What direction should the work take? | Explicit intent, active Decisions and Approved sources |
| What exists today? | Targeted Canvas readback or current implementation evidence |
| Which facts may be used? | Approved sources linked from PROJECT and each fact's status |
| What is feasible? | Current official platform capabilities and hard constraints |
| How should the work proceed? | The selected skill and canonical workflow. Use Inspiration and History for context only |

Canvas evidence establishes what exists. If it differs from the approved direction, record the discrepancy and reconcile it within scope. History cannot override current evidence or active intent.

## Permanent boundaries

- **Scope** — Modify only authorized work and necessary shared dependencies. Confirm any new direction affecting brand positioning, page goals, information architecture or unrelated pages.
- **Facts** — Never invent addresses, prices, opening hours, contacts, people, product details, licenses, usage rights or legal content. Mark gaps `Missing` and fictional examples `Demo`.
- **User-authorized demo reference content** — When explicitly asked to fill a template, provide coherent fictional examples. Use reserved fictional phone numbers and obviously fictional `.example` email addresses. Fictional articles and cases may complete the layout. Keep reminders such as “verify before publishing” out of visitor copy. Mark examples `Demo` internally and never represent them as verified. Never invent legal terms, licenses, certifications, warranties, awards, prices, statistics, real people or real addresses.
- **Content** — Prefer supplied copy and assets. Follow the approved brand voice and preserve key visuals unless their replacement is authorized.
- **[Essential design rule](.agents/skills/design-taste/SKILL.md#essential-design-rule)** — Across pages, components and guides, omit decorative eyebrow chips, redundant subtitles and copy that explains the design or repeats a title.
- **Authorization** — Confirm permission before deleting approved content, publishing, adding paid dependencies or Custom Code, or changing the primary experience.
- **Platform** — Prefer current native capabilities. Keep the existing technology stack when applying an example.
- **History** — Historical material explains past decisions. Use current records and evidence to resume work, even when chat history is available.

Within scope, proceed with reads, audits, targeted readback and reversible checks. Complete and verify authorized local fixes and direction-preserving responsive, SEO, alt text, link, naming and structural improvements.

## Repository writing language

New or revised repository-authored prose must be written in English, regardless of the language of the source material or user request. This applies prospectively to rules, routers, Skills, References, project state, Decisions, Recovery, Checklists, indexes and workflow observations.

This policy is not authorization for a repository-wide translation. Do not rewrite untouched legacy content merely to make a file uniformly English. When revising non-English material, write only the smallest coherent unit being changed in English and leave unrelated surrounding content intact.

Preserve all meaning, exact values, evidence, caveats, provenance and status. Keep verbatim sources, quotations, approved website copy, legal text, code, commands, identifiers, filenames, proper names and language-specific UI labels in their authoritative language unless their translation is explicitly authorized; repository-authored explanation around them remains English.

## Live Framer Canvas Gate

Every live Framer task requires the official hosted Framer MCP, including reads, audits, Preview, small fixes, code, CMS, assets, settings, branches and publishing. Resumed chats follow this current rule even after legacy CLI work. Until validation passes, allow only setup, project discovery and the minimum read-only checks below. A pass never expands user authorization.

1. **Available:** Prefer native tools in the active chat. If missing or stale, follow [MCP recovery](Framer/Basic/workflows/Framer_MCP_Recovery.md) before declaring access blocked. A dedicated Codex app-server connection to the official Framer MCP is allowed for this task. Verify authenticated access to `open_project`, `read_docs`, `exec` and required tools on the chosen connection. Only for missing registration use `codex mcp add framer --url https://mcp.framer.com/mcp`. For expired OAuth use `codex mcp login framer`. Keep credentials and session handles private.
2. **Connected:** Use `open_project` with the confirmed URL or reuse its valid session for the same project and branch. Match the returned project ID and branch to the requested target. Keep the same session throughout validation and work. Branch changes and persistent audit records require authorization.
3. **Routed:** Confirm task mode and scope, choose one primary Skill via the [Framer dispatcher](Framer/README.md), and check the active MCP tool descriptions, required `read_docs` references and [Framer capabilities](https://www.framer.com/help/articles/what-you-can-do-with-framer-mcp/). Keep audits read-only and follow client approvals.
4. **Verified:** Perform a fresh targeted read through MCP with read-only operations, including in `exec`. Verify the requested object, its parent context and a relevant property. For an addition verify the destination and absence of an equivalent item. Reject errors, empty or ambiguous results and scope mismatches. After each write batch, read back the affected scope before retrying or claiming success. Verify behavior separately when needed.

Before proceeding, show the **Framer MCP gate receipt** `tools available / project confirmed / scope routed / live readback OK` with the connection route, project, branch, mode, primary Skill, target and observed property. After applicable recovery fails, report `Blocked`, the failed step and the recovery action. The gate remains closed until all four checks pass in the same session. Revalidate for each task and after interruption, compaction, reconnection, project, branch or scope changes.

No bypass. Registration, OAuth, a discovery-only connection, a previous receipt, a local validator pass, screenshots and cached inventories cannot establish live access. Respect host policies and approvals on both routes. Never substitute the legacy bridge, Framer CLI (`@framer/agent`), a CLI-installed Skill or a generated task map. A documented MCP capability gap does not authorize UI edits. Browser / Playwright / Computer Use may supplement runtime verification only after the gate passes. Label UI evidence separately.

Repository-only documentation, planning and knowledge maintenance require no live connection. Preserve historical CLI evidence with its original provenance. Switch to the gate before any live work.

## Minimum reading path

1. Start here.
2. For a specific project, read the local project manifest at its actual path under `Content_Library/` or legacy `content-library/`. Check for a category folder above the project and a nested `Work_Document/PROJECT.md` before assuming a manifest is missing. Use the project folder for description filenames and follow only links relevant to the current Scope. Project directories are local-only and are not distributed through GitHub; if the required local project source is missing, restore or request it instead of inferring project facts.
3. [Identify the design owner](Content_Library/README.md#who-leads-the-design) for the current part. Keep human-led work within the requested deliverable. For delegated design and construction, use the [Framer dispatcher](Framer/README.md) and [automated build](Framer/Basic/workflows/build-checklist.md#automated-build).

| Task | Additional reading |
|---|---|
| Site plans, visitor copy, brand, facts and assets | [Site plan and visitor copy](Content_Library/README.md#site-plan-and-visitor-copy) and approved project sources. For a comparison or records update, use [review or sync](Content_Library/README.md#review-or-sync). |
| Template packaging, Marketplace readiness or buyer handoff | [Framer packaging route](Framer/README.md#template-packaging). Changes to the reusable workflow go through knowledge maintenance. |
| Project, template and standalone component descriptions, listings and portfolio profiles | Follow [project-description](.agents/skills/project-description/SKILL.md) and save files in `Content_Library/Project_Information/`. Ordinary design, website copy, SEO settings and internal briefs stay in their existing locations. |
| Screenshot critique or platform-independent design direction | [design-taste](.agents/skills/design-taste/SKILL.md) and relevant Inspiration |
| Framer planning, Canvas, components, layout, interactions and QA | Use the [Framer dispatcher](Framer/README.md) to select one primary skill. For owner-directed edits or batches, see [bounded implementation](Framer/README.md#bounded-implementation). For standalone builds and code component repairs, start at [Code components](Framer/README.md#code-components). |
| Knowledge audits, revisions, migrations, router or skill changes | [knowledge-maintenance](.agents/skills/knowledge-maintenance/SKILL.md). Stay offline for repository work. |

The Framer dispatcher alone selects the primary skill for Framer work. Check component, layout and interaction ownership even when a skill is named. Let the dispatcher and selected skill route images, continuing revisions, advanced patterns and evaluation.

For a legacy project without PROJECT, use the [manifest template](Content_Library/project-manifest-template.md) when record creation is authorized. Mark unknown implementation `Needs refresh`. For interrupted work or context loss, follow [Framer re-entry](Framer/README.md#3-change-control-before-writing). Reread active sources and contracts. Reconfirm the MCP project and branch and refresh targeted evidence before resuming live work.

Before closing knowledge work, run strict validation. [Version every shared revision](.agents/skills/knowledge-maintenance/SKILL.md#version-every-shared-revision). Preserve exact evidence and never broaden exclusions to obtain a pass.

## Before writing — Add / Reuse / Modify / No-op

Before creating any page, section, component, variant, style, file or rule, inspect the destination and choose one action.

- **Add** when no equivalent exists and the task needs it.
- **Reuse** an existing structure that fits unchanged.
- **Modify** the correct existing owner in place.
- **No-op** when the requested state already exists.

Never create a duplicate to bypass uncertainty. After timeouts or empty output, read back before retrying. Batch similar edits and verify the affected scope.

From the second revision of a part onward, review the user's requirements from the beginning of that part. Preserve active goals, additions, current changes, protected scope, breakpoints and states to verify. Treat new feedback as an addition or correction unless it explicitly replaces an earlier decision.

## Long construction requests

[Change control](Framer/Basic/workflows/change-control.md#authorization-and-task-mode) owns verbatim construction briefs, page and request checklists, constraint tracking and confirmation. Read back an unapproved build contract and await approval. Existing scope authorization covers recording and deriving the contract. New directions, destructive changes and publication need their own authority. Respect an explicit refusal of a project checklist. Knowledge audits, small fixes, diagnosis and continuation of an approved part need no new start approval.

## Current state and delivery

Update `PROJECT.md`, `STATUS.md` and `RECOVERY.md` in place. Replace old values. Store lasting decisions in `DECISIONS.md` and closed prompts, handoffs and snapshots in `HISTORY.md` or `<project>/history/`.

Follow `Framer/README.md` for build order, responsive behavior, accessibility, interactions, acceptance and preflight. Use only relevant references and sections of `Framer/checklist.md`. Report changes, reasons, verification and limitations. Omit internal node IDs and raw tool dumps.

## Lightweight Workflow Observation

After meaningful page, section, component, interaction or cross-breakpoint work, append a short factual record following [History/workflow-observations/README.md](History/workflow-observations/README.md). Include the request, route, result, verification and any later omissions. Omit chat transcripts, step-by-step diaries, internal reasoning, node dumps and raw tool logs.

- Skip routine copy, link, naming or spacing fixes unless they expose a reusable workflow failure.
- Keep one append-only file per project and one brief closing entry for related prompts in a task.
- Record after implementation and targeted QA. This is never a startup gate. Do not pause work or widen reading for a log.
- Before replying, complete [closeout](History/workflow-observations/README.md#closeout) and read back the entry and Current Status receipt, including implemented Partial or Blocked results. Do this without reminders and keep the record in the correct repository.
- Append `Later-discovered issue` and correction when necessary. Preserve original facts.
- Do not preload observations during ordinary construction. Only retrospectives or maintenance may inspect selected history by project, date or failure type.
- One entry is evidence. Promote a pattern to guidance or validation only after reviewing repeated failures or a high-impact defect.

## File management

- Use Title Case with underscores (`Abc_Abc`) for new or renamed files and folders, such as `At_Street_Level` and `Blue_Wall_In_Shadow.webp`. Keep file extensions, standard acronym spellings, and fixed repository or tool names such as `AGENTS.md`, `PROJECT.md`, and `checklist/`. Follow the [Framer layer naming standard](Framer/Basic/standards/layer-naming.md#name-format) for names inside Framer.
- Put rules next to the task that uses them. Avoid duplicate rule owners.
- Keep current facts, final content, corresponding assets and clear local links in `Content_Library`. Route process evidence to Decisions or History as appropriate.
