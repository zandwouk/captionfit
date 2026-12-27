## 目标

把可用产物、部署地址和可信过程证据统一到一个公开仓库，按大作业评分标准完成最终验收。

## 范围

- GitHub Pages 部署（GitHub Actions 构建并发布 `dist/`）
- README：项目简介、在线地址、功能、工具链、工作流图、快速开始、使用说明、目录结构、证据索引
- `docs/Reflection.md`：约 1000 字，覆盖提效分析、真实翻车/缺陷记录、角色认知
- `docs/TestReport.md`、`docs/Toolchain.md`、`docs/Review.md`、`docs/Deployment.md`、`docs/AI-Collaboration-Log.md`、`docs/Process-Evidence.md`
- 应用桌面/移动端截图、工作流/架构/原型图
- 最终逐项核对 Rubric 与交付物清单

## 验收标准（Given-When-Then）

- **AC-REL-1** Given 仓库公开，When 访问 `https://zandwouk.github.io/captionfit/`，Then 应用可加载、示例可预览且 SRT 可复制。
- **AC-REL-2** Given 读者只打开 README，When 浏览 3 分钟，Then 能理解项目、看到工作流图并找到运行、使用和过程证据入口。
- **AC-REL-3** Given 评分老师核查过程，When 查看 Issues、PR、Commits、Actions 与 docs，Then 能建立“需求 → 代码 → 测试 → CI → 部署”的对应关系。
- **AC-REL-4** Given 阅读反思报告，When 核对具体事件与仓库记录，Then 时间、提交或 PR 能相互印证，没有编造的翻车或虚标贡献。

## 非目标

- 不制作宣传视频、不购买域名
- 不追求业务复杂度或商业级 SLA

## 完成定义

Pages 可访问；CI 与 Deploy 均成功；README 链接无死链；所有交付物清单勾选完毕。

