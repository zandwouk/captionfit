## 目标

实现与 UI 解耦、可在浏览器与 Node 中运行的 TypeScript 核心引擎：`buildSubtitles(rawText, options)`，为界面提供镜头、时间轴、统计与问题列表，并可独立格式化为 SRT / VTT。

## 范围

- `src/core/types.ts`：配置、镜头、问题、统计与结果类型
- `src/core/text.ts`：文本规范化、可读字数、显示字数、句子/分句切分、中文友好的折行
- `src/core/timing.ts`：时长校验、按权重分配、停顿、四舍五入与 SRT/VTT 时间格式
- `src/core/caption.ts`：镜头打包、问题诊断与总入口
- `src/core/export.ts`：SRT / VTT 序列化
- `src/core/index.ts`：稳定导出

## 验收标准（Given-When-Then）

- **AC-CORE-1** Given 一段中文口播稿与单行上限 14、每屏 2 行，When 执行切分，Then 每个镜头的行数不超过 2，且每行显示字数不超过 14。
- **AC-CORE-2** Given 中文标点、英文单词与数字混排，When 折行，Then 句读/右引号/右括号不出现在行首，英文单词尽量不拆开，展示字数只统计非空白字符。
- **AC-CORE-3** Given 可读字数口径，When 统计中英混排文本，Then 汉字、字母、数字各计 1，标点、空格和符号不计入可读字数。
- **AC-CORE-4** Given 音频总时长、段间停顿和镜头列表，When 分配时间，Then 镜头按可读字数比例获得时长，时间单调不重叠，镜间保留停顿，最后一个镜头不晚于音频总时长。
- **AC-CORE-5** Given 某镜头实际语速超过上限或单屏时长超限，When 构建结果，Then 返回对应警告及镜头编号，而不是静默通过。
- **AC-CORE-6** Given 各镜头时间，When 导出 SRT 与 VTT，Then SRT 使用 `HH:MM:SS,mmm`、VTT 以 `WEBVTT` 开头并使用 `HH:MM:SS.mmm`，文本逐行保序且格式稳定。
- **AC-CORE-7** Given 空文本、无效时长或过短音频无法容纳全部停顿，When 构建结果，Then 返回明确的问题码/空结果，不抛出未捕获异常。

## 非目标

- 不接入语音识别或真实音频波形对齐
- 不在核心层依赖 React、DOM 或 localStorage

## 完成定义

核心函数有直接单元测试；`npm run test:coverage` 与 `npm run build` 通过；每个问题码都有对应测试。

