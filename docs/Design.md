# CaptionFit 软件设计文档

> 配套图：[`architecture.png`](images/architecture.png) · [`prototype.png`](images/prototype.png) · [`workflow.png`](images/workflow.png)

## 1. 设计目标与约束

- **轻量**：单个静态前端，无后端、无数据库、无外部 AI API；打开即用。
- **可测**：复杂逻辑放在 `src/core` 纯 TypeScript 模块，UI 只负责状态与展示。
- **可解释**：每一条字幕的起止时间、CPS、换行结果都能由文稿、参数和明确规则推导出来。
- **诚实**：时间轴是“预算”而非语音对齐；界面和文档都明确边界。
- **快交付**：不做账号、主题系统、图表库、拖拽时间轴等与验收无关的复杂度。

## 2. 总体架构

![CaptionFit 架构图](images/architecture.png)

```text
浏览器（GitHub Pages 静态托管）
┌──────────────────────────────┐
│ React 工作台 UI              │
│  App.tsx                     │
│   ├─ 文稿输入 / TXT 导入     │
│   ├─ 参数面板                │
│   ├─ 统计卡 + 警告           │
│   ├─ 分镜列表 / 导出标签     │
│   └─ 复制 / 下载             │
└──────────────┬───────────────┘
               │ CaptionOptions + rawText
               ▼
┌──────────────────────────────┐
│ src/core 纯 TypeScript 引擎  │
│  text.ts    标准化/切分/折行 │
│  caption.ts 镜头打包/诊断    │
│  timing.ts  时间分配/时间格式│
│  export.ts  SRT / VTT 序列化 │
│  types.ts   契约类型         │
└──────────────┬───────────────┘
               │ CaptionResult
               ▼
┌──────────────────────────────┐     ┌─────────────────────┐
│ 浏览器能力                   │     │ storage.ts          │
│  Clipboard / Blob / File     │◄────┤ localStorage 草稿   │
└──────────────────────────────┘     └─────────────────────┘

GitHub Actions: ci.yml (lint → typecheck → test:coverage → build → artifacts)
                deploy.yml (build → upload-pages-artifact → deploy-pages)
```

## 3. 目录与模块职责

```text
src/
├─ App.tsx               工作台状态编排、交互与布局
├─ styles.css            视觉系统、响应式与无障碍焦点
├─ sample.ts             内置口播稿示例
├─ main.tsx              浏览器入口
├─ core/
│  ├─ types.ts           配置、镜头、问题、统计、结果类型
│  ├─ text.ts            规范化、口径统计、分句、折行
│  ├─ timing.ts          时间分配、诊断、时间格式
│  ├─ caption.ts         buildSubtitles 总入口：镜头打包 + 诊断 + 统计
│  ├─ export.ts          toSrt / toVtt
│  ├─ storage.ts         草稿安全读取/保存
│  └─ index.ts           对外稳定导出
├─ test/setup.ts         jest-dom 环境
└─ **/*.test.ts(x)       单元/组件测试
```

### 3.1 核心接口

```ts
export interface CaptionOptions {
  durationSeconds: number;       // 音频总时长（秒）
  maxCharsPerLine: number;       // 每行显示字数上限，4–40，默认 16
  maxLinesPerCue: number;        // 每屏行数上限，1–4，默认 2
  maxCps: number;                // 语速上限（可读字数/秒），默认 7.5
  maxCueDurationSeconds: number; // 单屏时长上限（秒），默认 8
  gapMs: number;                 // 段间停顿（毫秒），默认 80
}

export interface CaptionCue {
  index: number;          // 1-based 镜头编号
  lines: string[];        // 实际显示行
  text: string;           // lines.join('\n')
  startMs: number;
  endMs: number;
  durationMs: number;
  readableUnits: number;
  displayChars: number;
  cps: number;
}

export interface CaptionIssue {
  code: 'INVALID_DURATION' | 'DURATION_TOO_SHORT' | 'CPS_EXCEEDED' | 'CUE_TOO_LONG';
  severity: 'error' | 'warning';
  message: string;
  cueIndex?: number;
}

export interface CaptionStats {
  cueCount: number;
  totalReadableUnits: number;
  totalDisplayChars: number;
  endMs: number;
  averageCps: number;
  warningCount: number;
  errorCount: number;
}

export interface CaptionResult {
  cues: CaptionCue[];
  issues: CaptionIssue[];
  stats: CaptionStats;
  options: CaptionOptions; // 边界处理后的有效参数
}

export function buildSubtitles(rawText: string, input: CaptionOptions): CaptionResult;
export function toSrt(cues: CaptionCue[]): string;
export function toVtt(cues: CaptionCue[]): string;
```

`src/core` 只依赖 ECMAScript 标准能力，不依赖 React、DOM、Node API。

### 3.2 UI 状态

| 状态 | 类型 | 初始值 | 说明 |
|---|---|---|---|
| `script` | `string` | 草稿或示例稿 | 当前口播稿 |
| `options` | `CaptionOptions` | 草稿或默认值 | 六个参数 |
| `activeTab` | `'preview' \| 'srt' \| 'vtt'` | `'preview'` | 右侧结果标签 |
| `sourceName` | `string \| null` | `null` | 导入的 TXT 文件名 |
| `notice` | `{kind:'success'\|'error'; text:string} \| null` | `null` | 复制/下载/导入反馈 |

`result = useMemo(() => buildSubtitles(script, options), [script, options])`；`srt`/`vtt` 由 `useMemo` 派生。草稿通过 `useEffect` 自动保存。

## 4. 关键算法

### 4.1 文本规范化与切分

1. CRLF/CR → LF；连续换行按段落边界处理；每个非空行 `trim` 并把行内连续空白压成单个空格。
2. **句子边界**：`。！？!?…；;.`（`.` 夹在数字之间时不切，避免拆开小数）。
3. **分句边界**：`，、,：:`；句末标点与紧随的闭合引号/括号粘在前一分句。
4. 标点串（如 `？！`、`……`、`。”`）与前一文本保持同块。

> 这是面向中文口播稿的确定性启发式，不承诺处理所有英文缩写或复杂排版；不可解析时仍保证不丢字、不崩溃。

### 4.2 折行（中文禁则 + 动态规划）

1. 把文本拆成“不可随意断开”的单元：连续英文/数字及内部小数点（如 `3.5`）为一个单元；ASCII 引号按前文上下文判定开/闭；汉字逐字；闭合标点吸附前一单元；开启标点吸附后一单元；空白只作为单元间的可选间隔。
2. 超过行宽的长单元先按行宽安全切块，避免某行必然溢出。
3. 动态规划：`dp[i]` = 从第 i 个单元开始排版的最小代价；一行宽度为各单元非空白码点数之和；合法行宽 ≤ `maxCharsPerLine`；代价 `(limit - width)^2 + 行内硬断惩罚(36) + dp[j+1]`。在空格后或句读标点后断行视为自然断行，不罚；在汉字词中间硬断才加罚。这样短分句优先整句成行，整段仍能均衡且保证不超宽。

性质：

- 每行显示字数 ≤ `maxCharsPerLine`；
- 行首不会出现闭合标点（因为闭合标点与前单元绑定）；
- 行尾不会出现开启标点（因为开启标点与后单元绑定）；ASCII 引号闭合时不会落行首；
- 长度不超过行宽的英文单词与小数（如 `3.5`）不被拆开（作为一个单元）。

### 4.3 镜头打包

1. 每个段落逐个分句原子处理；新段落先冲刷当前镜头，绝不跨段。
2. 尝试把当前镜头文本与下一分句合并 → `wrapText`；若行数 ≤ `maxLinesPerCue` 且每行不超宽，则接受。
3. 否则冲刷当前镜头；若该分句单独折行也超行数，则将其换行结果按每 `maxLinesPerCue` 行一组切成多个镜头；否则作为新当前镜头。
4. 结尾冲刷；镜头编号从 1 开始。

拼接规则：中文分句之间直接相连；两侧涉及 ASCII 字母/数字/标点时补一个空格，避免英文句间粘连。

### 4.4 时间预算

设有 `n` 个镜头，总时长 `T = round(durationSeconds × 1000)`，段间停顿 `g = gapMs`：

1. 可用朗读时间 `A = T - g × (n - 1)`。
2. 若 `A ≤ 0`：产生 `DURATION_TOO_SHORT` 错误，令 `g = 0`，`A = T`（不回滚负值、不超总时长）。
3. 镜头权重 `w_i = max(1, readableUnits_i)`；总权重 `W = Σw_i`。
4. 理想配额 `q_i = A × w_i / W`；先取 `floor(q_i)`，再把剩余 `A - Σfloor(q_i)` 个毫秒按小数部分从大到小（相同则索引小优先）各加 1 —— 最大余数法，保证 `Σd_i = A`。
5. 依次生成：`start_i = cursor`，`end_i = start_i + d_i`，`cursor = end_i + g`（最后一镜不加停顿）。
6. 逐镜计算 `cps_i = readableUnits_i / (d_i/1000)`；若 `cps_i > maxCps` → `CPS_EXCEEDED`；若 `d_i/1000 > maxCueDurationSeconds` → `CUE_TOO_LONG`。`d_i = 0` 时 CPS 视为 `Infinity` 并必然超限（若能触发）。

复杂度：O(n log n)（主要来自最大余数排序，n 为镜头数），文本切分为 O(m²)（m 为单元数，单句规模很小）。

### 4.5 问题与错误处理

| 情形 | 行为 |
|---|---|
| 空稿 / 纯空白 | 返回空镜头、空问题、全零统计；UI 显示空状态提示 |
| `durationSeconds` 显式传入但非有限数或 ≤0 | 返回空镜头 + `INVALID_DURATION`（错误），统计 `errorCount = 1`；UI 显示在风险区；字段缺省时才回退默认 48 秒 |
| 参数越界 | 通过 `sanitizeOptions` 夹取到合法区间（最少 4 字/行、1 行、1 秒上限等），返回结果里的 `options` 为有效值 |
| 停顿总长 ≥ 总时长 | `DURATION_TOO_SHORT` 错误，忽略停顿后继续分配 |
| 语速 / 单屏超限 | 警告并定位到镜头；不阻止导出（用户可能故意接受更快语速） |
| 草稿 JSON 损坏 / 字段缺失 | `loadDraft` 返回 `null`，UI 回退默认示例；不抛异常 |
| Clipboard API 不可用 | 显示“复制失败，请手动选择文本”一类中文提示，不崩溃 |
| TXT 读取失败 | 保留原稿并显示中文错误提示 |

空文本不产生额外问题，避免首次打开时被“错误”干扰；无效时长产生 `INVALID_DURATION` 并返回空镜头。

### 4.6 导出格式

SRT：

```text
1
00:00:00,000 --> 00:00:04,200
第一行
第二行

2
...
```

VTT：首行 `WEBVTT`，空行后逐条 `HH:MM:SS.mmm --> HH:MM:SS.mmm`，不使用 cue 标识。空镜头时 SRT 为 `""`，VTT 为 `"WEBVTT\n"`。

时间取整使用 `Math.round(ms)`，小时至少两位，超过 99 小时自然扩展。所有导出只用 `lines`，不依赖 HTML/富文本。

## 5. 原型与视觉方向

![CaptionFit 工作台原型](images/prototype.png)

### 5.1 信息架构

1. **顶栏**：品牌 `CaptionFit`、中文副标、GitHub 入口、本地处理徽标。
2. **首屏说明与统计**：一句话价值 + 四张实时数字卡（镜头数 / 平均语速 / 结束时间 / 风险项）。
3. **左侧输入区**：01 口播稿（导入、示例、清空、字数）、02 切分参数（六项输入）。
4. **右侧结果区**：03 分镜预检（预览 / SRT / VTT 标签，复制/下载，风险摘要，分镜列表）。
5. **底部说明**：口径和边界简短解释 + 使用步骤。

### 5.2 视觉语言

- **气质**：剪辑台式深色工作台，而不是通用 SaaS 仪表盘。
- **色彩**：墨黑绿底 `#0f1411`、暖米白文字、荧光黄绿强调 `#d7f26a`、珊瑚红警告、青绿成功；不使用紫色渐变。
- **字体**：中文系统无衬线；时间码、编号、CPS 使用等宽字体，形成“剪辑时间轴”的技术感。
- **组件**：细描边卡片、轻微点阵/网格背景、标签页下划线、紧凑输入；不使用重型组件库。
- **响应式**：≥1024px 双栏（左 5 / 右 7），≤1023px 单栏；按钮、输入在 390px 宽度下不横向溢出。
- **可访问性**：语义化 `section`/`label`/`button`；可见 `:focus-visible`；警告有图标/文字说明；不只依赖颜色区分。对比度目标：正文 ≥ 4.5:1，控件边框满足可辨识。

## 6. 关键设计决策与取舍

| 决策 | 选择 | 理由 | 代价 |
|---|---|---|---|
| 后端 | 无，纯静态 | 隐私、部署简单、课程时间有限 | 无云同步、无法保存历史版本 |
| AI / 语音 | 不接入 | 可解释、可测、无需密钥与费用 | 时间不是真实对齐，只能做预算 |
| 折行 | 自写 token + DP | 中文禁则与英文单词保护可控，易测试 | 不是完整 Unicode 断行标准（UAX #14） |
| 时间分配 | 按可读字数比例 + 最大余数 | 简单、可预期、总时长精确 | 不反映语气停顿；仅用警告处理超速 |
| 状态管理 | React 本地 state + useMemo | 页面小，无跨页状态 | 无路由与深链接 |
| 测试 | Vitest + Testing Library | 与 Vite 匹配；核心与交互都可测 | 不做真实浏览器 E2E；用人工走查补足 |
| 部署 | GitHub Pages + Actions | 公开可访问、与作业 GitHub 工具链一致 | 只支持静态站点（本项目足够） |

## 7. 测试策略

- **单元测试**：`text`（口径、切分、禁则、DP、长 token）、`timing`（最大余数、停顿、错误、警告、时间格式）、`caption`（打包、段边界、长分句、空/非法输入、统计）、`export`（SRT/VTT 空与非空）、`storage`（往返、坏数据、存储异常）。
- **组件测试**：默认展示、输入联动、参数警告、标签切换、复制、下载、TXT 导入成功/失败、草稿恢复。
- **测试环境说明**：Node 26 的实验性全局 `localStorage` 占位会遮蔽 jsdom 实现；`src/test/setup.ts` 仅在测试环境注入内存 Storage，生产代码仍使用浏览器 `window.localStorage`。
- **人工功能走查**：真实浏览器中导入、复制、下载、刷新恢复、移动端视口、线上 Pages。
- **CI**：每次 push/PR 执行 lint → typecheck → test:coverage → build；覆盖率阈值写入 Vitest。

实际结果（2026-12-27）：6 个测试文件 / **81 条测试全部通过**，覆盖率 97.65% statements / 90.88% branches / 98.95% functions / 98.03% lines；桌面与 390px 真实浏览器 QA 通过。截图见 [`app-desktop.png`](images/app-desktop.png)、[`app-mobile.png`](images/app-mobile.png)；详见 [`TestReport.md`](TestReport.md)。

## 8. 后续可演进方向（非 MVP）

- 基于真实音频的强制对齐 / 导入已有 SRT 进行重排；
- 可选“最小语速/阅读舒适度”与逐镜手动微调；
- 多语言断行（UAX #14）与更完整的英文缩写规则；
- 导出 ASS / 字幕项目文件；导入 Markdown 段落；
- 分享链接（压缩状态进 URL，仍在本地处理）。
