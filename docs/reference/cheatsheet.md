---
title: 核心知识速查
description: HTML、CSS、JavaScript 与 Vue 3 的课堂随身速查表
---

# 核心知识速查

速查表用于想起语法，不代替心智模型。遇到故障先回到[调试闭环](/reference/debug-playbook)。

## HTML

| 意图 | 元素/属性 |
|---|---|
| 页面主要内容 | `<main>`，通常每页一个 |
| 独立文章/卡片 | `<article>` |
| 有标题的页面分区 | `<section>` + 标题 |
| 页面或区域导航 | `<nav aria-label="…">` |
| 跳转 | `<a href="…">` |
| 当前页动作 | `<button type="button">` |
| 表单提交 | `<button type="submit">` |
| 输入标签 | `<label for="id">` + 匹配 id |
| 一组控件 | `<fieldset>` + `<legend>` |
| 时间 | `<time datetime="…">` |
| 装饰图片 | `alt=""` |

## CSS

```css
*,
*::before,
*::after { box-sizing: border-box; }

.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

:focus-visible {
  outline: 3px solid #2159c5;
  outline-offset: 3px;
}
```

布局判断：一条轴优先 Flex，行列关系优先 Grid，内容先用正常流，定位用于覆盖/锚定而非整页布局。

## JavaScript

### 数据转换

```js
const visible = tasks.filter((task) => !task.done)
const titles = tasks.map((task) => task.title)
const selected = tasks.find((task) => task.id === id)
const hasOverdue = tasks.some((task) => task.overdue)
```

### 安全 DOM 文本

```js
output.textContent = userInput
```

### fetch 四态

```js
status.value = 'loading'
try {
  const response = await fetch(url)
  if (!response.ok) throw new Error(String(response.status))
  data.value = await response.json()
  status.value = 'success'
} catch (error) {
  status.value = 'error'
}
```

### 常见判断

- `null`/`undefined` 与空数组不是同一含义。
- `sort` 会原地修改数组；派生排序先复制。
- HTTP 404/500 不一定让 fetch reject。
- 异步完成顺序不保证与发起顺序相同。

## Vue 3

### 响应式

```js
const count = ref(0)
count.value++

const form = reactive({ title: '' })
form.title = '新标题'

const completed = computed(() =>
  tasks.value.filter((task) => task.done).length
)
```

### 模板

```vue
<p v-if="status === 'loading'">加载中…</p>
<p v-else-if="status === 'error'" role="alert">{{ error }}</p>
<ul v-else>
  <li v-for="task in visibleTasks" :key="task.id">
    {{ task.title }}
  </li>
</ul>
```

### 组件契约

```vue
<script setup>
defineProps({ task: { type: Object, required: true } })
const emit = defineEmits(['toggle'])
</script>

<template>
  <button @click="emit('toggle', task.id)">切换</button>
</template>
```

### 选择 API

| 问题 | 选择 |
|---|---|
| 一个会变化的值 | `ref` |
| 紧密对象表单 | `reactive` |
| 从状态得到值 | `computed` |
| 变化后执行副作用 | `watch` |
| 父给子输入 | props |
| 子报告事件 | emit |
| 传入一段结构 | slot |
| 复用有状态逻辑 | composable |
| 跨页面真实共享 | Pinia |
| 可分享/前后退状态 | URL / Router |

## 提交前五问

1. 状态有唯一来源吗？
2. loading、empty、error、success 都处理了吗？
3. Console、Network、键盘与手机检查了吗？
4. 自动测试和 build 通过了吗？
5. 我能解释、修改并为 AI 代码负责吗？

查看[官方资源与版本说明](/reference/resources)。
