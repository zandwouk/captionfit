# 测试报告

> 运行日期：2026-12-27（Asia/Shanghai）  
> 被测版本：`main` @ `aef8b84`（测试与 81 条用例自该版本起未变；最终文档 PR 仅新增 Markdown/JSON 证据）  
> 配套证据：[`browser-qa.json`](process/browser-qa.json)、[`pages-qa.json`](process/pages-qa.json)、[`Review.md`](Review.md)

## 1. 测试策略

| 层级 | 范围 | 工具 | 是否进 CI |
|---|---|---|---|
| 核心单元测试 | 统计口径、分句分读、折行禁则/DP、镜头打包、时间分配、警告/错误、SRT/VTT、草稿读写 | Vitest 4.1.12 + v8 coverage | 是（`npm run test:coverage`） |
| 工作台组件测试 | 默认态、输入联动、风险、空态、标签切换、复制、下载、TXT 导入、草稿恢复/损坏回退 | Testing Library + jsdom + user-event | 是 |
| 静态质量门禁 | 类型与 lint | TypeScript strict、ESLint 9 | 是 |
| 构建验证 | 生产构建与 Pages 产物 | Vite 7.3.8 | 是 |
| 真实浏览器功能走查 | 桌面 + 390px 移动、剪贴板、下载、文件导入、刷新、线上资源 | Edge + Playwright-core（临时 QA，不入依赖） | 否（人工触发并留档 JSON/截图） |
| 线上验证 | Pages URL 200、资源 404=0、核心导出、移动端溢出 | Edge + Playwright-core | 否（发布后人工触发并留档） |

## 2. 自动化测试结果

### 2.1 汇总

```text
Test Files  6 passed (6)
     Tests  81 passed (81)
  Duration  ~8s（含 jsdom 启动/覆盖率）
```

执行命令（本地 Node v26.3.1；CI 使用 Node 22）：

```powershell
npm run lint            # exit 0
npm run typecheck       # exit 0
npm run test:coverage   # 81 passed；覆盖率阈值 85/85/85/80 全部通过
npm run build           # 37 modules transformed；dist 产出成功
```

### 2.2 用例分布（6 文件 / 81 条）

| 测试文件 | 条数 | 覆盖的验收标准 / 重点用例 |
|---|---:|---|
| `src/core/text.test.ts` | 24 | AC-03/04/05；可读字数 vs 显示字数、CRLF/空白规范化、句末/句读切分、连续标点、小数不切句、中文禁则、英文词不拆、长单元硬切、ASCII 引号、空文本、非法行宽 |
| `src/core/timing.test.ts` | 14 | AC-08/09/10；最大余数法、平局按索引、权重比例、段间停顿、末镜不留停顿、时长不足回退、`CPS_EXCEEDED` / `CUE_TOO_LONG` / 零时长 Infinity、时间格式 |
| `src/core/caption.test.ts` | 15 | AC-03/06/07/10/11；选项夹取、短句打包、超行拆镜、段落不合并、英文句间空格、无标点长句切块不丢字、统计与告警、空稿/无效时长、返回有效 options |
| `src/core/export.test.ts` | 5 | AC-12；SRT 逗号毫秒、VTT 文件头与点号毫秒、多行保序、重新编号、空结果 |
| `src/core/storage.test.ts` | 9 | AC-17；草稿往返、缺失/坏 JSON/错误结构、每项越界、空稿保存、读写抛异常、默认 localStorage、默认常量不可变 |
| `src/App.test.tsx` | 14 | AC-13–AC-18；默认态、清空/示例、默认参数、文稿+参数联动、多条告警折叠、无效时长错误态、标签/复制、剪贴板失败、下载文件名/Blob、下载异常、TXT 成功/空/超大/读取失败、草稿恢复/损坏回退 |

### 2.3 覆盖率（Vitest v8）

| 文件 | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| **All files** | **97.65%** | **90.88%** | **98.95%** | **98.03%** |
| `src/App.tsx` | 97.72% | 93.81% | 97.36% | 99.15% |
| `src/sample.ts` | 100% | 100% | 100% | 100% |
| `src/core/caption.ts` | 100% | 94.87% | 100% | 100% |
| `src/core/export.ts` | 100% | 100% | 100% | 100% |
| `src/core/storage.ts` | 95.65% | 97.43% | 100% | 95.00% |
| `src/core/text.ts` | 96.33% | 82.64% | 100% | 96.44% |
| `src/core/timing.ts` | 100% | 100% | 100% | 100% |
| `src/core/types.ts` | 100% | 100% | 100% | 100% |
| `src/core/index.ts` | 0%* | 0%* | 0%* | 0%* |

> 阈值（`vitest.config.ts`）：statements 85 / branches 80 / functions 85 / lines 85。  
> *`src/core/index.ts` 是纯 `export ... from` barrel，运行时无可执行语句，v8 显示 0%；未将其从统计中排除，整体仍远超阈值。未覆盖分支主要是纯防御性分支（如无效非有限输入、极短停顿回退中的不可达组合）与 App 的空值保护。

## 3. CI 与部署运行记录（真实链接）

| 对应变更 | 工作流 | 结果 | 运行 |
|---|---|---|---|
| PR #7（契约/基线） | CI | pass（27s） | [52053172396](https://github.com/zandwouk/captionfit/actions/runs/52053172396) |
| PR #7 合并后 main `09a42d1` | CI | pass | [52053404801](https://github.com/zandwouk/captionfit/actions/runs/52053404801) |
| PR #8（核心引擎） | CI | pass（25s） | [52053991376](https://github.com/zandwouk/captionfit/actions/runs/52053991376) |
| PR #8 合并后 main `e8ec2e0` | CI | pass | [52055214029](https://github.com/zandwouk/captionfit/actions/runs/52055214029) |
| PR #9（工作台） | CI | pass（23s） | [52055308960](https://github.com/zandwouk/captionfit/actions/runs/52055308960) |
| PR #9 合并后 main `41eedd0` | CI | pass | [52055415691](https://github.com/zandwouk/captionfit/actions/runs/52055415691) |
| PR #10（部署工作流） | CI | pass（27s） | [52055494233](https://github.com/zandwouk/captionfit/actions/runs/52055494233) |
| PR #10 合并后 main `aef8b84` | CI | pass | [52055637298](https://github.com/zandwouk/captionfit/actions/runs/52055637298) |
| 首次 Pages 部署（未启用 Pages） | Deploy | **failure**（Configure Pages 403；真实事故，已修复） | [52055637342](https://github.com/zandwouk/captionfit/actions/runs/52055637342) |
| 启用 Pages 后手动重跑 | Deploy | **pass**（build 26s + deploy 9s） | [52055768440](https://github.com/zandwouk/captionfit/actions/runs/52055768440) |

> 其余 main 运行（最终文档合并触发的 CI/Deploy）请在 [Actions](https://github.com/zandwouk/captionfit/actions) 查看最新记录；本报告不预写尚未发生的运行号。

### 3.1 真实缺陷与回归

| 缺陷 | 发现方式 | 回归验证 |
|---|---|---|
| 小数 `3.5` 被拆成 `3.` / `5`，英文右引号可能落行首 | `text.test.ts` 初跑断言失败 | 新增/保留 `wrapText` 小数、ASCII 引号用例；全套通过 |
| DP 过度追求行宽均衡，把多个短句在句中切开挤进少行 | `caption.test.ts` 折行/打包断言失败 | 增加句读自然断行惩罚与“超过单屏行数时拆镜”用例 |
| `INVALID_DURATION` 时 `stats.errorCount` 为 0 | `caption.test.ts` 断言失败 | 修复早返回统计并保留断言 |
| barrel 未导出 `StorageLike` / `CaptionDraft` 导致 tsc 失败 | `npm run typecheck` | 补导出并重新全量检查 |
| 390px 标题 `inline-block` 横向溢出 | 真实浏览器 390px 视口检查 | 改为行内换行 + 窄屏字号调整；QA `scrollWidth=390`、溢出元素 0 |
| favicon 404 导致控制台错误 | 真实浏览器 QA 收集 console | 内联 SVG favicon；本地与线上 `consoleErrors=[]` |
| 首次部署 `configure-pages` 403 | Deploy 运行日志 | 通过仓库 API 启用 Pages 后重跑成功；记录于 Review/Toolchain |

## 4. 真实浏览器功能走查

### 4.1 本地生产预览（`http://127.0.0.1:4173/`）

证据：[`docs/process/browser-qa.json`](process/browser-qa.json)；浏览器 Edge + Playwright-core。

| 检查 | 结果 |
|---|---|
| 首次加载 | 10 镜头、风险 0、平均 4.3 字/秒、结束 00:48.0、`risk-banner=ok` |
| 标签 / 导出格式 | SRT 以 `1\n00:00:00,000 --> 00:00:06,258` 开头；VTT 以 `WEBVTT\n\n` 开头且 `00:00:00.000 --> 00:00:06.258` |
| 复制 VTT | 系统剪贴板 565 字符，与预览一致（Windows LF→CRLF 规范化后比较）；提示“已复制 VTT” |
| 下载 SRT | 文件名 `captionfit.srt`，1000 bytes，内容与预览一致 |
| TXT 导入 | 真实文件 `browser-import.txt` → 文本替换为“导入第一句。导入第二句。”、来源显示文件名、提示成功 |
| 警告联动 | 调低语速/单屏上限后风险 1、`risk-banner=warn`、1 个 `cue--warning` |
| 刷新恢复 | 刷新后导入稿、单屏上限=1、语速上限=1 恢复，仍为 warn |
| 重置 | “恢复默认”+“载入示例” → 10 镜头、语速上限 7.5、风险 ok |
| 390px 视口 | `innerWidth=390`、`scrollWidth=390`、溢出元素=0、body 高度 2962；SRT 标签可打开 |
| 控制台 / 页面异常 | `consoleErrors=[]`、`pageErrors=[]` |

### 4.2 线上 GitHub Pages（`https://zandwouk.github.io/captionfit/`）

验证时间：2026-12-27T04:19:51Z（北京时间 12:19:51）；证据：[`pages-qa.json`](process/pages-qa.json)。

| 检查 | 结果 |
|---|---|
| HTTP 与标题 | `200`；标题 `CaptionFit 字幕折行台`；资源 4xx/5xx=0、失败请求=0 |
| 线上首屏 | 10 镜头、风险 0、标题文案正确 |
| 线上导出 | SRT 预览 578 字符；剪贴板与预览一致；下载 `captionfit.srt` 与预览一致；VTT 预览 565 字符 |
| 线上移动端 | 390px：`innerWidth=390`、`scrollWidth=390`；SRT 标签可用 |
| 控制台 / 页面异常 | `consoleErrors=[]`、`pageErrors=[]` |

## 5. 验收标准追踪（实测）

| AC | 自动化 / 人工证据 | 结果 |
|---|---|---|
| AC-01、AC-02 | 文档走查、Issue #2/#7 | 通过 |
| AC-03–AC-07 | `text.test.ts`、`caption.test.ts` | 通过 |
| AC-08–AC-11 | `timing.test.ts`、`caption.test.ts` | 通过 |
| AC-12 | `export.test.ts` + 线上 SRT/VTT | 通过 |
| AC-13–AC-16 | `App.test.tsx` + 浏览器 QA | 通过 |
| AC-17 | `storage.test.ts` + `App.test.tsx` + 浏览器刷新 | 通过 |
| AC-18 | 390px 真实视口 QA + 移动截图 | 通过 |
| AC-19 | Actions CI / Deploy 绿灯 + Pages 线上验证 | 通过 |
| AC-20 | 本文、Review、Process-Evidence 与真实链接对账 | 通过 |

## 6. 未覆盖范围与残余风险

- 未做 Firefox / Safari 真机测试；目标为现代 Chromium / 标准 Web API，Playwright 仅用 Edge。
- 自动化 E2E 脚本在本地临时运行并留档 JSON，不随项目 CI 安装浏览器；CI 中的组件/单元测试是稳定门禁。
- 分句/折行是启发式（非 UAX #14 完整实现），极端英文缩写、超长 URL 等未纳入承诺；长 token 有硬切保护。
- 时间分配不做语音对齐，不能替代听审；界面与文档均明示。
- 性能只做 3,000 字级轻量文本交互体感与 jsdom 单测，不做基准 SLA。
- 响应式检查覆盖 1440px / 390px；中间尺寸依赖流式 CSS（≤980 单栏、≤720 堆叠、≤420 紧凑），未逐像素截图所有宽度。
