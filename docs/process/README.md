# 过程记录快照

| 文件 | 说明 |
|---|---|
| `issues/01-epic.md` … `06-release.md` | 创建 GitHub Issues 时的正文快照；实时状态以 GitHub Issues 为准 |
| `prs/pr-07.md` … `pr-10.md` | 创建 PR 时的描述快照（含 AI 贡献比例、人工职责与验证证据）；后续评论/提交以 GitHub PR 页面为准；最终文档 PR 为 #11 |
| `browser-qa.json` | 本地生产预览（`http://127.0.0.1:4173/`）真实 Edge + Playwright 走查输出 |
| `pages-qa.json` | 线上 `https://zandwouk.github.io/captionfit/` 真实浏览器验证输出（2026-12-27T04:19:51Z） |

原始 JSON 由临时 QA 脚本生成，未人工改写结果；脚本依赖 `playwright-core`，不进入项目运行/构建依赖。

