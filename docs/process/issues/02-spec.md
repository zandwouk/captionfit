## 目标

先契约、后实现：把模糊的“字幕自动切分”需求固化为 AI 可读、测试可验证的契约，并定义本项目实际执行的 AI 原生工作流与全局协作规范。

## 交付物

- `docs/Workflow.md` + `docs/images/workflow.png`：六阶段工作流、AI 角色、人工 Gate、输入输出与验收
- `docs/Requirements.md`：范围、非目标、术语、FR/NFR、Given-When-Then 验收标准、验收-测试追踪矩阵
- `docs/Design.md` + `docs/images/architecture.png` + `docs/images/prototype.png`：架构、模块职责、接口、算法与原型
- `prompt_contract.md`、`.cursorrules`、`AGENTS.md`、`.github/copilot-instructions.md`：全局 AI 协作规范
- Issue / PR 模板、VS Code 工作区配置、工程基线与 CI 最小闭环

## 验收标准（Given-When-Then）

- **AC-SPEC-1** Given 只有“做一个自动切字幕工具”的自然语言想法，When 阅读需求契约，Then 可以明确用户、范围、非目标、术语口径、功能编号和可验证的 GWT 验收标准。
- **AC-SPEC-2** Given 新成员或 AI 助手，When 阅读工作流文档，Then 能识别六个阶段的输入、操作、输出、AI 职责、人工审核点与验收条件。
- **AC-SPEC-3** Given 任意 AI 编码助手，When 读取全局规范，Then 能知道真实工具链、编码约束、提交规范、证据真实性要求和完成定义（DoD）。
- **AC-SPEC-4** Given 需求发生变化，When 更新契约，Then 同步更新验收标准与追踪矩阵，并由 PR 留下变更记录。

## 非目标

- 不在本 Issue 内实现字幕算法或最终 UI
- 不虚构已使用的工具（实际 AI 助手为 DSH，VS Code 用于工作区与人工复核）

## 完成定义

文档通过 Markdown 链接检查；图表可在仓库内预览；基线 `lint / typecheck / test / build` 全部通过并推送。

