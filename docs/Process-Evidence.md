# 过程证据索引与 Rubric 自查

> 课程：软件工程课程大作业（1）  
> 项目：CaptionFit 字幕折行台  
> 仓库：https://github.com/zandwouk/captionfit  
> 在线地址：https://zandwouk.github.io/captionfit/  
> 完成日期：2026-12-27  
> 说明：本文件是“证据地图”——每一项结论都尽量给出仓库/平台上的真实可点记录；未发生的人工审查、未启用的功能不写成已完成。

## 1. 大作业（1）交付物清单自查

| 作业要求 | 交付物 | 证据 / 链接 | 状态 |
|---|---|---|---|
| README：项目简介、工具链清单、工作流架构图（图片链接） | [`README.md`](../README.md) | 使用说明、工具链表、`docs/images/workflow.png`、`app-desktop.png`、`pages-qa.json` | 完成 |
| `.cursorrules` 或 `prompt_contract.md` | [`prompt_contract.md`](../prompt_contract.md) + [`.cursorrules`](../.cursorrules) + [`AGENTS.md`](../AGENTS.md) + [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) | 全局 Prompt/协作契约、DoD、PR 模板、Issue 模板、VS Code 配置 | 完成 |
| `src/` 完整源码与测试用例 | [`src/`](../src) | 核心引擎 7 文件、工作台、6 测试文件 / 81 条测试、`sample.ts`、`README` 运行说明 | 完成 |
| GitHub 记录：Issues/Projects 看板、规范 Commits、PR、Actions 绿灯 | Issues #1–#6、PR #7–#11、Actions、Milestone `v1.0 MVP` | 见 §3/§4；**未创建 Projects v2**（gh token 无 `project` scope），真实使用 Issues + Labels + Milestone 作为看板；不虚报 | 部分按实际 |
| `docs/Reflection.md` 约 1000 字 | [`Reflection.md`](Reflection.md) | 正文约 1050 个汉字（含英文/代码总非空白字符约 1370），覆盖提效、真实翻车、角色认知与最终判断 | 完成 |
| 公开 GitHub 仓库链接 | https://github.com/zandwouk/captionfit | 公开仓库、MIT License、线上地址可访问 | 完成 |

## 2. 评分标准（主文档）对照自查

| 维度 | 优秀档要求 | 本项目的实际证据 | 自查判断 |
|---|---|---|---|
| **工作流设计 20%** | 逻辑严密，AI 与人边界清晰，契约化思维充分 | 六阶段流程 + G1–G6 人工门 + 失败/变更回流（[Workflow.md](Workflow.md)、[workflow.png](images/workflow.png)）；术语口径与 20 条 GWT（[Requirements.md](Requirements.md)）；全局 AI 协作契约 + DoD（[prompt_contract.md](../prompt_contract.md)，真实模型 DSH 边界）；AI 与人工职责逐 PR 声明（§4） | 达到优秀档：不止画图，契约→设计→实现→验证→部署有实际记录与反例闭环 |
| **工具链集成 30%** | 全链路打通，全局 Prompt 规范有效且有指导意义 | GitHub Issues + Labels + Milestone；VS Code 工作区 + Git + GitHub + DSH；Vitest/Testing Library/ESLint/TS；Actions CI 与 Pages 全链路；`.vscode/`、模板、Prompt 模板可操作；[Toolchain.md](Toolchain.md) 记录真实版本与权限/代理处理；线上地址实测 200（[pages-qa.json](process/pages-qa.json)） | 达到优秀档；例外：未启用 Projects v2，采用真实 Issues 看板；AI 助手不是 Copilot 等示例，但为真实可用编码代理，不虚标 |
| **Git & 编码实践 30%** | 提交规范、分支管理清晰、自动化测试 100% 通过 | `main` 线性 15 条 Conventional Commits（初始化/基线 5 + 核心 3 + UI 3 + 部署 1 + 文档 3）；4 个已合并特性分支 PR + 最终文档 PR，rebase merge；81/81 测试通过；覆盖率 97.65/90.88/98.95/98.03%；CI 与 Deploy 真实运行见 §5；真实缺陷回归见 [TestReport.md](TestReport.md) / [Review.md](Review.md) | 达到优秀档；无“单次打包提交”，无红灯带入 main（首次 Deploy 失败已修复） |
| **反思与总结 20%** | 洞察深刻，能结合具体“翻车”分析上下文工程 | [Reflection.md](Reflection.md) 以真实折行翻车（`3.5` 被拆、引号落行首、短句硬切）为主线，写清现象→根因→契约/反例修正→结果；并记录部署权限误判；[AI-Collaboration-Log.md](AI-Collaboration-Log.md) 留原始提示、上下文清单与贡献表；约 1050 汉字，符合“1000 字左右” | 达到优秀档：具体、可核对到测试与提交，不泛谈 AI 好坏 |

> 以上为自查，不是官方评分。自查依据均为仓库真实文件与平台真实运行。

## 3. Issue / 任务看板记录

看板字段：Issue + Labels（`type:*` / `area:*` / `priority:*` / `process` / `ai-assisted`）+ Milestone `v1.0 MVP` + 状态（open/closed by PR）。原始 Issue 正文快照：[`docs/process/issues/`](process/issues/)。

| Issue | 标题 | Labels / 优先级 | 状态 | 关闭 PR |
|---|---|---|---|---|
| [#1](https://github.com/zandwouk/captionfit/issues/1) | [Epic] CaptionFit MVP：把口播稿变成可直接导入剪辑软件的字幕 | type:feature, process, priority:P0 | closed（最终 PR） | [#11](https://github.com/zandwouk/captionfit/pull/11) |
| [#2](https://github.com/zandwouk/captionfit/issues/2) | [Spec] 需求契约、验收标准与 AI 原生工作流 | type:docs, process, priority:P0 | closed | [#7](https://github.com/zandwouk/captionfit/pull/7) |
| [#3](https://github.com/zandwouk/captionfit/issues/3) | [Core] 实现中文优先的字幕切分、折行与时间预算引擎 | type:feature, area:core, priority:P0 | closed | [#8](https://github.com/zandwouk/captionfit/pull/8) |
| [#4](https://github.com/zandwouk/captionfit/issues/4) | [UI] 构建 CaptionFit 工作台与导入导出交互 | type:feature, area:ui, priority:P0 | closed | [#9](https://github.com/zandwouk/captionfit/pull/9) |
| [#5](https://github.com/zandwouk/captionfit/issues/5) | [Quality] 建立单元测试、覆盖率与 GitHub Actions 质量门禁 | type:test, type:ci, priority:P0 | closed（最终 PR） | [#11](https://github.com/zandwouk/captionfit/pull/11) |
| [#6](https://github.com/zandwouk/captionfit/issues/6) | [Release] 上线 GitHub Pages，补齐过程证据与反思报告 | type:docs, process, priority:P1 | closed（最终 PR） | [#11](https://github.com/zandwouk/captionfit/pull/11) |

> Epic #1 的子任务复选框在最终交付时更新为完成；`Closes #1 #5 #6` 由最终文档 PR 关联。说明：gh token 无 `project` scope，未创建 Projects v2；Task board 以 Issues + Labels + Milestone 的真实状态流转为准。

## 4. PR、分支与 AI 贡献记录

原始 PR 描述快照：[`docs/process/prs/`](process/prs/)。

| PR | 分支 → main | 标题 | 合并方式 / SHA | CI | AI 贡献 / 人类职责 |
|---|---|---|---|---|---|
| [#7](https://github.com/zandwouk/captionfit/pull/7) | `docs/requirements-and-workflow` | docs: establish AI-native workflow, contracts, and CI baseline | rebase → `09a42d1` | [pass 52053172396](https://github.com/zandwouk/captionfit/actions/runs/52053172396) | 92% / 8%：人类定目标与选择；AI 文档/图表/基线/CI |
| [#8](https://github.com/zandwouk/captionfit/pull/8) | `feat/core-engine` | feat(core): implement subtitle segmentation, timing and export engine | rebase → `e8ec2e0` | [pass 52053991376](https://github.com/zandwouk/captionfit/actions/runs/52053991376) | 96% / 4%：人类定验收口径；AI 核心/测试/修复 |
| [#9](https://github.com/zandwouk/captionfit/pull/9) | `feat/workbench-ui` | feat(ui): build CaptionFit workbench with live preview and exports | rebase → `41eedd0` | [pass 52055308960](https://github.com/zandwouk/captionfit/actions/runs/52055308960) | 95% / 5%：人类定轻量范围；AI 工作台/测试/QA |
| [#10](https://github.com/zandwouk/captionfit/pull/10) | `ci/pages-deploy` | ci: add verified GitHub Pages deployment workflow | rebase → `aef8b84` | [pass 52055494233](https://github.com/zandwouk/captionfit/actions/runs/52055494233) | 95% / 5%：人类要求可访问；AI 部署/启用/验证 |
| [#11](https://github.com/zandwouk/captionfit/pull/11) | `docs/process-evidence` | docs: complete evidence, test report and reflection | rebase（最终） | 最终 PR Checks | 92% / 8%：人类授权交付；AI 文档/核对/清理 |

合并策略：`gh pr merge --rebase --delete-branch`，保留 Conventional Commits 线性历史；所有 PR 在合并前 CI 绿灯。人类未逐行审查；AI 按用户“自由操控电脑，直接完成所有工作”的授权代执行合并，不将代理自审写成独立人工审查。

## 5. Commits、Actions 与 Pages 证据

### 5.1 Commits

- **15 条 Conventional Commits**（截至最终文档 PR；以 `git log --oneline` 为最终事实）：
  - 初始化/工程基线与契约：5 条（`71ccc51`、`df4f742`、`cfe0f46`、`dbc9bd4`、`09a42d1`）——`chore`/`ci`/`docs`
  - 核心引擎：3 条（`14395c3`、`dcdaa43`、`e8ec2e0`）——`feat`/`test`/`fix`
  - 工作台 UI 与截图：3 条（`6a89473`、`3515744`、`41eedd0`）——`feat`/`test`/`docs`
  - 部署：1 条（`aef8b84`）——`ci`
  - 最终文档/证据：3 条（本 PR）——`docs`
- 无合并垃圾提交（rebase merge 线性）；无 `update`/`final` 类模糊信息；无 force-push main 记录。

### 5.2 Actions

- CI 工作流：[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) → [Actions CI 页面](https://github.com/zandwouk/captionfit/actions/workflows/ci.yml)
- Deploy 工作流：[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) → [Actions Deploy 页面](https://github.com/zandwouk/captionfit/actions/workflows/deploy.yml)
- 已发生的运行（详见 [TestReport.md §3](TestReport.md)）：
  - PR #7–#10 CI 全部 success；合并后 main 每次 CI success；
  - 首次 Deploy [52055637342](https://github.com/zandwouk/captionfit/actions/runs/52055637342) **failure**（Pages 未启用，权限边界）；修复后 [52055768440](https://github.com/zandwouk/captionfit/actions/runs/52055768440) **success**（build 26s + deploy 9s）；
  - 最终文档 PR 的 CI 与合并后的 CI/Deploy 以 Actions 页面最新记录为准。

### 5.3 Pages / 线上验证

- 线上地址：https://zandwouk.github.io/captionfit/ （`build_type=workflow`，HTTPS）
- 线上实测（2026-12-27T04:19:51Z）：HTTP 200；标题、10 镜头/0 风险；SRT 预览与复制/下载一致；VTT；390px `scrollWidth=390`；`badResponses=[]`、`requestFailures=[]`、`consoleErrors=[]`、`pageErrors=[]`。证据：[`docs/process/pages-qa.json`](process/pages-qa.json)。
- 本地生产预览 QA：[`docs/process/browser-qa.json`](process/browser-qa.json)。

## 6. 质量与缺陷证据

- 自动化：6 文件 / **81 tests passed**；All files **97.65% statements / 90.88% branches / 98.95% functions / 98.03% lines**；阈值 85/85/85/80。
- 真实缺陷与回归：`text.ts` 小数/ASCII 引号/DP 硬断、`caption.ts` 错误统计、`index.ts` 类型导出、390px 溢出、favicon 404、首次 Pages 权限失败；见 [Review.md](Review.md) 与 [TestReport.md](TestReport.md)。
- 过程证据原始输出：[`browser-qa.json`](process/browser-qa.json)、[`pages-qa.json`](process/pages-qa.json)、Issue/PR 快照目录。

## 7. 个人大作业（2）可复用过程材料

> 个人版待小组项目完成后再按个人要求改写；本次不单独提交。以下映射供后续直接取材：

| 个人版过程性文件要求 | 已具备的 CaptionFit 材料 |
|---|---|
| 工作流程图及各阶段说明、工具链/插件/环境配置 | [`Workflow.md`](Workflow.md)、[`workflow.png`](images/workflow.png)、[`Toolchain.md`](Toolchain.md)、`.vscode/` |
| 需求规格及验收标准、软件设计文档与架构图 | [`Requirements.md`](Requirements.md)（FR/NFR + 20 条 GWT）、[`Design.md`](Design.md)、[`architecture.png`](images/architecture.png)、[`prototype.png`](images/prototype.png) |
| AI 协作规范、关键提示词与交互记录、实践总结与个人反思 | [`prompt_contract.md`](../prompt_contract.md)、[`AI-Collaboration-Log.md`](AI-Collaboration-Log.md)、[`Reflection.md`](Reflection.md) |
| Git 提交、分支与 PR 记录、代码审查意见与处理 | 本文件 §4、[`Review.md`](Review.md)、[`docs/process/prs/`](process/prs/) |
| 测试用例、测试报告、CI 运行记录 | `src/**/*.test.ts(x)`、[`TestReport.md`](TestReport.md)、Actions 运行链接、QA JSON |
| 可运行软件、安装部署与使用说明 | Pages 线上地址、[`Deployment.md`](Deployment.md)、[`README.md`](../README.md) |
| 总结末尾对未来 AI 支持软件开发的基本判断 | [`Reflection.md`](Reflection.md) §四 |

## 8. 真实性与边界声明

- 本仓库的测试数、覆盖率、运行号、PR 编号、提交、部署链接均来自本次实现的真实输出；最终文档不预写尚未发生的运行号。
- 人类没有逐行审查代码；所有人工职责描述限定为目标、范围、取舍、授权与最终验收；AI 贡献为按 PR 采纳内容的估算，不是精确工时。
- 已发生的失败（核心测试首轮 22 失败、部署首轮 403、窄屏溢出、favicon 404、测试环境 API 缺失）均如实记录并给出修复；没有编造不存在的“幻觉库”或“人工审查”。
- Projects v2 未启用；没有用截图或文字冒充已有看板。

