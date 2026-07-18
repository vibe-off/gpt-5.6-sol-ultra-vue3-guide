---
title: 浏览器与 DevTools
description: 使用证据驱动的流程定位布局、JavaScript、网络与 Vue 问题
---

# 浏览器与 DevTools

调试不是“不断改代码直到看起来好了”，而是一套可以复用的推理流程：

> 准确描述现象 → 稳定复现 → 收集证据 → 缩小范围 → 提出假设 → 一次验证一个变量 → 最小修复 → 回归检查 → 解释根因

## 先写故障报告

一个可调试的问题至少包含：

```text
期望：点击“只看未完成”后列表只剩 3 项
实际：按钮高亮，但列表仍有 8 项
复现：刷新 → 点击筛选按钮，每次都出现
环境：Chrome，Vue 3.5，开发模式
证据：Vue Devtools 中 filter = active；Console 无错误
最近变化：把过滤逻辑从模板移入 computed
```

“页面坏了”没有提供任何可验证信息。

## 面板与证据

### Elements / Computed

适合回答：

- DOM 里有没有这个元素？
- 它的语义角色是什么？
- 哪条 CSS 声明赢了，哪条被覆盖？
- 最终宽高、margin、padding 来自哪里？
- 焦点顺序与 Accessibility Tree 是否正确？

小技巧：在 Styles 面板临时切换声明，比回编辑器盲改更快；确认方向后再写入源代码。

### Console / Sources

适合回答：

- 第一条异常和调用栈是什么？
- 函数是否执行？参数与返回值是什么？
- 在哪一步状态与预期开始分叉？
- 条件断点能否只停在错误数据上？

使用断点、Step Over、Step Into、Scope 与 Watch。`console.log` 可以提供线索，但连续添加几十个日志通常说明你还没有缩小范围。

### Network

适合回答：

- 请求是否发出？URL、方法、参数是否正确？
- 状态码是什么？响应体真的是 JSON 吗？
- 哪个请求先完成？是否命中缓存？
- 前端显示“无数据”，是空数组还是请求失败？

不要只看 Preview。Headers、Payload、Response、Timing 都可能决定根因。

### Application

检查 localStorage、sessionStorage、缓存与 Service Worker。测试“刷新后丢失”时，先确定数据是否真的写入，再检查读取和解析。

### Vue Devtools

进入 Vue 阶段后重点看：

- 组件树和组件是否意外重复挂载。
- props 是否符合契约，事件是否发出。
- ref、computed 与 Pinia 状态是否按预期变化。
- 哪个组件拥有状态，是否不必要地进入全局 store。

## 用二分法缩小范围

如果页面有“输入 → 状态 → 派生值 → 组件 props → DOM”五步，不要一次检查所有代码：

1. 输入事件是否触发？
2. 原始状态是否变化？
3. 派生值是否重算？
4. 子组件是否收到新 props？
5. DOM 是否被 CSS 隐藏？

找到第一处与预期分叉的位置，根因通常就在它之前。

## 最小修复与回归

修复应回答：

- 改了哪条错误假设？
- 为什么这是一处根因，而不是遮住现象？
- 哪些相邻功能可能受影响？
- 用什么证据证明没有回归？

例如，看到内容溢出时加 `overflow: hidden` 不是天然的最小修复；它可能只是裁切了错误宽度。看到 computed 不更新就改成 deep watch，也可能制造重复状态。

<PracticeLab title="三面板联合诊断" level="C">

教师准备一个故障页：卡片在手机溢出、筛选无效、请求失败却显示空列表。学生不得先改代码，必须分别从 Elements、Sources、Network 记录一条证据，再提出按可能性排序的三个假设。

<template #check>

- 每个现象都有稳定复现步骤。
- 证据包含元素/属性、变量值或请求状态，而不是“我感觉”。
- 每次只改变一个变量。
- 修复 diff 足够小，并写出回归清单。
- 能用一句话区分三个问题的根因层级。

</template>

</PracticeLab>

<AiCoach title="证据在前，AI 在后" mode="debug">

先独立收集至少两条证据，再让 AI 排序假设。要求它给出“如果假设成立，会观察到什么；如果不成立，下一步查什么”。拒绝没有复现步骤的整文件重写。

</AiCoach>

## 调试记录模板

```md
### 现象

### 最小复现步骤

### 已知证据
- UI：
- Console / Sources：
- Network / Storage：
- Vue Devtools：

### 假设与验证
1. 假设：
   验证：
   结果：

### 根因与最小修复

### 回归检查
```

接下来进入 Vue：[Vue 的心智模型](/vue/mental-model)。
