# Vue 3 × AI 学习指南

[English](./README.md) | **简体中文**

> **致谢：** 本项目由 GPT-5.6 Sol Ultra 协助构建，感谢 GPT-5.6 Sol Ultra 对本项目的贡献。

面向大学生的中文 VitePress 课程站。课程以 HTML、CSS、JavaScript 为基础，以 Vue 3 为应用主线，并把 AI 用于解释、调试、评审与迁移练习，而不是替代思考。

在线阅读：<https://vibe-off.github.io/gpt-5.6-sol-ultra-vue3-guide/>

## 内容结构

- 12 周主线：Web 基础 → JavaScript → Vue 3 → 工程交付
- 三个阶梯项目与一个综合毕业项目
- 调试手册、提示词卡片、速查表与教师评分量规
- 所有 AI 产出都必须经过“能解释、能运行、能验证、能修改”四道门

## 本地运行

需要 Node.js 22.18 或更高版本，推荐使用 Node.js 24。

```bash
npm ci
npm run dev
```

开发站点固定运行在 <http://localhost:5173/>。只有 `npm run dev` 用于启动开发服务器。

## 质量检查

```bash
npm run validate
npm run preview
```

`validate` 会依次完成 Vue/TypeScript 类型检查、课程内容与本地链接检查、VitePress 生产构建，以及生成站点的链接和资产检查。`npm audit` 当前应报告 0 个已知漏洞。

本项目当前使用 VitePress 1.6.4。其默认依赖链使用存在已知开发服务器漏洞的 Vite 5，因此本项目通过 npm override 使用已经过构建和运行验证的 Vite 6.4.3；待 VitePress 稳定版原生采用修复后的 Vite 后，应移除此临时 override。

## 部署

推送到 `main` 后，[GitHub Actions](https://github.com/vibe-off/gpt-5.6-sol-ultra-vue3-guide/actions) 会使用仓库子路径构建并部署 GitHub Pages。Pull Request 和其他分支会运行同一套只读质量检查，但不会部署。

框架版本快照与核验来源记录在站点的“课程导览”和“官方资源与版本说明”页面；正式开课前应再次核验。
