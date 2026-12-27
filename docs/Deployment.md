# 部署、安装与使用说明

> 线上地址：**https://zandwouk.github.io/captionfit/**  
> 仓库地址：**https://github.com/zandwouk/captionfit**  
> 部署方式：GitHub Actions → GitHub Pages（静态 SPA，无后端）

## 1. 线上部署

### 1.1 当前状态

| 项目 | 值 |
|---|---|
| Pages URL | https://zandwouk.github.io/captionfit/ |
| Pages 构建类型 | `workflow`（工作流发布，不依赖 `gh-pages` 分支） |
| 触发 | 每次 push `main`；或 Actions 手动 `workflow_dispatch` |
| 工作流 | `.github/workflows/deploy.yml` |
| 首次成功运行 | [Deploy 52055768440](https://github.com/zandwouk/captionfit/actions/runs/52055768440)（build 26s + deploy 9s） |
| 首次失败记录 | [Deploy 52055637342](https://github.com/zandwouk/captionfit/actions/runs/52055637342)：Pages 未启用，`configure-pages` 403 |
| 验证证据 | [`process/pages-qa.json`](process/pages-qa.json)（线上 200、导出/复制/下载、390px 无溢出、无 console error） |

### 1.2 部署流水线

```text
push main / workflow_dispatch
        │
        ▼
[build job]
checkout → setup-node 22 → npm ci
  → npm run lint
  → npm run typecheck
  → npm run test:coverage
  → npm run build（Vite base './' → dist/）
  → actions/configure-pages@v5
  → actions/upload-pages-artifact@v3（path: dist）
        │
        ▼
[deploy job]  environment: github-pages
  → actions/deploy-pages@v4
        │
        ▼
https://zandwouk.github.io/captionfit/
```

权限与并发：

- `permissions: contents: read, pages: write, id-token: write`；
- `concurrency: { group: pages, cancel-in-progress: false }`，避免旧部署覆盖新部署；
- 部署前重复执行 lint/typecheck/test:coverage/build，避免 PR 绿灯但 main/部署时回归仍上线。

### 1.3 首次启用 Pages 的真实处理

合并 PR #10 后首次 Deploy 在 `Configure Pages` 失败：

```text
[warning] Get Pages site failed. Error: Not Found
[error] Create Pages site failed. Error: Resource not accessible by integration
```

原因：仓库尚未启用 Pages，而工作流的 `GITHUB_TOKEN` 不能在 `configure-pages` 中创建 Pages 站点（AI 原以为 `enablement: true` 足够，这是实际发生的假设错误）。

修复（使用仓库所有者 gh 登录态）：

```powershell
gh api -X POST repos/zandwouk/captionfit/pages -f build_type=workflow
gh workflow run deploy.yml --ref main
```

随后 Deploy 绿灯，线上地址可访问。工作流保留 `enablement: true` 作为带权限环境下的兼容配置；新仓库首次部署如遇同样 403，按上面方式先启用 Pages 即可。

### 1.4 回滚与重发

- **重发当前 main**：`gh workflow run deploy.yml --ref main`，或 GitHub Actions → Deploy to GitHub Pages → Run workflow。
- **回滚业务版本**：`git revert <bad-commit>` 后走正常 PR/CI 流程触发部署；或在 GitHub Actions 选择最近一次成功的主线构建重跑（页面产物不变）。
- **回滚 Pages 配置**：本仓库无需自定义回滚；如 Pages 配置损坏，在 Settings → Pages 重新选择 GitHub Actions。
- **限制**：不回滚历史已发布 commit，不在 main 强推；不手工修改线上产物。

### 1.5 自定义域名 / 预览环境

- 不配置自定义域名（非目标）；使用 `*.github.io/captionfit/` 子路径。
- `vite.config.ts` 设置 `base: './'`，资源相对加载，因此同一份 `dist/` 可用于本地静态服务器或 Pages 子路径。
- 不提供独立 PR 预览部署；PR 阶段靠 CI/组件测试与本地预览验证。

## 2. 本地安装与运行

### 2.1 前置条件

- Node.js ≥ 20.19（CI 使用 Node 22；本地验证 Node 26.3.1）
- npm（随 Node 安装）
- 可选：Git、GitHub CLI、VS Code 1.151.1+

### 2.2 启动

```powershell
git clone https://github.com/zandwouk/captionfit.git
cd captionfit
npm ci
npm run dev
# 浏览器打开终端提示的地址（默认 http://127.0.0.1:5173/）
```

### 2.3 生产构建与本地预览

```powershell
npm run build
npm run preview
# 打开 http://127.0.0.1:4173/
```

### 2.4 质量检查

```powershell
npm run lint
npm run typecheck
npm run test
npm run test:coverage
```

也可在 VS Code 执行任务 **CaptionFit: 全量质量检查**（等价于 `lint && typecheck && test:coverage && build`）。

## 3. 使用说明（面向创作者）

1. **输入口播稿**：直接粘贴；或点击“导入 TXT”选择最多 300 KB 的 UTF-8 纯文本；或点击“载入示例”。
   - 换行视为段落；空行忽略；段内按句末标点（。！？!?…；;.）切句，再按分句标点（，、,：:）切分句。
   - 数字中的小数点（如 `3.5`）不会被误切。
2. **填写音频总时长**：以录音实际长度为准（秒）。这是时间预算上限，不是自动分析音频。
3. **调整切分参数**：

| 参数 | 默认 | 说明 |
|---|---:|---|
| 音频总时长 | 48 秒 | 总预算；必须 > 0 |
| 单行上限 | 16 字 | 每行“显示字数”上限，含标点，不含空格；允许 4–40 |
| 每屏行数 | 2 行 | 单个镜头最多行数；允许 1–4 |
| 语速上限 | 7.5 字/秒 | 超过时给 `CPS_EXCEEDED` 警告；允许 1–20 |
| 单屏上限 | 8 秒 | 镜头时长超过时给 `CUE_TOO_LONG` 警告；允许 1–30 |
| 段间停顿 | 80 ms | 相邻镜头间空白；允许 0–2000ms |

4. **查看分镜预检**：顶部统计“镜头数 / 平均语速 / 结束时间 / 风险项”；绿色表示全部通过，橙色表示可继续但需人工判断，红色表示错误（如总时长 ≤ 0）。
   - 每条镜头展示起止时码、时长、可读字数、CPS、实际折行。
   - 有风险的镜头有橙色边框、⚠ 文字和原因；不只依赖颜色。
5. **检查并导出**：点击“SRT”或“VTT”切换文本预览；“复制 SRT/VTT”写入剪贴板；“下载 .srt/.vtt”保存 `captionfit.srt` / `captionfit.vtt`。
6. **草稿**：文稿与参数自动保存到当前浏览器 localStorage，刷新后恢复；草稿损坏或浏览器禁用存储时安全回退/继续可用；不上传任何文本。

### 3.1 时间预算怎么算

1. 可用朗读时间 = 总时长 − 段间停顿 ×（镜头数 − 1）。
2. 按每个镜头的“可读字数”（汉字/字母/数字各计 1；标点、空格、符号不计）比例分配，使用最大余数法保证毫秒总和精确。
3. 若总时长不足以容纳全部停顿，则忽略停顿、给出 `DURATION_TOO_SHORT` 错误，仍不超出总时长。
4. 每个镜头的实际 CPS = 可读字数 ÷ 镜头秒数；若超过上限或时长超过单屏上限，给出带镜头编号的警告。
5. **不是语音对齐**：不会解析音频、不会根据停顿/重音调整；输出是可解释的预算结果，请在剪辑软件中按实际录音复核。

### 3.2 适用与不适用

- 适用：已有讲稿与录音总时长，需要快速生成粗剪字幕底稿、统一字幕宽度与阅读节奏、导出 SRT/VTT。
- 不适用：没有讲稿、需要语音识别转写；需要与音频逐帧对齐；需要特效字幕/ASS 样式/翻译。

## 4. 故障排查

| 现象 | 原因 / 处理 |
|---|---|
| 风险项报“音频总时长必须大于 0 秒” | 总时长输入为空、0 或负数；填正数 |
| 大量镜头标“语速超过上限” | 总时长过短或稿子太长：提高总时长、提高语速上限、增大行宽/行数，或精简稿子 |
| 镜头上限报“单屏时长超过上限” | 单屏字太多或分段过少：减小行宽/行数或增大单屏上限；等预算下警告不阻止导出 |
| 复制提示剪贴板不可用 | 浏览器不允许 Clipboard API；切到 SRT/VTT 标签手动选择复制 |
| 下载无反应 | 浏览器阻止下载或 Blob 不可用；切到对应文本标签手动复制 |
| 刷新后未恢复草稿 | 使用了隐私模式/禁用了 localStorage，或草稿被识别为损坏而回退示例；仍可直接使用 |
| Pages 404 / 资源缺失 | 确认 Pages Source 为 GitHub Actions 且 Deploy 工作流成功；`vite.config.ts` 必须保持 `base: './'` |
| 部署时 Configure Pages 403 | 见 §1.3，先用仓库管理员权限启用 Pages |

