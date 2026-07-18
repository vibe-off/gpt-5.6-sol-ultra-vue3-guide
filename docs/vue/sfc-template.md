---
title: SFC 与模板语法
description: 使用单文件组件、指令、列表、条件与事件描述界面
---

# SFC 与模板语法

Vue 单文件组件（SFC）把一个组件的逻辑、结构与样式放在 `.vue` 文件中：

```vue
<script setup>
// 状态、派生值、事件和组合式函数
</script>

<template>
  <!-- 声明状态应该如何显示 -->
</template>

<style scoped>
/* 当前组件的局部样式 */
</style>
```

“放在一起”不等于所有逻辑都塞进一个组件。组件仍需有清楚职责，复用逻辑可进入组合式函数。

## 插值与绑定

```vue
<script setup>
const event = {
  title: 'AI 创作营',
  seatsLeft: 8,
  coverUrl: '/images/ai-camp.webp',
  featured: true
}
</script>

<template>
  <article :class="{ featured: event.featured }">
    <img :src="event.coverUrl" :alt="event.title + '活动封面'">
    <h2>{{ event.title }}</h2>
    <p>剩余 {{ event.seatsLeft }} 个名额</p>
    <button :disabled="event.seatsLeft === 0">立即报名</button>
  </article>
</template>
```

- `{{ }}` 输出文本并自动转义。
- `:attribute` 是 `v-bind:attribute` 简写。
- 不要用 `v-html` 展示不可信内容；它可能造成 XSS。

## 条件：v-if 与 v-show

```vue
<p v-if="status === 'loading'">正在加载…</p>
<p v-else-if="status === 'error'" role="alert">{{ error }}</p>
<p v-else-if="events.length === 0">暂时没有活动</p>
<EventList v-else :events="events" />
```

- `v-if` 真正创建/销毁分支，适合低频切换或互斥状态。
- `v-show` 元素始终存在，只切换 display，适合高频显隐。
- 四态要互斥，避免同时显示“加载中”和旧错误。

## 列表与 key

```vue
<ul>
  <li v-for="task in visibleTasks" :key="task.id">
    <input
      :id="'task-' + task.id"
      type="checkbox"
      :checked="task.done"
      @change="toggleTask(task.id)"
    >
    <label :for="'task-' + task.id">{{ task.title }}</label>
  </li>
</ul>
```

`key` 帮助 Vue 识别每个项目的身份。优先使用稳定、唯一的业务 id，不用数组索引。列表排序或插入时，索引会代表不同数据，可能让输入状态或组件实例错位。

## 事件与修饰符

```vue
<form @submit.prevent="addTask">
  <input v-model.trim="draft" aria-label="新任务名称">
  <button type="submit">新增</button>
</form>

<a href="/danger" @click.prevent="confirmLeave">离开编辑页</a>
```

`.prevent` 表达 `preventDefault()`，`.stop` 表达停止传播。修饰符应服务明确交互，不要为了“阻止所有问题”到处加 `.stop`。

## 模板保持简单

模板表达式适合读取与少量判断，不适合复杂数据转换：

```vue
<!-- 难读、每次渲染都会重复创建转换 -->
<li v-for="task in tasks.filter(t => !t.done).sort(sorter)" :key="task.id">
  {{ task.title }}
</li>

<!-- 逻辑命名后更清楚 -->
<li v-for="task in activeTasks" :key="task.id">
  {{ task.title }}
</li>
```

把派生列表放入 computed，把动作放入命名函数。

## scoped 样式的边界

`<style scoped>` 会给选择器添加属性范围，防止普通规则泄漏。但它不是 Shadow DOM：

- 全局设计令牌与 reset 应放在全局样式。
- 传给子组件的根元素仍可能受到父组件样式影响。
- 深度选择器应谨慎使用；频繁覆盖子组件内部通常说明契约不清。

## Bug Clinic：输入框状态跑到另一行

坏代码：

```vue
<TaskRow
  v-for="(task, index) in sortedTasks"
  :key="index"
  :task="task"
/>
```

复现：编辑第二行输入框，然后按截止日期排序，输入框内容仍留在第二个组件实例，但它已经对应另一条任务。改用 `:key="task.id"` 恢复身份关系。

<PracticeLab title="活动列表四态" level="C">

实现一个活动列表组件：加载、错误、空、成功四个互斥状态；成功时支持“只看有名额”的筛选，并显示正确的按钮禁用状态。

<template #check>

- 分支互斥，不会同时出现旧数据与全屏加载提示。
- 每项使用稳定 id 作为 key。
- 过滤逻辑位于 computed，不在模板内排序/过滤。
- 图片有语境化 alt；无名额按钮真正 disabled。
- 键盘能完成筛选与打开活动。

</template>

</PracticeLab>

<AiCoach title="模板代码审查" mode="review">

让 AI 只检查：不稳定 key、模板中的复杂表达式、错误的链接/按钮语义、`v-html` 风险、条件分支遗漏。要求每条问题给出复现情境，而不是只引用风格规则。

</AiCoach>

下一课：[响应式与派生状态](/vue/reactivity)。
