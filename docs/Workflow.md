# AI 原生软件工程工作流

> 项目：CaptionFit 字幕折行台  
> 适用作业：软件工程课程大作业（1）任务 1 / 任务 2  
> 配套图片：[`docs/images/workflow.png`](images/workflow.png)

![CaptionFit AI 原生工作流](images/workflow.png)

## 1. 设计原则

1. **契约是协作接口**：自然语言需求先转成有边界、有术语、有 Given-When-Then 的契约，再让 AI 写代码；不把聊天上下文当唯一事实源。
2. **AI 负责扩写，人负责定界**：AI 擅长追问、起草、实现、找反例和整理证据；人负责取舍、冻结范围和最终验收。
3. **小步、可回滚、可验证**：每个改动单元小于一个 PR，每个 PR 绑定 Issue / AC，每次推送都过同一套自动化门禁。
4. **证据由系统产生**：提交、PR、Actions 运行号、覆盖率、部署 URL 都来自真实工具，不靠事后手写“已完成”。
5. **复盘从事故出发**：只记录真实缺陷、真实上下文缺口和真实修复，不编造“AI 翻车”。

## 2. 工作流全景

```mermaid
flowchart LR
  A[自然语言想法] --> B[需求与契约化]
  B -->|G1 范围签字| C[原型与设计]
  C -->|G2 方案冻结| D[任务拆分与实现]
  D --> E[版本控制与 PR]
  E --> F[测试与 CI 门禁]
  F -->|G4 人工确认| G[合并 main]
  G --> H[交付上线与复盘]
  H -->|G6 最终验收| I[公开仓库 + Pages]
  F -. 红灯 / 缺 AC .-> D
  E -. 需求变化 .-> B
```

图中 G1–G6 为人工决策点；虚线是回流路径，而不是失败例外。

## 3. 六阶段说明

| 阶段 | 输入 | 操作（AI 角色） | 输出 | 人工审核 / 决策点 | 验收条件 |
|---|---|---|---|---|---|
| 1. 需求分析与契约化 | 模糊想法、课程要求、用户偏好 | AI 追问目标用户/痛点/边界，用术语与 GWT 重写；把“自由发挥”变成非目标；给出可测口径 | `docs/Requirements.md`、Issue #1/#2、验收标准与追踪矩阵 | **G1** 人确认问题值得做、范围/非目标/成功标准；冻结 MVP 基线 | 每个 P0 功能都有 GWT；术语无歧义；明确不做什么 |
| 2. 原型与设计 | 已确认契约 | AI 先出低/中保真原型、架构分层、模块接口、算法草案与风险清单，再据反馈缩小实现 | `docs/Design.md`、`docs/images/prototype.png`、`architecture.png`、Issue 拆分 | **G2** 人选择关键取舍（纯前端、启发式计时、无 AI API）并确认 MVP | 架构边界清楚；核心层可脱离 DOM 测试；每个模块有单一职责 |
| 3. 实现（核心开发） | 冻结的设计、具体 Issue | 在 VS Code / DSH 工作区中，AI 先读契约与规范，再在特性分支小步实现；每步解释意图、运行检查；人随时抽查 | 源码、单元/组件测试、Conventional Commits、PR 草稿 | **G3** 人对高风险逻辑和 AI 自审结论做抽查；发现契约空白则回流阶段 1 | 每个提交单一意图；核心纯函数无 DOM 依赖；真实输入边界有处理 |
| 4. 版本控制与协作 | 可工作的增量 | Git 特性分支；AI 用 Conventional Commits 提交，PR 描述关联 Issue、AI 贡献比例与人工职责；不直接改 main | 分支、Commits、PR；审查意见与处理结果 | **G4** 人审 PR 摘要与风险，确认合并；AI 不把自审写成“人工独立审查” | ≥5 条规范提交；至少一次 Feature Branch → PR → main；PR 含 AI 比例 |
| 5. 测试与质量保障 | PR 中的实现与对应 AC | AI 补单元/组件测试与失败用例；CI 每次 push/PR 跑 lint、typecheck、test:coverage、build；红灯时定位根因 | 测试报告、覆盖率、Actions 运行记录、修复提交 | **G5** 人判断测试是否真正覆盖验收（不是只追数字）；红灯不合并；阈值调整需理由 | 自动化测试 100% 通过；核心逻辑覆盖率高；每次修复有回归测试 |
| 6. 交付与复盘 | 已合并 main、绿灯 CI | AI 配 Pages 部署、写 README/使用/部署/测试/审查/复盘；把过程证据串成索引；真实事故写进反思 | 可访问 URL、文档、最终报告、`docs/Process-Evidence.md` | **G6** 人打开线上地址验收，确认反思/贡献比例/事故记录真实 | 线上可用；证据可点；反思约 1000 字且能对应真实提交/运行号 |

## 4. 各阶段如何衔接工具

| 衔接点 | 工具动作 | 进入下一阶段的条件 |
|---|---|---|
| 需求 → 任务 | GitHub Issue（带 GWT）+ Labels + Milestone / Project 看板 | Issue 有明确验收标准与范围外说明 |
| 任务 → 开发 | 分支名对应 `type/slug`；AI 先读 `prompt_contract.md`、需求、当前 Issue | 契约与设计无阻塞歧义 |
| 开发 → 审阅 | 小步提交后推送特性分支，自动触发 `ci.yml` | lint / typecheck / coverage / build 全绿，PR 体检表完成 |
| PR → 主干 | PR 绑定 Issue 与 AI 贡献比例；人工确认后 rebase merge，保留 Conventional Commits | CI 绿灯 + 人工合并确认 |
| 主干 → 上线 | `deploy.yml` 构建 `dist/` 并发布 GitHub Pages | Deploy 工作流成功，线上 URL 可访问 |
| 上线 → 复盘 | 记录 Actions URL、运行号、提交 SHA、真实缺陷与修复 | 所有交付物与评分矩阵逐项核对 |

## 5. 契约与变更控制

1. **单一事实源**：范围、口径、验收标准以 `docs/Requirements.md` 和对应 Issue 为准；设计以 `docs/Design.md` 为准。
2. **任何行为变化**：先更新需求/验收标准，再补/改测试，再改实现；提交与 PR 说明变更原因。
3. **范围外发现**：写入新 Issue 或备注待办，不在当前 PR 悄悄夹带；课程周期紧张时明确放入非目标。
4. **AI 上下文策略**：新任务从“契约摘要 + 当前 Issue + 相关模块 + 验证命令”开始，而不是把全部历史灌进去；出现跑偏时先改上下文再改代码。
5. **人工 Gate 记录**：用户审批方案、确认合并、验收上线均保留在对话或 PR；若由 AI 代执行 GitHub 操作，文档写明“用户确认，AI 代执行”，不伪造独立人工评审。

## 6. AI 贡献比例口径

本项目按 **PR 实际采纳内容** 估算 AI / 人类贡献，而不是按生成字数或代码行数的表面比例：

- **AI 贡献**：由 AI 起草并被合入的代码、测试、文档、图表、CI 配置，以及 AI 定位并修复的缺陷。
- **人类贡献**：初始目标与课程约束、选题决策、范围/非目标取舍、关键方案审批、最终验收与合并确认。
- **不计入贡献但需注明**：现有开源依赖、工具自动生成（如 npm lockfile、构建产物不入库）。

每个 PR 在描述中写明比例与依据，`docs/AI-Collaboration-Log.md` 汇总。比例是透明估算，不宣称精确工时统计。

## 7. 质量门禁与失败处理

统一入口：`npm run lint && npm run typecheck && npm run test:coverage && npm run build`。

| 失败类型 | 处理方式 | 禁止事项 |
|---|---|---|
| lint / 类型错误 | 先读规则与类型边界，再修复根因 | 不关闭规则、不滥用 `any` / `@ts-ignore` |
| 单测失败 | 判断是契约错、实现错还是测试错；行为变化先改契约 | 不删除/跳过失败测试来“变绿” |
| 覆盖率不足 | 补行为测试与边界用例；必要时核对该文件是否应为纯类型 | 不无理由降低阈值或把核心代码排除出覆盖 |
| CI 环境问题 | 本地复现 Node 版本/锁文件，查看日志定位 | 不反复重跑碰运气 |
| 线上路径/资源 404 | 检查 Vite `base`、Pages 配置与构建产物 | 不在本地伪造部署成功 |

## 8. 本项目的实际落地映射

| 工作流要求 | 仓库证据 |
|---|---|
| 需求契约 | `docs/Requirements.md`、Issue #2、Issue #3/#4 的 GWT |
| 原型与设计 | `docs/Design.md`、`docs/images/prototype.png`、`docs/images/architecture.png` |
| 实现与规范 | `src/core/*`、`src/App.tsx`、`prompt_contract.md`、`.vscode/` |
| 版本控制 | `main` 上 Conventional Commits、特性分支、PR #7–#11（详见 `docs/Process-Evidence.md`） |
| 测试与 CI | `src/**/*.test.ts(x)`、`.github/workflows/ci.yml`、`docs/TestReport.md` |
| 交付上线 | `.github/workflows/deploy.yml`、README 在线地址、Pages 运行记录 |
| 复盘 | `docs/Reflection.md`、`docs/AI-Collaboration-Log.md`、`docs/Review.md` |
