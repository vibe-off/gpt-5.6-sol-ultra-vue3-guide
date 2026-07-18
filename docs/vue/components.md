---
title: 组件设计与通信
description: 用清晰边界、props、emit、slots 与 v-model 构建可维护组件
---

# 组件设计与通信

组件不是“把页面切成很多文件”。一个好组件有清楚职责、输入、输出与可验证行为。

## 什么时候拆组件

满足任一条件时考虑拆分：

- 一块界面在多个位置复用。
- 有独立业务含义与稳定边界，如 `EventCard`。
- 内部状态和交互已经让父组件难以阅读。
- 需要独立测试。

仅仅 20 行或有一个 `div` 不构成拆分理由。过细组件会让数据流到处跳转。

## Props 向下：定义输入契约

```vue
<!-- EventCard.vue -->
<script setup>
const props = defineProps({
  event: {
    type: Object,
    required: true
  },
  compact: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <article :class="{ compact }">
    <h3>{{ event.title }}</h3>
    <p>{{ event.location }}</p>
  </article>
</template>
```

子组件不应直接修改 prop。prop 属于父组件，单向数据流能让变化来源可追踪。

## Events 向上：报告发生了什么

```vue
<!-- TaskRow.vue -->
<script setup>
defineProps({
  task: { type: Object, required: true }
})

const emit = defineEmits({
  toggle: (id) => typeof id === 'string',
  remove: (id) => typeof id === 'string'
})
</script>

<template>
  <li>
    <button type="button" @click="emit('toggle', task.id)">
      {{ task.done ? '恢复' : '完成' }}
    </button>
    <span>{{ task.title }}</span>
    <button type="button" @click="emit('remove', task.id)">删除</button>
  </li>
</template>
```

父组件决定如何改状态：

```vue
<TaskRow
  v-for="task in tasks"
  :key="task.id"
  :task="task"
  @toggle="toggleTask"
  @remove="removeTask"
/>
```

事件名描述“发生了什么”，例如 `task-selected`，通常比 `change-data` 更清楚。

## Slots：传入结构，不制造万能 props

```vue
<!-- BaseCard.vue -->
<template>
  <article class="card">
    <header v-if="$slots.header">
      <slot name="header" />
    </header>
    <div class="card__body">
      <slot />
    </div>
    <footer v-if="$slots.actions">
      <slot name="actions" />
    </footer>
  </article>
</template>
```

父组件决定具体内容，BaseCard 只负责稳定结构。不要为了每一种文本和按钮都新增十几个 prop。

## 组件 v-model：明确双向契约

在 Vue 3.4+，可以用 `defineModel`：

```vue
<!-- SearchInput.vue -->
<script setup>
const query = defineModel({ type: String, default: '' })
</script>

<template>
  <label>
    搜索课程
    <input v-model.trim="query">
  </label>
</template>
```

父组件：

```vue
<SearchInput v-model="query" />
```

不要用 v-model 隐藏复杂业务变化。筛选器可以双向绑定简单值；提交订单等动作应使用明确事件。

## 组件边界从数据流开始

活动列表可以拆为：

```text
EventsPage（拥有查询、状态与请求）
├─ EventFilters（输入筛选，发出 change）
├─ AsyncState（显示 loading/error/empty）
└─ EventList（接收 events）
   └─ EventCard（展示一项，发出 select）
```

如果 `EventCard` 自己请求列表、修改全局筛选、保存收藏并控制路由，它的职责就过多。

## Bug Clinic：直接修改 prop

```vue
<script setup>
const props = defineProps({ task: Object })

function toggle() {
  props.task.done = !props.task.done
}
</script>
```

对象嵌套修改可能“看起来能用”，但子组件绕过了父组件的所有权。调试时无法判断是谁改了任务。应 emit id，由父组件更新状态；或传入专门的可编辑副本并定义提交契约。

<PracticeLab title="设计任务组件契约" level="D">

将任务看板拆为 `TaskFilters`、`TaskList`、`TaskRow` 和 `TaskForm`。先写每个组件的责任、props、events 与 slots，再写代码。

<template #check>

- 原始任务状态有唯一所有者。
- 子组件不直接修改 props。
- 事件携带最小、明确的 payload。
- 不把只用一次的本地开关放进 Pinia。
- 组件名表达业务含义，不是 `LeftBox`、`Part2`。
- 每个组件都能说明“为什么存在”。

</template>

</PracticeLab>

<AiCoach title="契约优先的组件生成" mode="review">

先给 AI 一张组件契约表，只让它质疑边界：是否有重复状态、事件是否过宽、谁拥有异步请求。契约确认后才生成单个组件。禁止它同时重写父子树。

</AiCoach>

下一课：[表单、生命周期与副作用](/vue/forms-lifecycle)。
