# 代码审查与缺陷处理记录

> 说明：本课程项目由用户授权 AI 代理执行，**没有独立的人类逐行 Code Review**。以下记录区分三类真实动作：① 自动化门禁；② AI 辅助自审（逐契约、逐测试、真实浏览器走查）；③ 用户目标/范围确认与合并授权。文档不把 AI 自审写成“人工独立评审”。

## 1. 审查范围与方式

| 维度 | 做法 | 证据 |
|---|---|---|
| 契约一致性 | 对照 `Requirements.md` AC-03–AC-18 逐条核对测试/实现 | `docs/TestReport.md` 追踪表 |
| 类型/风格/复杂度 | TypeScript strict + ESLint（含 hooks/refresh） | CI lint/typecheck 日志 |
| 核心逻辑 | 逐分支阅读 `text.ts`、`timing.ts`、`caption.ts`，运行边界/反例 | 67 条核心测试；缺陷 #1–#3 |
| 界面与交互 | Testing Library 语义查询 + Edge 真实浏览器走查（桌面/390px） | 14 条组件测试；`docs/process/browser-qa.json` |
| 部署与权限 | 检查工作流触发、最小权限、Pages 配置与线上资源 | `deploy.yml`、Deploy 运行、`pages-qa.json` |
| 证据真实性 | 核对测试数、覆盖率、运行号、PR/AI 比例与真实输出 | `Process-Evidence.md`、Actions、`git log` |

## 2. 审查意见与处理结果

| ID | 级别 | 位置 / 场景 | 审查意见（问题） | 处理 | 验证 / 证据 |
|---|---|---|---|---|---|
| R-01 | 高 | `src/core/text.ts` tokenizer | 初版把小数 `3.5` 拆成 `3.` / `5`，并把英文右引号当独立单元，折行后可能落到下一行行首；违反“数字/英文词尽量完整、右引号不落行首”的契约 | 数字内部小数点纳入同一 ASCII 单元；ASCII 单/双引号按前文上下文判开闭，闭合引号吸前单元；补回归用例 | `text.test.ts`“英文单词与数字保持完整”“英文句子之间不会粘连，右引号吸附前文”通过；PR #8 |
| R-02 | 高 | `src/core/text.ts` DP 折行 | 初版只优化 `(limit-width)^2`，为追求行宽均衡把三个短句在句中切开挤进 2 行，导致镜头打包误判、阅读割裂 | 引入非自然断行惩罚 36，空格后/句读后为自然断行；更新 `Design.md` 算法说明；增加短句打包/拆镜断言 | `caption.test.ts` 2 条折行相关用例通过；PR #8 |
| R-03 | 中 | `src/core/caption.ts` 错误返回 | `INVALID_DURATION` 时 `issues` 有 1 条 error，但 `stats.errorCount=0`，UI 风险统计不一致 | 早返回统计改为 `errorCount: 1`；补断言 | `caption.test.ts` 无效时长用例通过；PR #8 |
| R-04 | 中 | `src/core/index.ts` 公共导出 | `StorageLike`、`CaptionDraft` 未从 barrel 导出，测试/调用方 `tsc` 失败 | 增加 `export type` 并从公共入口导入 | `npm run typecheck` 通过；提交 `e8ec2e0` |
| R-05 | 中 | `src/App.tsx` + `styles.css` 响应式 | 标题强调部分 `inline-block` 使 12 字长句无法换行，390px 视口会横向溢出；同时窄屏字号过大导致孤字 | 强调部分改行内换行并加下划线；窄屏字号/字距调整；local badge 窄屏显示“本地处理” | Edge 390px QA：`scrollWidth=390`、溢出元素 0；`app-mobile.png` |
| R-06 | 低 | `index.html` | 缺少 favicon，真实浏览器首轮 QA 产生 404 console error | 增加内联 SVG favicon（lime 底、三条 caption bar） | 本地与线上 QA `consoleErrors=[]` |
| R-07 | 中 | `.github/workflows/deploy.yml` / Pages | 首次 Deploy 失败：`configure-pages` 以 GITHUB_TOKEN 创建 Pages 站点返回 403 `Resource not accessible by integration`；AI 误以为 `enablement: true` 足以创建 | 用仓库所有者 token 调 API 启用 Pages（`build_type=workflow`），重跑部署成功；在 Toolchain/TestReport/Reflection 记录真实假设错误 | Deploy [52055768440](https://github.com/zandwouk/captionfit/actions/runs/52055768440) 成功；线上 `pages-qa.json` 通过 |
| R-08 | 低 | `src/test/setup.ts` | Node 26 实验性全局 `localStorage` 遮蔽 jsdom 实现；jsdom 缺 `File.text()`，组件测试无法按真实 API 工作 | 仅在测试 setup 注入内存 Storage 与 FileReader 版 `File.text()`；不改生产代码 | 测试 81/81 通过；README/Toolchain 说明 |
| R-09 | 提示 | 依赖与范围 | 运行依赖仅 `react`/`react-dom`；未引入状态库、图表库、后端或 AI API；界面与逻辑分层 | 保持 `src/core` 无 DOM/React 依赖；确认 `package.json` 与架构一致 | `docs/Design.md`、`npm ls --depth=0` |

> R-01–R-03 为 PR #8 合并前测试阶段真实失败并修复；R-04 为 typecheck 真实失败；R-05/R-06 为真实浏览器走查发现；R-07 为真实部署失败。均未隐藏失败或把失败状态带入 main。

## 3. PR 审查清单

| PR | 范围 | CI | AI 贡献估算 | 人工职责 / 合并方式 | 结论 |
|---|---|---|---:|---|---|
| [#7](https://github.com/zandwouk/captionfit/pull/7) | 需求契约、工作流/设计、AI 规范、CI 基线 | pass | ~92% | 用户选定方向/范围与授权；AI 代执行 rebase 合并 | 通过 |
| [#8](https://github.com/zandwouk/captionfit/pull/8) | 核心引擎与 67 条核心测试 | pass | ~96% | 用户目标/范围；无人工逐行审查；AI 按授权合并 | 通过 |
| [#9](https://github.com/zandwouk/captionfit/pull/9) | 工作台 UI、14 条组件测试、截图 | pass | ~95% | 用户产品边界/授权；AI 自审 + 浏览器 QA；AI 按授权合并 | 通过 |
| [#10](https://github.com/zandwouk/captionfit/pull/10) | Actions Pages 部署与线上验证 | pass + Deploy pass | ~95% | 用户交付目标；AI 启用 Pages/复验/合并 | 通过 |
| [#11](https://github.com/zandwouk/captionfit/pull/11) | 证据文档、测试/审查/反思、最终索引 | pass | ~92% | 用户“直接完成”的授权；AI 整理；最终交付由用户验收 | 通过（合并后生效） |

合并策略：rebase merge 保留 Conventional Commits 线性历史；未启用强制分支保护/必需审批（个人课程仓库，当前 gh token 无管理员设置需求）；不伪称 GitHub 强制保护。

## 4. 仍需注意的风险

1. **人工审查缺口**：所有代码与测试由 AI 生成并按契约自检，用户当前主要通过目标/范围与授权参与；若用于生产，应补独立人工代码审查与安全评估。
2. **启发式边界**：分句、折行、时间预算均为确定性启发式，不保证所有英文缩写、复杂排版、语气停顿；产品定位与文档已明示。
3. **上游 Actions 运行时维护**：`deploy-pages@v4` 的 Node 20 弃用警告需后续跟进官方版本。
4. **测试环境差异**：本地 Node 26 + jsdom 需要垫片；CI Node 22 稳定通过；真实浏览器走查覆盖 Edge，不含 Safari/Firefox。
