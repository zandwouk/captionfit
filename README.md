# CaptionFit 字幕折行台

> 把口播稿，切成能直接进剪辑软件的字幕。

[![CI](https://github.com/zandwouk/captionfit/actions/workflows/ci.yml/badge.svg)](https://github.com/zandwouk/captionfit/actions/workflows/ci.yml)
[![Deploy](https://github.com/zandwouk/captionfit/actions/workflows/deploy.yml/badge.svg)](https://github.com/zandwouk/captionfit/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=flat-square)](https://zandwouk.github.io/captionfit/)
![Tests](https://img.shields.io/badge/tests-81%20passed-brightgreen?style=flat-square)
![Coverage](https://img.shields.io/badge/coverage-97.65%25%20statements-success?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**CaptionFit** 是一个中文优先、纯浏览器本地处理的字幕切分与时间预算工作台：粘贴没有时间轴的口播稿，按语速、单行字数、每屏行数和单屏时长自动分句、折行、分配时间，并导出可直接导入剪辑软件的 **SRT / VTT**。

> 软件工程课程大作业（1）项目 · 作者：李章韬（[@zandwouk](https://github.com/zandwouk)）· 2026-12-27  
> 公开仓库：https://github.com/zandwouk/captionfit · 在线体验：https://zandwouk.github.io/captionfit/

![CaptionFit 工作台桌面截图](docs/images/app-desktop.png)

*桌面端全页截图（1440px）：输入、六参数、实时统计、风险提示、分镜列表、口径说明与导出操作在同一工作台内闭环。移动端见 [app-mobile.png](docs/images/app-mobile.png)。*

## 在线体验

**https://zandwouk.github.io/captionfit/**

打开即用，无需注册、无需 API Key；打开页面后已有示例口播稿，可直接切到 SRT / VTT 标签复制或下载。

## 它解决什么

口播创作者常先写稿、录音，再进剪辑软件逐句断行、估时间、数字数、控语速。CaptionFit 把这段重复劳动收进一个确定性、可解释的工作台：

- **粘贴即分镜**：按句末标点切句、按句读切分句；中文禁则折行，英文词与小数尽量不拆。
- **按可读字数分配时间**：扣除段间停顿后，用最大余数法把音频总时长精确分给各镜头，不重叠、不超总时长。
- **把风险说清楚**：语速超过上限、单屏时长超过上限、总时长不足以容纳停顿，均有带镜头编号的提示，而不是静默通过。
- **导出可直接用**：SRT（`HH:MM:SS,mmm`）与 WebVTT（`WEBVTT` + `HH:MM:SS.mmm`），支持预览、复制、下载。
- **本地隐私**：文稿只存在浏览器内存与 `localStorage`，无后端、无上传、无外部 AI/TTS 调用。

> **边界说明**：时间轴是按可读字数比例计算的**预算**，不是语音强制对齐；它不会听你的录音，也不会按语气停顿。需要精修时请在剪辑软件中复核。详见 [使用说明与故障排查](docs/Deployment.md)。

## 功能

| 模块 | 能力 |
|---|---|
| 口播稿 | 粘贴编辑、载入示例、清空、导入 `.txt`（≤300KB，非空校验，失败保留原稿，显示来源文件名）；实时显示可读字/显示字 |
| 切分参数 | 音频总时长、单行上限、每屏行数、语速上限、单屏上限、段间停顿；边界值统一由核心层夹取；一键恢复默认 |
| 中文折行 | 闭合标点不落行首、开启标点不落行尾、英文单词/小数不拆、自然断行优先；超长单元安全硬切且不丢字 |
| 时间预算 | 段间停顿、最大余数法精确到毫秒、每镜 CPS 与时长诊断、无效输入不崩溃 |
| 分镜预检 | 镜头数、平均语速、结束时间、风险项四张实时统计卡；分镜卡片展示时码/时长/字数/CPS/实际换行；有风险镜头高亮并写明原因 |
| 导出 | 分镜预览 / SRT / VTT 标签；复制当前格式（失败有中文提示）；下载 `captionfit.srt` / `captionfit.vtt` |
| 草稿 | 自动保存文稿与参数；刷新恢复；损坏/越界草稿安全回退示例；存储不可用不阻塞使用 |
| 界面 | 深色剪辑台视觉；≥1024px 双栏、≤980px 单栏、≤720px 堆叠、390px 无横向溢出；语义标签、键盘焦点、不只靠颜色传达风险 |

## AI 原生工作流

本项目不是“先写代码、最后补文档”，而是按一条可验收的 AI 原生工作流实际推进：**契约化需求 → 原型与设计 → VS Code 本地协作 → 特性分支 / PR → 测试与 CI 门禁 → 部署与复盘**。每个阶段都标明 AI 角色、人工 Gate、输入输出与验收。

![CaptionFit AI 原生工作流](docs/images/workflow.png)

- 详细阶段说明、G1–G6 人工 Gate、契约变更/失败回流见 **[docs/Workflow.md](docs/Workflow.md)**。
- 全局 AI 协作规范见 **[prompt_contract.md](prompt_contract.md)**（另有 `.cursorrules`、`AGENTS.md`、`.github/copilot-instructions.md` 兼容入口）。
- 关键提示词、真实上下文变更、翻车记录见 **[docs/AI-Collaboration-Log.md](docs/AI-Collaboration-Log.md)**。
- 实际执行工具链为 **VS Code 工作区 + Git + GitHub + DeepSeek Harness（DSH）AI 编码代理 + Vitest + GitHub Actions + Pages**；未使用 GitHub Copilot / Cursor / 通义灵码，兼容文件不表示本次使用。

## 系统架构

![CaptionFit 系统架构](docs/images/architecture.png)

```text
React 工作台 UI（src/App.tsx）
        │ rawText + CaptionOptions
        ▼
src/core 纯 TypeScript 引擎
  text.ts    口径统计 / 分句分读 / 中文禁则 + DP 折行
  caption.ts buildSubtitles：镜头打包 / 诊断 / 统计
  timing.ts  最大余数时间预算 / 警告 / 时间格式
  export.ts  toSrt / toVtt
  storage.ts 草稿安全读写
        │ CaptionResult
        ▼
浏览器能力：Clipboard / Blob 下载 / File.text() / localStorage

GitHub Actions：ci.yml（lint → typecheck → test:coverage → build）
                deploy.yml（同质量门禁 → configure-pages → deploy-pages）
```

设计目标、接口、算法（含折行代价与时间预算公式）与取舍见 **[docs/Design.md](docs/Design.md)**；原型图见 [docs/images/prototype.png](docs/images/prototype.png)。

## 工具链

| 环节 | 实际工具 / 版本 | 用途 |
|---|---|---|
| 需求与任务 | GitHub Issues（Labels、Milestone `v1.0 MVP`）、Issue/PR 模板 | Epic + 5 个带 Given-When-Then 的子任务、任务流转、PR 证据 |
| 开发环境 | VS Code 1.151.1、Git 2.53.0、GitHub、Node.js（本地 26.3.1 / CI 22）、npm | 工作区配置 `.vscode/`；分支与提交；GitHub CLI 操作 |
| AI 编程助手 | DeepSeek Harness（DSH）编码代理 | 需求澄清、契约/图表/文档、代码、测试、CI、部署、浏览器 QA |
| 语言与构建 | TypeScript 5.9.3（strict）、React 19.3.1、Vite 7.3.8 | 静态 SPA；`base: './'` 适配 Pages 子路径 |
| 测试 | Vitest 4.1.12、@vitest/coverage-v8、Testing Library 16.3.3、jsdom 27.4.0 | 6 文件 / **81 条**测试；覆盖率阈值 85/85/85/80 |
| 静态检查 | ESLint 9.39.4（flat config）、typescript-eslint 8.77.0、react-hooks / react-refresh | 未使用变量、Hook 规则、Fast Refresh 约束 |
| CI | GitHub Actions（`ci.yml`） | PR / main 自动执行 lint、typecheck、test:coverage、build；上传覆盖率与 `dist` 工件 |
| 部署 | GitHub Actions + GitHub Pages（`deploy.yml`） | `main` push / 手动触发；部署前重跑质量门禁；HTTPS |
| 浏览器走查 | Microsoft Edge + 临时 Playwright-core（不入项目依赖） | 真实桌面 1440px 与 390px 移动视口的功能、下载、剪贴板、溢出与线上验证 |

版本、配置、权限与复现步骤见 **[docs/Toolchain.md](docs/Toolchain.md)**。

## 快速开始

前置：Node.js ≥ 20.19（CI 使用 Node 22）、npm。

```powershell
git clone https://github.com/zandwouk/captionfit.git
cd captionfit
npm ci
npm run dev          # 本地开发，默认 http://127.0.0.1:5173/

npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run test         # Vitest 81 条
npm run test:coverage # 带覆盖率阈值
npm run build        # 生产构建到 dist/
npm run preview      # 本地预览生产构建，默认 http://127.0.0.1:4173/
```

VS Code 用户可直接运行任务 **CaptionFit: 全量质量检查**（等价 `lint && typecheck && test:coverage && build`）。

## 使用说明

1. **写稿或导入**：粘贴口播稿、点“导入 TXT”选择文本文件，或点“载入示例”。
2. **填音频总时长**：以录音实际长度为准。换行视为段落；空行忽略；段内自动分句。
3. **调参**：

| 参数 | 默认 | 范围 | 含义 |
|---|---:|---|---|
| 音频总时长 | 48 秒 | >0 | 时间预算上限 |
| 单行上限 | 16 字 | 4–40 | 每行显示字数（含标点，不含空格） |
| 每屏行数 | 2 行 | 1–4 | 每个镜头最多行数 |
| 语速上限 | 7.5 字/秒 | 1–20 | 超过产生 `CPS_EXCEEDED` 警告 |
| 单屏上限 | 8 秒 | 1–30 | 超过产生 `CUE_TOO_LONG` 警告 |
| 段间停顿 | 80 ms | 0–2000 | 相邻镜头间隔（末镜后不加） |

4. **看预检**：顶部统计实时更新；绿色 = 全部通过，橙色 = 有提示可继续，红色 = 错误（如时长为 0）。橙色/红色原因带镜头编号；有风险镜头有边框、⚠ 与文字。
5. **导出**：切到 SRT / VTT 标签查看完整文本；“复制 SRT/VTT”写入剪贴板；“下载 .srt/.vtt”保存 `captionfit.srt` / `captionfit.vtt`。
6. **刷新恢复**：文稿和参数自动保存在浏览器本地；清理草稿可点“清空” / “恢复默认”。

**口径**：可读字数 = Unicode 字母（汉字、拉丁字母等）与数字，各计 1，标点/空格/符号不计，用于 CPS 与时间分配；显示字数 = 全部非空白字符（含标点），用于行宽。时间分配 = 总时长先扣除 `停顿×(镜头数−1)`，再按可读字数权重用最大余数法分到毫秒。若总时长不足以容纳停顿，忽略停顿并报 `DURATION_TOO_SHORT`。

完整参数/故障排查/部署回滚见 **[docs/Deployment.md](docs/Deployment.md)**。

## 质量与验证

| 验证 | 结果 | 证据 |
|---|---|---|
| 单元 + 组件测试 | **81 / 81 通过**；6 个测试文件 | [docs/TestReport.md](docs/TestReport.md) |
| 覆盖率（阈值 85/85/85/80） | Statements **97.65%** / Branches **90.88%** / Functions **98.95%** / Lines **98.03%** | 同上；`npm run test:coverage` |
| CI | PR #7–#10 与 main 各次 push 全绿 | [Actions CI](https://github.com/zandwouk/captionfit/actions/workflows/ci.yml) |
| Deploy | 首次启用 Pages 失败（403）已真实记录并修复；修复后 success | [成功运行 52055768440](https://github.com/zandwouk/captionfit/actions/runs/52055768440) |
| 真实浏览器本地 QA | 桌面全流程 + 390px（`scrollWidth=390`、溢出 0）；复制/下载内容与预览一致；0 console/page error | [browser-qa.json](docs/process/browser-qa.json) |
| 线上 Pages QA | HTTP 200；10 镜头/0 风险；复制/下载一致；390px 无溢出；坏请求/控制台错误 0 | [pages-qa.json](docs/process/pages-qa.json) |

真实翻车与回归：折行初版把 `3.5` 拆开、ASCII 右引号落行首、短句被硬切；`INVALID_DURATION` 统计不一致；390px 标题溢出；favicon 404；首次 Deploy 权限假设错误。均如实记录于 [Review.md](docs/Review.md)、[TestReport.md](docs/TestReport.md)、[Reflection.md](docs/Reflection.md)。

## GitHub 过程记录

| 证据类型 | 位置 |
|---|---|
| 需求与任务看板 | [Issues #1–#6](https://github.com/zandwouk/captionfit/issues)；Epic 定义范围与成功标准，5 个子任务均带 Given-When-Then 与完成定义；Labels / Milestone `v1.0 MVP`；正文快照在 [`docs/process/issues/`](docs/process/issues/) |
| Pull Requests | [#7 契约/基线](https://github.com/zandwouk/captionfit/pull/7) → [#8 核心引擎](https://github.com/zandwouk/captionfit/pull/8) → [#9 工作台](https://github.com/zandwouk/captionfit/pull/9) → [#10 部署](https://github.com/zandwouk/captionfit/pull/10) → [#11 证据与反思](https://github.com/zandwouk/captionfit/pull/11)；描述含关联 Issue、AI 贡献比例、人工职责与验证证据；快照在 [`docs/process/prs/`](docs/process/prs/) |
| Commits | 线性 **15 条** Conventional Commits（`chore`/`ci`/`docs`/`feat`/`fix`/`test`），rebase merge，无 force-push main；`git log --oneline` 可查 |
| Actions | [CI](https://github.com/zandwouk/captionfit/actions/workflows/ci.yml) 与 [Deploy](https://github.com/zandwouk/captionfit/actions/workflows/deploy.yml) 均真实运行；运行号列表见 [TestReport.md §3](docs/TestReport.md) |
| GitHub Pages | https://zandwouk.github.io/captionfit/ （`build_type=workflow`；[pages-qa.json](docs/process/pages-qa.json)） |
| 说明 | 当前 gh 登录 token 无 `project` scope，**未创建 Projects v2**；任务看板以 Issues 的真实 Labels/Milestone/关闭状态为准，不虚报 Projects 记录 |

逐项对应见 **[docs/Process-Evidence.md](docs/Process-Evidence.md)**。

## 作业交付对照

- [x] `README.md`：项目简介、工具链清单、工作流架构图（[workflow.png](docs/images/workflow.png)）与在线地址
- [x] `prompt_contract.md` / `.cursorrules` / `AGENTS.md`：全局 AI 协作规范、Prompt 模板、DoD
- [x] `src/`：完整 Web 应用源码 + 6 个测试文件 / 81 条自动化测试
- [x] GitHub 记录：Issues #1–#6（GWT、Labels、Milestone）、15 条规范 Commits、PR #7–#11、CI/Deploy 绿灯（首次失败已记录修复）、Pages 线上地址
- [x] `docs/Reflection.md`：约 1000 字反思，含真实翻车与上下文工程、角色认知、最终基本判断
- [x] 额外过程材料：Workflow / Requirements / Design / Toolchain / TestReport / Review / Deployment / AI-Collaboration-Log / Process-Evidence、原型与架构图、真实浏览器 QA JSON

| Rubric 维度 | 对应证据（详见 [Process-Evidence.md §2](docs/Process-Evidence.md)） |
|---|---|
| 工作流设计 20% | 六阶段图 + G1–G6 人工 Gate + 变更/失败回流 + 术语口径与 GWT + 可执行契约 |
| 工具链集成 30% | Issues/Labels/Milestone → Git/VS Code/DSH → PR → Vitest/ESLint/TS → Actions CI → Pages；`Toolchain.md` 记录真实版本、权限与配置 |
| Git & 编码实践 30% | 15 条 Conventional Commits；4 个特性分支 PR + 最终文档 PR；81 测试 100% 通过；高覆盖率；真实缺陷有回归 |
| 反思与总结 20% | 真实折行翻车与部署权限误判；前后上下文/契约变化；提效与沟通成本分析；角色认知与基本判断 |

## 项目结构

```text
captionfit/
├─ .github/
│  ├─ workflows/ci.yml, deploy.yml        # 质量门禁 + Pages 部署
│  ├─ ISSUE_TEMPLATE/task.md              # GWT 任务模板
│  ├─ pull_request_template.md            # AI 贡献 / 验证 / 风险
│  └─ copilot-instructions.md             # 兼容入口（非本次实际工具）
├─ .vscode/                               # 推荐扩展、设置、全量检查任务
├─ docs/
│  ├─ Workflow.md / Requirements.md / Design.md / Toolchain.md
│  ├─ TestReport.md / Review.md / Deployment.md
│  ├─ AI-Collaboration-Log.md / Reflection.md / Process-Evidence.md
│  ├─ images/                             # 工作流、架构、原型、桌面/移动截图
│  ├─ diagrams/                           # 图表 HTML 源文件
│  └─ process/                            # Issue/PR 快照、浏览器 QA JSON
├─ src/
│  ├─ core/                               # 纯 TS 引擎：text/timing/caption/export/storage
│  ├─ App.tsx, styles.css, sample.ts      # 工作台、视觉、示例稿
│  ├─ App.test.tsx                        # 14 条组件测试
│  └─ test/setup.ts                       # jsdom Storage/File.text 测试垫片
├─ prompt_contract.md / .cursorrules / AGENTS.md
├─ package.json / package-lock.json / tsconfig.json / vite.config.ts / vitest.config.ts / eslint.config.js
├─ index.html
├─ LICENSE（MIT）
└─ README.md
```

## 文档索引

| 文档 | 内容 |
|---|---|
| [Workflow](docs/Workflow.md) | 六阶段工作流、AI 角色、人工 Gate、契约变更/失败回路、工具衔接 |
| [Requirements](docs/Requirements.md) | 范围/非目标、术语口径、FR/NFR、20 条 GWT、验收追踪矩阵、风险 |
| [Design](docs/Design.md) | 架构、模块接口、折行 DP、时间预算算法、错误处理、原型与设计取舍 |
| [Toolchain](docs/Toolchain.md) | 真实工具/版本、GitHub 权限、VS Code 配置、触发矩阵、环境问题 |
| [TestReport](docs/TestReport.md) | 81 条测试分布、覆盖率、CI/Deploy 运行、浏览器 QA、缺陷回归 |
| [Review](docs/Review.md) | 审查方式、9 条意见与处理、PR 清单、残余风险 |
| [Deployment](docs/Deployment.md) | 线上部署/回滚、本地安装、使用说明、故障排查 |
| [AI-Collaboration-Log](docs/AI-Collaboration-Log.md) | 人类原始提示、上下文清单、执行轨迹、真实翻车、AI 贡献表 |
| [Reflection](docs/Reflection.md) | 约 1000 字反思：提效、翻车、角色认知、基本判断 |
| [Process-Evidence](docs/Process-Evidence.md) | 交付物清单、Rubric 自查、Issue/PR/Commits/Actions/Pages 证据索引 |

## AI 贡献与人工职责

- **AI 约 93%**：需求澄清与契约/图表/文档起草、核心与 UI 实现、测试、缺陷定位与修复、CI/部署配置、真实浏览器 QA、证据整理。
- **人类约 7%**：提出课程目标与“对照 Rubric 完美完成”的标准、在候选中选定 CaptionFit、明确“轻量优先、重心在完成作业”、授权 AI 直接执行与代合并、最终验收交付。
- **如实说明**：人类未逐行编写代码，也未做独立逐行人工 Code Review；各 PR 描述与 [AI-Collaboration-Log](docs/AI-Collaboration-Log.md) 已写明“AI 自审 + 自动化门禁 + 用户授权合并”，不把 AI 操作伪装为人工审查。贡献比例为按实际采纳内容的估算，不是精确工时。

## 边界与后续

- 不做语音识别、强制对齐、翻译、视频渲染、账号/云同步、外部 AI 调用；时间轴是预算而非语音对齐。
- 分句/折行为中文口播稿的确定性启发式，不承诺处理所有英文缩写、复杂排版；长 token 有硬切保护。
- 未做 Firefox/Safari 真机与逐像素全宽度矩阵测试；390px/1440px 已验证。
- 后续可演进：导入现有 SRT 重排、可选舒适语速、导出 ASS、UAX #14 断行、离线 PWA。

## License

[MIT](LICENSE) © 2026 李章韬 (zandwouk)
