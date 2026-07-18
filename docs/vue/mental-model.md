---
title: Vue 的心智模型
description: 从命令式 DOM 更新转向状态驱动、声明式的 Vue 3 应用
---

# Vue 的心智模型

**建议用时：** 2 课时<br>
**前置：** JavaScript 函数、对象、模块、DOM 与事件<br>
**本节产物：** 把原生任务计数器迁移为 Vue 组件

## Vue 3 没有替你取消 JavaScript

Vue 解决的是“状态变化后，如何可靠地让界面与之同步”。你仍需决定：

- 哪些数据是状态。
- 哪些值可以从状态计算。
- 用户事件如何改变状态。
- 副作用何时发生、怎样清理。
- 组件之间如何交换信息。

## 从命令式更新到声明式描述

原生写法通常手动寻找并更新 DOM：

```js
let count = 0
const output = document.querySelector('#count')
const button = document.querySelector('#increment')

button.addEventListener('click', () => {
  count += 1
  output.textContent = String(count)
})
```

Vue 写法描述“界面应该由什么状态得到”：

```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button type="button" @click="count++">
    已完成 {{ count }} 项
  </button>
</template>
```

心智模型是：

> 事件改变响应式状态 → Vue 追踪依赖 → 重新计算需要更新的部分 → DOM 与状态一致

你不再把 DOM 当作事实来源；状态才是。

## 三类数据先分清

```vue
<script setup>
import { computed, ref } from 'vue'

// 原始状态：用户或系统会改变
const tasks = ref([
  { id: 1, title: '学习响应式', done: true },
  { id: 2, title: '完成迁移练习', done: false }
])
const filter = ref('all')

// 派生状态：能从原始状态计算，不再保存第二份
const visibleTasks = computed(() => {
  if (filter.value === 'active') {
    return tasks.value.filter((task) => !task.done)
  }
  if (filter.value === 'done') {
    return tasks.value.filter((task) => task.done)
  }
  return tasks.value
})

// 事件处理：改变原始状态
function toggleTask(id) {
  const task = tasks.value.find((item) => item.id === id)
  if (task) task.done = !task.done
}
</script>
```

不要创建一个 `filteredTasks` ref，然后用 watch 手动同步；那会让同一事实出现两份状态。

## 为什么主线使用 Composition API

Vue 3 的 Options API 仍被完整支持，不是“错误写法”。但完整应用的官方建议是 SFC + Composition API。本课程使用 `<script setup>`，因为它：

- 按功能组织状态、计算与动作，便于提取组合式函数。
- 与 TypeScript 推导自然结合。
- 减少组件实例上的 `this` 心智负担。
- 是当前 `create-vue` 示例的主流写法。

拓展章节会训练阅读 Options API，以便接手遗留项目；不要求初学阶段同时用两套 API 写每个例子。

## Vue 应用从哪里开始

```js
// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

createApp(App).mount('#app')
```

`createApp(App)` 创建应用实例，`mount('#app')` 把根组件挂载到 `index.html` 的容器。应用级插件如 Router 与 Pinia 在 mount 前注册：

```js
createApp(App)
  .use(router)
  .use(pinia)
  .mount('#app')
```

## Bug Clinic：状态变了，页面没变

坏代码：

```vue
<script setup>
let count = 0

function increment() {
  count += 1
  console.log(count)
}
</script>

<template>
  <button @click="increment">已完成 {{ count }} 项</button>
</template>
```

Console 中数字增加，但模板不更新，因为普通局部变量不是响应式状态。最小修复是使用 `ref(0)`。模板会自动解包 ref；脚本中读写则使用 `count.value`。

<PracticeLab title="迁移任务计数器" level="C">

从原生 JS 任务看板选取“筛选 + 计数”部分迁移到 Vue。迁移前写出原始状态、派生状态、事件和副作用四张清单。

<template #check>

- 列表与统计来自同一份任务状态。
- 修改任务后不直接查询和改 DOM。
- 每个 `v-for` 项使用稳定业务 id。
- 刷新持久化属于明确副作用，不混入 computed。
- 能画出“点击 → 状态 → computed → 模板”的数据流。

</template>

</PracticeLab>

<AiCoach title="让 AI 先画状态表" mode="review">

不要先让 AI 迁移代码。先给它需求，让它列出“原始状态、派生状态、事件、副作用、组件候选”，并要求标出不确定项。你校正模型后再逐块实现。

</AiCoach>

<KnowledgeCheck question="为什么 Vue 中仍然要学 DOM 和事件？">

Vue 抽象了常规 DOM 同步，但事件传播、焦点、尺寸、浏览器 API、可访问性与第三方库仍在 DOM 层工作。调试时也必须知道模板最终生成了什么。

</KnowledgeCheck>

下一课：[SFC 与模板语法](/vue/sfc-template)。
