# Framer 工作路由

本目录是仓库内 Framer 工作的唯一入口。先检查并协调当前状态，再选择一个主要仓库 Skill；不要把全部 Skills、Checklist 和 references 同时预读。

## 0. Live Canvas Hard Gate

Apply the [Live Framer Canvas Gate](../AGENTS.md#live-framer-canvas-gate) to every live Framer task, including audits, continuations and work outside the Canvas. Show the Framer MCP gate receipt before proceeding. The gate remains closed if any evidence is missing. For missing tools or a stale connection, follow [MCP recovery](../Framer/Basic/workflows/Framer_MCP_Recovery.md) in the current chat and repeat the gate. Both routes use the official Framer MCP. Repository-only planning and maintenance skip the live connection.

## 1. 先 Inspect / Reconcile

任何写入前先确认：

1. 当前任务的项目、页面、Part、授权范围和 task mode：Audit only / Repair / Build / Publish。按 [authorization table](basic/workflows/change-control.md#authorization-and-task-mode) 判定；Audit only 不写 Canvas，发现修复项只报告。
2. Open the local project manifest using the Content Library path in [AGENTS](../AGENTS.md). Consult the linked Recovery owner when resuming work or synchronizing release records. Follow the manifest’s active pointer to the page or request contract.
3. 用户本轮要求是新增、校正还是明确覆盖旧要求；连续修改按 [`basic/workflows/change-control.md`](basic/workflows/change-control.md) 建立约束锁。
4. 当前真实结构与最后成功状态；中断任务先恢复，不根据聊天记忆重做。
5. Identify the source of each finding. Keep targeted Framer MCP readback, supplemental runtime observations and unverified findings separate.

Use the active MCP tool descriptions for platform capabilities. This dispatcher owns the choice of primary repository Skill.

## 2. 只选一个 Primary Repo Skill

按本轮主要判断选择一个；其他领域通过 [`basic/README.md`](basic/README.md) 按需读取 reference，不再同时加载第二个建设 Skill。

| 主要任务 | Primary repo Skill | 典型范围 |
|---|---|---|
| 品牌方向、叙事、参考转译、视觉审阅 | [`design-taste`](../.agents/skills/design-taste/SKILL.md) | Design Read、艺术方向、反模板化、内容与视觉关系 |
| Page / Section 构图、Stack / Grid、宽度所有权、三端适配 | [`framer-layout-responsive`](../.agents/skills/framer-layout-responsive/SKILL.md) | Layout、Responsive、图片位置与裁切容器 |
| Styles、Component、Variant、Property、CMS、共享结构 | [`framer-components`](../.agents/skills/framer-components/SKILL.md) | Button、Navbar、Footer、卡片、可编辑内容系统 |
| Motion、Hover、Overlay、Lightbox、Cursor、Sticky 与高级装置 | [`framer-interactions`](../.agents/skills/framer-interactions/SKILL.md) | 原生交互选择、状态路由、Advanced Pattern |
| 只读审查、诊断、Preflight 或交付验收 | [`framer-qa`](../.agents/skills/framer-qa/SKILL.md) | Audit、回归、Pass / Fix Required / Blocked |

Link / Copy / Metadata / Naming 小修按被改对象的责任选 primary；复用现有合同，不因改 Property 值重建 Component 合同。纯 layout 诊断用 Layout；跨域只读验收用 QA。

完整网站任务也只选择当前实施 Part 的主要 Skill；Part 改变时重新 inspect / reconcile，再决定是否切换 primary Skill。

### Code components

**Choose the destination first.** A named site, supplied project link or active site scope wins. For a standalone Framer build with no other destination, use Code Component Lab. The local entry is `Content_Library/Code_Component_Lab/PROJECT.md`. Use its project link, component index and maintenance workflow. If the Lab manifest is missing, follow the [local project recovery rule](../Content_Library/README.md#git-tracking-boundary) before a live Lab build. If the effect itself is unspecified, ask what the component should do.

**Respect the requested output.** Keep source-only requests local and planning or routing reviews offline. For live work, apply the [Canvas gate](../AGENTS.md#live-framer-canvas-gate). An explicit code component request authorizes the requested component work. Preserve limits on unrelated site code, paid dependencies and publishing.

For a new Framer React code component or a repair to its sizing, image fitting, Stack behavior or controls, choose [framer-components](../.agents/skills/framer-components/SKILL.md). Follow [Code component sizing](basic/standards/website-baseline.md#code-component-sizing) before writing. A disappearing Fit instance or a Canvas and Preview mismatch calls for checking both the parent and the component before deciding which to change.

For **Lab builds and repairs**, follow the manifest’s maintenance workflow for property controls, dedicated pages and Home. Omit help text below settings unless the owner explicitly requests it. Use the same Heading w Line definition for an inline component’s Home section and dedicated page. Keep the Home title separate. Reuse one page-level instance for a global effect and omit a separate Home section. Check the shared export wherever it runs. Apply the visual direction step below when creating a page, then return to the component implementation. For a **repair**, find the existing record by name, export or route and inspect the shared definition and its instances before changing anything. Follow §4 and the [implementation checklist](checklist.md).

**After every Lab change**, including page-only edits and shared settings, return to the Lab manifest’s “Update the project” link before reporting completion. Reconcile affected records, the component index, Current Status and Recovery against the verified result. Keep other projects on their own page and record conventions.

Keep page-only layout and motion-only work on their existing routes below. For a cross-domain read-only review, use [framer-qa](../.agents/skills/framer-qa/SKILL.md) and the [verification cases](basic/standards/website-baseline.md#code-component-verification). For a request to sync Lab records with owner edits in Framer, use the manifest’s “Sync owner edits” instructions. Inspect through the Canvas gate in read-only mode, then update only the requested records through repository maintenance. Keep offline documentation work on the repository maintenance route.

### Multi-domain primary-skill precedence

不要根据最显眼的表面特征过早路由。写入前先对当前可交付 Part 扫描：Page / Section composition、reusable Component contract、interaction state、breakpoint transformation、final QA。

- 新建、复制或重构可复用 Component 时，`framer-components` 优先；即使它同时是 Accordion、Hover Row 或 Responsive Card，也先确立 Definition / Instance / Breakpoint 责任。
- 已成立 Component 的合同不变，只修改 trigger、target、transition、Overlay 或 motion 时，才以 `framer-interactions` 为 primary。
- 不涉及可复用 Component 责任的 Page / Section 构图、Stack / Grid 或断点变换，以 `framer-layout-responsive` 为 primary。
- Treat other relevant domains as secondary concerns. Read only the applicable references and MCP tool descriptions for those operations.

新 Page、重大 Section 重构、多页面差异化，或以“换一种 / different layout”为主要目标时，先用 `design-taste` 编译 **Visual Direction Contract**，再切换到负责 Canvas 结构的一个 primary implementation Skill。这个前置方向阶段不等于同时加载两个建设 Skills；`design-taste` 决定 Preserve / Transform / Avoid、Sibling-page delta、Colour rhythm 与 Asset map，`framer-layout-responsive` 或其他 primary Skill 只实现已 Ready 的合同。

纯 Copy、Link、Metadata、命名或窄范围 breakpoint 修复不触发 Visual Direction Contract。已有多页项目的新页面若没有 sibling comparison，或“不同布局”只描述结构变化而没有保留的视觉系统，合同保持 `Draft`，不得开始 Canvas 写入。

当 primary 为 `framer-components` 且会建立或改写组件责任时，必须先通过其 **Component Requirement Contract**；当任务命中上述视觉方向范围时，必须先通过 **Visual Direction Contract**。读过 Baseline 不等于已将规则应用到当前对象。

无论选择哪个 primary，只要创建、保留或修改宽度约束，就读取 [Max-width ownership](basic/standards/website-baseline.md#max-width-ownership)，把父层是否封顶及批准来源写进现有合同；Component 路线不能跳过该规则。

## 3. Change Control 是写入前的条件路由

仅在以下情况读取 [`basic/workflows/change-control.md`](basic/workflows/change-control.md)：

- 用户提交会指导后续建设的长篇、多分点 Prompt。
- 同一个 Part、Component、Section 或交互进入第二轮及后续修改。
- 新反馈可能与先前要求、现有 Checklist 或已验证状态冲突。

长篇 Prompt 的逐字 Checklist 与确认 Gate 是实施前例外；普通小修、审阅、诊断或已确认 Part 不因此暂停。

After context compaction or interruption, reread the current `PROJECT.md`, request checklist, primary Skill, and any active Component Requirement or Visual Direction Contract. Repeat the live gate before resuming Framer work.

## 4. Implement 后再进入 Checklist / QA

Checklist 不是开工前的全量教材。完成一个明确 Part 后：

```text
完成实施
→ 打开 checklist.md 路由表
→ 只读当前 Part 对应章节
→ Targeted readback / 必要 Preview
→ Pass / Fix Required / Blocked
→ 批量修补并只复检受影响范围
→ 同步当前状态并完成 Workflow Observation closeout
```

- 实施后的 evaluator：[`checklist.md`](checklist.md) 与 `framer-qa`。
- 有实际建设结果或可复用失败的 Part，在最终回复前执行 [observation closeout](../history/workflow-observations/README.md#closeout)，包括 Partial / Blocked 的已实施结果；不等待用户提醒。
- Page / Website 报告完成前：读取 [`basic/workflows/preflight-audit.md`](basic/workflows/preflight-audit.md)。
- For a Marketplace release, continue through [template packaging](#template-packaging).
- 图片或截图开始前：先读取 [`basic/workflows/image-workflow.md`](basic/workflows/image-workflow.md) 的视觉预算、驻留检查和失败降级。

## Template packaging

For template packing, Marketplace readiness, release preparation or a buyer handoff, choose [framer-qa](../.agents/skills/framer-qa/SKILL.md) as the primary evaluator and follow [Template packaging](Basic/workflows/Template_Packaging.md). For routine packaging, verify the requested deliverables in §16 and close with §18. Keep [owner responsibilities](Basic/workflows/Template_Packaging.md#owner-responsibilities) separate from website QA or a delegated release review. Description-only work goes directly to [project-description](../.agents/skills/project-description/SKILL.md). Editing the shared rules goes through [knowledge-maintenance](../.agents/skills/knowledge-maintenance/SKILL.md).

## 5. Advanced Design

For advanced interactions, choose the relevant pattern in [Advanced Design](Advanced_Design/README.md). Treat project settings as examples. Use a Canonical reference first when one exists and keep Legacy documents intact.
