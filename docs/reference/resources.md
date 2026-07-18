---
title: 官方资源与版本说明
description: Vue 3、VitePress 与课程生态的官方来源及开课前更新方法
---

# 官方资源与版本说明

## 版本快照

核验日期：**2026-07-17**

| 技术 | 本指南基线 | 状态 | 核验来源 |
|---|---:|---|---|
| Vue | 3.5.40 | npm 稳定版 | [GitHub Release](https://github.com/vuejs/core/releases/tag/v3.5.40) · [npm dist-tags](https://registry.npmjs.org/-/package/vue/dist-tags) |
| Vue 3.6 | 3.6.0-beta.17 | 预发布，不作主线 | [GitHub Pre-release](https://github.com/vuejs/core/releases/tag/v3.6.0-beta.17) |
| Vue 2 | 2.7 为最终次版本 | 2023-12-31 EOL | [Vue 2 EOL](https://v2.vuejs.org/lts/) |
| VitePress | 1.6.4 | npm 稳定版 | [GitHub Release](https://github.com/vuejs/vitepress/releases/tag/v1.6.4) · [npm dist-tags](https://registry.npmjs.org/-/package/vitepress/dist-tags) |

Vue 3 是当前主版本，不是过时框架。Vue 3.6 是否正式发布、Vapor 能力是否稳定必须以开课时官方信息为准。

::: warning VitePress 文档版本差异
VitePress 官方网站当前可能展示 2.x 下一版本内容并提示安装 `vitepress@next`，而 npm 稳定标签仍为 1.6.4。本课程站为可靠构建固定使用 1.6.4，不混用 alpha 文档/API。
:::

## Vue 官方学习路径

- [Vue Guide](https://vuejs.org/guide/introduction.html)：从基础到规模化应用的主文档。
- [Quick Start](https://vuejs.org/guide/quick-start.html)：当前 Node 要求和 `npm create vue@latest`。
- [Tooling](https://vuejs.org/guide/scaling-up/tooling.html)：Vite、编辑器、测试等官方建议。
- [Composition API FAQ](https://vuejs.org/guide/extras/composition-api-faq.html)：为什么与何时使用 Composition API。
- [script setup](https://vuejs.org/api/sfc-script-setup.html)：SFC 编译期语法。
- [Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)：深入理解依赖追踪。

## 官方生态

- [Vue Router](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [VitePress](https://vitepress.dev/)
- [create-vue 源码与发布](https://github.com/vuejs/create-vue)

Web 平台基础优先查 [MDN Web Docs](https://developer.mozilla.org/zh-CN/) 与标准文档，不把模型回答当作 API 存在的证据。

## 开课前 20 分钟版本更新流程

1. 打开 Vue、create-vue、Vite、Router、Pinia 的官方 release 或 npm dist-tags。
2. 运行 `npm create vue@latest`，记录交互选项和 Node 要求是否变化。
3. 在干净目录运行 install、dev、test、build。
4. 检查课程示例是否触发弃用警告。
5. 只更新本页的快照和环境课，不在所有章节散落小版本号。
6. 如升级主版本，先阅读迁移指南并在副本中验证。

## 如何处理“企业都在用什么”

官方 Vue 资料能证明框架状态、推荐工具和生命周期，但不能证明“中国企业几乎都使用某个栈”。课堂上应：

- 把招聘样本、行业调查、个人经验与官方事实分开标注。
- 说明样本时间、地区、岗位层级和偏差。
- 不把管理后台、政府项目或中小企业的印象写成普遍事实。
- 把可迁移能力放在单一框架热度之前。

## 教材更新原则

- **稳定优先**：预发布只作选修实验。
- **官方优先**：API 与迁移结论使用一手来源。
- **概念稳定**：示例围绕状态、组件、事件和副作用，避免追逐小版本噱头。
- **可运行**：每次更新都必须重新构建并浏览器验证。
- **可追溯**：记录核验日期与来源，不使用“最新”而没有日期。
