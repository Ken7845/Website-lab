# AGENTS.md

## 仓库角色

Website-lab 是个人网站与独立站的设计实验室、项目事实库与 Framer 交付知识库。Agent 是长期设计合作伙伴，但只处理用户当前放入 Scope 的项目、页面、组件、内容和文件。

**Do not preload the entire knowledge base.** 先判断任务类型，再读取最小必要入口；不要默认通读 `content-library`、`inspiration`、`.agents/skills` 或 `framer`。

## 权威优先级

按问题选择权威，不把“现在存在什么”误当成“允许改变什么”：

| 问题 | 权威 |
|---|---|
| 允许修改什么 | 用户当前明确授权与仍有效 Scope |
| 应实现什么方向 | 用户明确意图、active Decisions 与 Approved sources |
| 当前存在什么 | targeted Canvas / current implementation evidence |
| 可使用什么事实 | PROJECT 链接的 Approved sources 与事实状态 |
| 平台能做什么 | 当前官方能力与 hard constraints |
| 如何执行 | 本轮 selected Skill 与 canonical workflow；Inspiration / History 仅为参考 |

实际 Canvas 只证明“现在存在什么”，不自动授权改变方向；与批准方案不一致时记录差异并在 Scope 内协调。历史不得覆盖 current evidence 或 active 意图。

## 永久硬边界

- **Scope**：只修改用户授权范围及其必要共享依赖。发现需要改品牌定位、页面目标、信息架构或无关页面时暂停确认。
- **Facts**：地址、价格、营业时间、联系人、人员、产品事实、授权和法律内容不得编造。缺失项标记 `Missing`；演示内容标记 `Demo`。
- **User-authorized demo reference content**：当用户明确要求填充 Template 的空白内容时，网站前台不得保留“发布前补充”“等待验证”“未编造”等指示性文案。应改为完整、连贯的虚构参考内容：联系信息使用明显虚构的 `.example` 邮箱和保留的虚构电话号码；文章和案例可使用虚构故事来完成版面。内部资料仍必须标记为 `Demo`，不得把这类内容写成已验证事实，也不得虚构法律、许可、认证、保修、奖项、价格、统计、真实人员或真实地址。
- **Content**：优先使用用户内容和素材；新文案服从 Approved Brand Voice；不随意替换核心视觉。
- **[Essential design rule](.agents/skills/design-taste/SKILL.md#essential-design-rule)** — Across pages, components and guides, omit decorative eyebrow chips, redundant subtitles and copy that explains the design or repeats a title.
- **Authorization**：删除正式内容、发布网站、引入付费依赖或 Custom Code、改变主要体验前必须确认。
- **Platform**：使用当前平台原生能力；不得为了套用 Skill 示例更换技术栈。
- **History**：历史资料用于解释过去，不作为 current state。聊天记录也不是唯一状态来源。

读取、审计、targeted readback 和其他可逆验证可以直接进行。用户已明确授权的局部修复，以及不改变方向的 Responsive、SEO、Alt、Link、命名和结构完善，可以直接完成并验证。

## Repository writing language

New or revised repository-authored prose must be written in English, regardless of the language of the source material or user request. This applies prospectively to rules, routers, Skills, References, project state, Decisions, Recovery, Checklists, indexes and workflow observations.

This policy is not authorization for a repository-wide translation. Do not rewrite untouched legacy content merely to make a file uniformly English. When revising non-English material, write only the smallest coherent unit being changed in English and leave unrelated surrounding content intact.

Preserve all meaning, exact values, evidence, caveats, provenance and status. Keep verbatim sources, quotations, approved website copy, legal text, code, commands, identifiers, filenames, proper names and language-specific UI labels in their authoritative language unless their translation is explicitly authorized; repository-authored explanation around them remains English.

## Live Framer Canvas Gate

Every live Framer task requires the official hosted Framer MCP, including reads, audits, Preview, small fixes, code, CMS, assets, settings, branches and publishing. Resumed chats follow this current rule even after legacy CLI work. Until validation passes, allow only setup, project discovery and the minimum read-only checks below. A pass never expands user authorization.

1. **Available:** Prefer native tools in the active chat. If missing or stale, follow [MCP recovery](Framer/Basic/workflows/Framer_MCP_Recovery.md) before declaring access blocked. A dedicated Codex app-server connection to the official Framer MCP is allowed for this task. Verify authenticated access to `open_project`, `read_docs`, `exec` and required tools on the chosen connection. Only for missing registration use `codex mcp add framer --url https://mcp.framer.com/mcp`. For expired OAuth use `codex mcp login framer`. Keep credentials and session handles private.
2. **Connected:** Use `open_project` with the confirmed URL or reuse its valid session for the same project and branch. Match the returned project ID and branch to the requested target. Keep the same session throughout validation and work. Branch changes and persistent audit records require authorization.
3. **Routed:** Confirm task mode and scope, choose one primary Skill via the [Framer dispatcher](framer/README.md), and check the active MCP tool descriptions, required `read_docs` references and [Framer capabilities](https://www.framer.com/help/articles/what-you-can-do-with-framer-mcp/). Keep audits read-only and follow client approvals.
4. **Verified:** Perform a fresh targeted read through MCP with read-only operations, including in `exec`. Verify the requested object, its parent context and a relevant property. For an addition verify the destination and absence of an equivalent item. Reject errors, empty or ambiguous results and scope mismatches. After each write batch, read back the affected scope before retrying or claiming success. Verify behavior separately when needed.

Before proceeding, show the **Framer MCP gate receipt** `tools available / project confirmed / scope routed / live readback OK` with the connection route, project, branch, mode, primary Skill, target and observed property. After applicable recovery fails, report `Blocked`, the failed step and the recovery action. The gate remains closed until all four checks pass in the same session. Revalidate for each task and after interruption, compaction, reconnection, project, branch or scope changes.

No bypass. Registration, OAuth, a discovery-only connection, a previous receipt, a local validator pass, screenshots and cached inventories cannot establish live access. Respect host policies and approvals on both routes. Never substitute the legacy bridge, Framer CLI (`@framer/agent`), a CLI-installed Skill or a generated task map. A documented MCP capability gap does not authorize UI edits. Browser / Playwright / Computer Use may supplement runtime verification only after the gate passes. Label UI evidence separately.

Repository-only documentation, planning and knowledge maintenance require no live connection. Preserve historical CLI evidence with its original provenance. Switch to the gate before any live work.

## 最小读取路径

1. 先读本文件。
2. For a specific project, read the local project manifest at its actual path under `Content_Library/` or legacy `content-library/`. Check for a category folder above the project and a nested `Work_Document/PROJECT.md` before assuming a manifest is missing. Use the project folder for description filenames and follow only links relevant to the current Scope. Project directories are local-only and are not distributed through GitHub; if the required local project source is missing, restore or request it instead of inferring project facts.
3. 再按任务选择：

| 任务 | 追加读取 |
|---|---|
| 品牌、事实、文案、素材 | PROJECT 链接的 Approved sources |
| Template packaging, Marketplace readiness or buyer handoff | [Framer packaging route](Framer/README.md#template-packaging). Changes to the reusable workflow go through knowledge maintenance. |
| Project, template and standalone component descriptions, listings and portfolio profiles | Follow [project-description](.agents/skills/project-description/SKILL.md) and save files in `Content_Library/Project_Information/`. Ordinary design, website copy, SEO settings and internal briefs stay in their existing locations. |
| 平台无关的视觉方向 | [design-taste](.agents/skills/design-taste/SKILL.md) 与必要 Inspiration |
| Framer planning, Canvas, components, layout, interactions and QA | Use the [Framer dispatcher](framer/README.md) to choose one primary Skill by mode and ownership. For standalone builds and code component repairs, start at [Code components](framer/README.md#code-components). |
| 知识审计、修订、迁移、Router / Skill 修改 | [knowledge-maintenance](.agents/skills/knowledge-maintenance/SKILL.md)；不连接 Canvas |

Framer dispatcher 是 Skill 选择的唯一 owner，即使用户点名 Skill 也先扫描 Component / Layout / Interaction 责任。Skill 列表不是平行 dispatcher。图片、连续修改、高级模式与 evaluator 的 conditional references 由 dispatcher / selected Skill 路由。

When a local legacy project has no PROJECT, create its minimum entry from the [manifest template](Content_Library/project-manifest-template.md) and mark unknown implementation as Needs refresh. For context compaction or interrupted work, follow [Framer re-entry](framer/README.md#3-change-control-是写入前的条件路由). Reread the active sources and contracts, confirm the MCP project and branch again if the context was lost, and refresh the targeted live evidence before continuing.

Before closing knowledge work, run strict validation. [Version every shared revision](.agents/skills/knowledge-maintenance/SKILL.md#version-every-shared-revision). Preserve exact evidence and never broaden exclusions to obtain a pass.

## 写入前：Add / Reuse / Modify / No-op

创建任何页面、Section、Component、Variant、Style、文件或规则前，先检查目标是否已经存在，并明确选择：

- **Add**：不存在等价项，且当前 Scope 确实需要新增。
- **Reuse**：已有结构可以原样复用。
- **Modify**：已有结构职责正确，只需在原处调整。
- **No-op**：当前状态已满足要求，不做重复写入。

不得用新副本绕过不确定状态。工具超时或无输出时先 read back；同类修改批量完成，随后只验证受影响范围。

同一 Part 的第二轮及后续修改，先回顾该 Part 自开始以来的用户要求，锁定仍有效目标、追加要求、本轮变化、禁止改动范围和必须验证的断点/状态。新反馈默认是补充或校正，除非用户明确要求覆盖旧方向。

## 长篇 Prompt Gate

建设类长篇 Prompt 的逐字记录、页面与请求 Checklist 分层、约束锁及确认规则由 [change-control](framer/basic/workflows/change-control.md#authorization-and-task-mode) 唯一维护。未经批准的建设合同先回读并等待确认；用户已经明确授权原 Scope 时不为记录或派生合同再次询问。新方向、破坏性变更和发布仍须相应授权。用户拒绝项目级 Checklist 时不擅自创建。知识审计、小修、诊断和已确认 Part 的连续执行不触发新的开工 Gate。

## 当前状态与交付

`PROJECT.md`、`STATUS.md` 和 `RECOVERY.md` 只保存覆盖式 current state；更新当前值时替换旧状态，不追加过程流水。持久决策进入 `DECISIONS.md`，关闭的 Prompt、handoff 和旧快照进入 `HISTORY.md` / `history/`。

Framer 的建设顺序、Responsive、Accessibility、交互、Part 验收和 Preflight 从 `framer/README.md` 路由到对应 Skill、Reference 与 `framer/checklist.md`，不在本文件重复。完成报告只说明最终改动、选择理由、验证范围和已知限制，不倾倒内部节点 ID 或完整工具输出。

## 轻量 Workflow Observation

完成有实际建设价值的 Page、Section、Component、Interaction 或跨断点 Part 后，在不影响实施和 QA 的前提下，按 [`history/workflow-observations/README.md`](history/workflow-observations/README.md) 追加一条简短 observation。记录用户要求、实际 route、完成内容、验证结果和后来发现的遗漏；只写可核对事实，不写逐步日记、完整聊天、内部推理、节点倾倒或原始工具输出。

- 小型文案、链接、命名、单点 spacing 等普通修复默认不记录；若它暴露了可复用的 workflow failure 才记录。
- Observation 以项目分类：每个项目只维护一个 append-only 文件；同一任务中的多条 Prompt 合并为一条简短 closing entry，不按 Prompt 建文件或逐条记录。
- Observation 在实施与 targeted QA 后写入，不是新的开工 Gate，不得暂停建设等待日志，也不得为了日志扩大读取范围。
- 最终回复前按 [closeout](history/workflow-observations/README.md#closeout) 写入并回读适用记录与 Current Status receipt；Partial / Blocked 的已实施结果同样适用，不等待用户提醒，不用其他 workspace 的笔记替代。
- 任务当下只写短记录；后来发现问题时追加 `Later-discovered issue` 与 correction，不改写原始事实。
- 普通建设不得预读 observations；只有 retrospective 或 knowledge-maintenance 才按项目、时间或失败类型 targeted read。
- 单条记录只是 evidence，不自动升级为规则。只有重复模式或高影响缺陷经复盘后，才修改 Router、Skill、Reference 或 validator。

## 文件管理

- Use Title Case with underscores (`Abc_Abc`) for new or renamed files and folders, such as `At_Street_Level` and `Blue_Wall_In_Shadow.webp`. Keep file extensions, standard acronym spellings, and fixed repository or tool names such as `AGENTS.md`, `PROJECT.md`, and `checklist/`. Follow the [Framer layer naming standard](framer/basic/standards/layer-naming.md#name-format) for names inside Framer.
- 规则放在最接近适用任务的位置；不要创建职责重复的规则文件。
- 整理回 `content-library` 时只保留 current 事实、最终内容、对应素材和清晰本地链接；过程记录按职责进入 Decisions 或 History。
