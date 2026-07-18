---
title: 环境与第一步
description: 安装 Node、创建 Vue 3 项目并建立可验证的开发工作流
---

# 环境与第一步

本节完成后，你将拥有一个能运行、能构建、能用 Git 记录的 Vue 3 项目。

## 1. 准备工具

- **Node.js**：以 [Vue 官方 Quick Start](https://vuejs.org/guide/quick-start.html) 的当前要求为准。本指南核验时要求 `^22.18.0 || >=24.12.0`。
- **编辑器**：VS Code 或你熟悉的编辑器，推荐安装 Vue - Official 扩展。
- **浏览器**：Chrome、Edge 或 Firefox，并能打开 DevTools。
- **Git**：用于保存可回退的修改，不把“能撤销”交给运气。

在 PowerShell 或终端中检查：

```powershell
node --version
npm --version
git --version
```

如果命令不存在，先解决安装或 PATH 问题，不要在未知环境里连续复制 AI 给出的命令。

## 2. 使用官方脚手架

```powershell
npm create vue@latest
```

`create-vue` 是官方的 Vite 脚手架。官方特别建议保留 `@latest`，避免包管理器使用旧缓存。第一次学习可以这样选择：

| 提示 | 建议 | 原因 |
|---|---|---|
| TypeScript | No | 先看清 JavaScript 与 Vue 数据流，第 11 周再迁移 |
| JSX | No | 主线使用模板 |
| Vue Router | Yes | 第 10 周使用 |
| Pinia | Yes | 第 10 周使用 |
| Vitest | Yes | 从一开始保留测试入口 |
| E2E | No | 主线先使用组件/单元测试 |
| ESLint | Yes | 提前获得静态反馈 |
| Prettier | 任选 | 团队统一即可 |

进入目录并启动：

```powershell
cd your-project
npm install
npm run dev
```

浏览器打开终端显示的本地地址。不要只看到页面就结束：打开 DevTools 的 **Console**，确认没有红色错误。

## 3. 认识项目，而不是立刻删除

先回答：

- `src/main.js` 做了什么？
- `App.vue` 的 `<script>`、`<template>`、`<style>` 各自负责什么？
- `src/components` 为什么与 `src/views` 不同？
- `npm run dev` 与 `npm run build` 有何区别？

然后执行生产构建：

```powershell
npm run build
```

开发服务器能运行不等于生产构建能通过。**每次阶段提交前都运行构建**。

<PracticeLab title="第一次可验证修改" level="B">

把首页标题改为“校园生活服务台”，新增一句课程说明，并在窄屏下确认文字不会溢出。修改前先在 Git 中创建一次初始提交。

<template #hint>

先只修改 `App.vue`。使用 Elements 面板确认最终渲染的标题元素和样式来源，再调整 CSS。

</template>

<template #check>

- 页面文字正确，控制台无错误。
- 宽度 390px 与桌面宽度都不横向滚动。
- `npm run build` 通过。
- 你能指认每一处修改属于结构、行为还是样式。

</template>

</PracticeLab>

## 4. 建立学习仓库

建议每周至少保留一个可运行的 Git 标签或提交。提交信息说明“为什么改”，例如：

```text
feat: add responsive event card layout
fix: handle empty task list before rendering
test: cover failed request state
```

不要提交 `.env` 中的密钥、真实学生信息、模型对话原文或 `node_modules`。

## 环境排错顺序

1. 读终端第一条错误，而不是最后一屏连锁错误。
2. 检查当前目录是否包含 `package.json`。
3. 运行 `node --version` 与 `npm --version`。
4. 删除命令中的中文引号、全角空格和提示符号。
5. 检查 `package.json` 的 scripts。
6. 把**命令、完整错误、环境版本、已尝试操作**一起交给 AI。

下一课：[与 AI 一起学，而非代学](/start/learning-with-ai)。
