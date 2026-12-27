## 目标

把质量要求写进自动化门禁：每次 push / PR 都执行 lint、类型检查、带覆盖率的测试与生产构建，并让失败无法被忽略。

## 范围

- ESLint 9 flat config（TypeScript、React Hooks、React Refresh）
- TypeScript 严格模式与 `typecheck` 脚本
- Vitest + jsdom + Testing Library + v8 coverage
- 覆盖率阈值写入配置，CI 使用 `npm run test:coverage`
- GitHub Actions `ci.yml`：Node 22、`npm ci`、lint、typecheck、test:coverage、build，上传 coverage 与 dist 工件
- Actions 触发：`pull_request` 与 `push` 到 `main`

## 验收标准（Given-When-Then）

- **AC-QA-1** Given 存在 TypeScript 类型错误，When 运行 CI，Then `typecheck` 步骤失败。
- **AC-QA-2** Given 存在未使用变量或 Hook 规则违规，When 运行 CI，Then `lint` 步骤失败。
- **AC-QA-3** Given 覆盖率低于配置阈值，When 运行 `test:coverage`，Then 命令以非零状态退出。
- **AC-QA-4** Given PR 指向 `main` 且代码合法，When CI 运行，Then 所有步骤通过并产生可下载工件。
- **AC-QA-5** Given `main` 上最近一次提交，When 查看 Actions，Then CI 为绿灯且提交 SHA 可对应。

## 非目标

- 不引入重型 E2E 云服务；功能验证采用组件测试 + 人工浏览器走查
- 不强制部署预览环境

## 完成定义

CI 与部署工作流真实运行成功；测试报告记录运行号、提交 SHA 与覆盖率数字。

