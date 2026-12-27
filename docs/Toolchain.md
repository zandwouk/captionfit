# 工具链组合与环境配置

> 配套工作流：[`Workflow.md`](Workflow.md) · 架构：[`Design.md`](Design.md) · 运行说明：[`../README.md`](../README.md)

## 1. 真实工具链清单

> 以下均为本项目实际使用的工具与版本；未在应用开发中使用的工具不列入“已使用”。

| 环节 | 工具 / 版本 | 在本项目中的实际用途 | 证据 |
|---|---|---|---|
| 需求与任务管理 | **GitHub Issues**（Labels、Milestone `v1.0 MVP`）、PR 模板、Issue 模板、`docs/process/` 快照 | 6 个契约化 Issue（Epic + 5 子任务）、验收标准、PR 描述与 AI 贡献声明、过程留档 | [Issue #1–#6](https://github.com/zandwouk/captionfit/issues)、`docs/process/issues/` |
| 代码托管与协作 | **GitHub 公开仓库** `zandwouk/captionfit`、Pull Requests、GitHub Actions | 全部源码/文档；4 个已完成 PR + 最终文档 PR；CI/Pages 运行；合并采用 rebase 保留 Conventional Commits | [仓库](https://github.com/zandwouk/captionfit)、`docs/Process-Evidence.md` |
| 开发环境 | **VS Code 1.151.1**、**Git 2.53.0**、Node.js（本地 v26.3.1 / CI Node 22）、npm 12.0.2、GitHub CLI 2.102.0 | 工作区配置（`.vscode/`）、任务/推荐扩展、Git 分支与提交、GitHub CLI 建 Issue/PR/查看 Actions/Pages | `.vscode/`、`.github/`、`package.json` |
| AI 编程助手（实际） | **DeepSeek Harness（DSH）编码代理** | 需求澄清、契约/图表/文档起草、核心与 UI 实现、测试与修复、CI/部署配置、浏览器 QA、证据整理 | `docs/AI-Collaboration-Log.md`、全部 PR 描述 |
| 测试框架 | **Vitest 4.1.12** + **@vitest/coverage-v8 4.1.12** + **jsdom 27.4.0** | 6 个测试文件、81 条测试；核心纯函数、组件交互、存储异常、覆盖率阈值 | `vitest.config.ts`、`src/**/*.test.ts(x)` |
| 组件与交互测试 | **@testing-library/react 16.3.3**、**@testing-library/jest-dom 6.10.0**、**@testing-library/user-event 14.6.15** | 真实 DOM 语义查询、表单输入、TXT 上传、剪贴板/Blob mock、草稿恢复 | `src/App.test.tsx`、`src/test/setup.ts` |
| 静态检查 | **TypeScript 5.9.3**（strict）、**ESLint 9.39.4**（flat config）、typescript-eslint 8.77.0、eslint-plugin-react-hooks 7.1.1、eslint-plugin-react-refresh 0.4.26 | 类型安全、未使用变量、Hook 规则、Fast Refresh 约束 | `tsconfig.json`、`eslint.config.js`、CI |
| 构建与运行 | **Vite 7.3.8**、**@vitejs/plugin-react 5.2.0**、**React 19.3.1**、**TypeScript 5.9.3** | 纯前端 SPA；`base: './'` 适配 Pages 子路径；产物 `dist/`（约 248 KB JS / 18 KB CSS，gzip 78.7 KB / 5.0 KB） | `vite.config.ts`、`npm run build` |
| CI 流水线 | **GitHub Actions** + `actions/checkout@v4`、`actions/setup-node@v4`、`actions/upload-artifact@v4` | 每次 push/PR 到 main：安装、lint、typecheck、test:coverage、build；上传覆盖率与 `dist` 工件 | `.github/workflows/ci.yml`、`docs/TestReport.md` |
| 部署 | **GitHub Pages** + `actions/configure-pages@v5`、`actions/upload-pages-artifact@v3`、`actions/deploy-pages@v4` | `main` push / 手动触发构建并部署；环境 `github-pages`；线上地址 | `.github/workflows/deploy.yml`、`docs/Deployment.md` |
| 真实浏览器走查 | **Microsoft Edge** + 临时 `playwright-core 1.66.1`（不进入项目依赖） | 1440px / 390px 真实渲染、复制/下载/导入/刷新/布局溢出检查、线上 Pages 复验 | `docs/process/browser-qa.json`、`docs/process/pages-qa.json` |

### 1.1 关于 AI 助手的如实说明

- 本次实际执行编码与研究的是 **DSH**；`.cursorrules`、`.github/copilot-instructions.md` 是为未来协作者保留的兼容入口，**不表示本次使用了 Cursor / GitHub Copilot / 通义灵码**。
- VS Code 用于本地工作区与人工可接管环境（推荐扩展、任务、设置已提交）；本次自动化执行通过 DSH 与共享文件系统完成，所有 PR 与文档均按此事实描述。
- 作业任务 2 要求“VS Code + Git + GitHub，结合 AI 编程助手”：本项目为 **VS Code（已配置工作区）+ Git + GitHub + DSH AI 编码代理**，AI 助手选择的是题目示例之外的真实可用代理。

## 2. GitHub 与权限配置

| 项目 | 实际配置 / 状态 |
|---|---|
| 仓库 | 公开：`https://github.com/zandwouk/captionfit` |
| 登录账号 | `zandwouk`（gh CLI 登录，scopes：`gist`、`read:org`、`repo`、`workflow`） |
| Pages | `build_type=workflow`，由 `deploy.yml` 发布，HTTPS |
| 提交身份 | 本地仓库配置 `李章韬 <249888201+zandwouk@users.noreply.github.com>`，不公开个人 QQ 邮箱 |
| 分支策略 | `main` 保持线性；功能分支 → PR → rebase 合并 → 删除分支；不在 main 直接重写历史 |
| Issue 管理 | Labels：`type:feature/docs/test/ci/chore`、`area:core/ui`、`priority:P0/P1`、`process`、`ai-assisted`；Milestone `v1.0 MVP` |
| 当前限制 | 本地 gh token 无 `project` scope，未创建 GitHub Projects v2 看板；采用 Issues + Labels + Milestone 作为真实任务看板，未虚报 Projects 记录 |

> 备注：本机原有 Git 代理在开始时可连接后恢复；首次 push 曾因代理瞬断失败，随后改用可用代理重试成功，未改写已发布历史。该环境细节不影响仓库复现。

## 3. 工作区配置（`.vscode/`）

- `extensions.json`：推荐安装 ESLint、Vitest Explorer、GitHub Pull Requests、GitHub Actions 扩展（仅为推荐项，不声称已安装）。
- `settings.json`：保存时执行 ESLint 修复、使用项目 TypeScript SDK、LF 换行、排除 `coverage` / `dist` 搜索。
- `tasks.json`：
  - `CaptionFit: 全量质量检查` → `npm run lint && npm run typecheck && npm run test:coverage && npm run build`
  - `CaptionFit: 启动开发服务器` → `npm run dev`

## 4. 自动化触发矩阵

| 事件 | 触发工作流 | 自动执行 | 产物 / 结果 |
|---|---|---|---|
| 向 PR 目标 `main` push | `ci.yml` | checkout → Node 22 → `npm ci` → lint → typecheck → test:coverage → build → 上传工件 | PR Check 绿/红；`coverage-report-*`、`captionfit-dist-*` 工件保留 14 天 |
| push 到 `main` | `ci.yml` | 同上 | main 最新提交的 CI 绿灯与工件 |
| push 到 `main` | `deploy.yml` | 重新执行质量门禁 → 配置 Pages → 上传 Pages 工件 → 部署 | 更新线上静态站点 |
| 手动 `workflow_dispatch` | `ci.yml` / `deploy.yml` | 同上 | 可用于复验/回滚式重发 |

关联规则：PR 描述使用模板要求关联 Issue、验证命令、AI 贡献比例与人工职责；CI 红灯不合并；部署前再次运行同一质量门禁，避免“CI 红但线上已更新”。

## 5. 从零复现环境

前提：Node.js ≥ 20.19、npm、Git；GitHub CLI（可选，用于复现 PR/Actions 操作）。

```powershell
git clone https://github.com/zandwouk/captionfit.git
cd captionfit
npm ci
npm run dev          # http://127.0.0.1:5173/
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npm run preview      # http://127.0.0.1:4173/
```

如需在另一个 GitHub 仓库复现部署：

1. fork 或推送仓库到自己的账号；
2. 在仓库 Settings → Pages 选择 **GitHub Actions**，或调用 `POST /repos/{owner}/{repo}/pages` 设置 `build_type=workflow`；
3. 推送到 `main`，等待 `Deploy to GitHub Pages` 绿灯；地址为 `https://<owner>.github.io/<repo>/`。

## 6. 为什么选择这套组合（取舍）

- **GitHub 全家桶**：Issues、PR、Actions、Pages 在同一事实源里，证据链从需求到线上不需要跨系统拼接。
- **Vite + React + TypeScript**：构建快（约 0.5s），生态成熟，Vitest 与其共享配置；对课程规模不引入 Next.js 等后端/路由复杂度。
- **自写测试 + 覆盖率阈值**：项目逻辑可完全确定性验证，不依赖外部 API；无需 E2E 云服务，轻量浏览器 QA 作为补充。
- **无外置状态/图标/样式库**：运行依赖只有 React；CSS 变量与内联 SVG 保持包小、可控、可读。
- **明确不引入**：后端、数据库、AI/语音 API、账户系统、图表库、Tailwind 等；课程时间应花在契约、实现、测试与证据闭环上。

## 7. 环境/工具相关问题与处理

| 问题 | 影响 | 处理 |
|---|---|---|
| Git 全局代理 `127.0.0.1:23333` 在首次 push 瞬间不可达 | push 失败，但提交已在本地 | 等待代理恢复后重试，成功推送；不改写历史 |
| GitHub Actions 首次部署 `configure-pages` 无法创建 Pages | Deploy 第 1 次失败：`Resource not accessible by integration` | 用仓库所有者 token 调 `POST /repos/zandwouk/captionfit/pages`（`build_type=workflow`）启用 Pages 后重跑部署成功；记录于 `docs/Review.md` |
| 本地 Node 26 的 `localStorage` 实验占位 / jsdom 缺少 `File.text()` | 组件测试环境异常，非生产缺陷 | 仅在 `src/test/setup.ts` 注入测试垫片；生产代码仍走标准浏览器 API |
| Windows 剪贴板把 LF 转为 CRLF | 真实浏览器读回内容与预览换行不同 | 属平台规范行为；浏览器 QA 比较前统一换行，证明文本内容一致 |
| `actions/deploy-pages@v4` 使用 Node 20 被强制升级到 Node 24 | CI annotation 警告，不影响成功 | 记录为工具链维护提示；待官方 action 更新后跟进 |

