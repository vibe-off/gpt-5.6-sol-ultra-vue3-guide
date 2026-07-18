---
title: 响应式与派生状态
description: 正确使用 ref、reactive、computed 与 watch，避免重复状态
---

# 响应式与派生状态

响应式不是“变量自动变化”，而是 Vue 在读取时追踪依赖、在写入时通知使用者更新。

## ref 作为默认选择

```vue
<script setup>
import { ref } from 'vue'

const query = ref('')
const tasks = ref([])

function clearQuery() {
  query.value = ''
}
</script>

<template>
  <input v-model="query">
  <button @click="clearQuery">清空</button>
</template>
```

- 脚本中通过 `.value` 读写 ref。
- 模板会自动解包顶层 ref。
- ref 可以保存基本值、对象或数组，统一的容器语义更容易重构。

## reactive 适合紧密的对象状态

```js
import { reactive } from 'vue'

const form = reactive({
  title: '',
  category: 'study',
  errors: {}
})
```

直接修改 `form.title` 会触发更新。但不要随意解构：

```js
const { title } = form // title 是普通值，失去与 form.title 的响应式连接
```

如确需解构，用 `toRefs(form)`，或保留 `form.title` 访问。把整个 reactive 对象替换成新对象也会断开原代理引用，因此更适合修改属性。

## computed：描述派生事实

```js
import { computed, ref } from 'vue'

const tasks = ref([])
const filter = ref('all')

const visibleTasks = computed(() => {
  switch (filter.value) {
    case 'active':
      return tasks.value.filter((task) => !task.done)
    case 'done':
      return tasks.value.filter((task) => task.done)
    default:
      return tasks.value
  }
})

const summary = computed(() => ({
  total: tasks.value.length,
  completed: tasks.value.filter((task) => task.done).length
}))
```

computed 会缓存，只有依赖变化时才重新计算。getter 应保持纯粹：不要在里面请求网络、改其他状态或写 localStorage。

## watch：处理状态变化引起的副作用

适合：

- query 变化后发请求。
- 状态变化后持久化。
- 路由参数变化后加载详情。
- 与非 Vue API 同步。

不适合：仅仅为了算出另一个值。

```js
import { ref, watch } from 'vue'

const query = ref('')
const results = ref([])
const status = ref('idle')

watch(query, async (newQuery, _, onCleanup) => {
  if (!newQuery.trim()) {
    results.value = []
    status.value = 'idle'
    return
  }

  const controller = new AbortController()
  onCleanup(() => controller.abort())

  status.value = 'loading'

  try {
    const response = await fetch(
      '/api/search?q=' + encodeURIComponent(newQuery),
      { signal: controller.signal }
    )
    if (!response.ok) throw new Error('搜索失败')
    results.value = await response.json()
    status.value = 'success'
  } catch (error) {
    if (error.name !== 'AbortError') status.value = 'error'
  }
})
```

清理函数在下一次回调前取消旧请求，避免旧响应覆盖新查询。

## 状态归属的判断顺序

1. 只有一个组件使用？留在组件。
2. 父子共同使用？提升到最近共同父组件，props 向下、事件向上。
3. 能从现有状态计算？用 computed，不新增状态。
4. 跨多个不相邻页面且确实共享？再考虑 Pinia。
5. 来自服务器？明确缓存、刷新与错误策略，不要假装它是永久本地状态。

## Bug Clinic 1：脚本中忘记 .value

```js
const count = ref(0)

function increment() {
  count++ // 错误：count 是 Ref 对象
}
```

模板自动解包不代表脚本也自动解包。修复为 `count.value++`。

## Bug Clinic 2：watch 制造循环

```js
watch(tasks, () => {
  tasks.value = [...tasks.value].sort(compareByDeadline)
}, { deep: true })
```

watch 观察 tasks，又在回调中写 tasks，容易重复触发；而且排序结果本可派生。使用：

```js
const sortedTasks = computed(() =>
  [...tasks.value].sort(compareByDeadline)
)
```

复制数组避免 `sort` 原地修改源状态。

<PracticeLab title="状态去重审计" level="C">

检查一个同时保存 `tasks`、`visibleTasks`、`completedCount`、`hasTasks` 的组件。把可派生值改为 computed，只保留真正原始状态，并画出依赖图。

<template #check>

- 不再通过多个 watch 手动同步同一事实。
- computed 内没有写状态或网络请求。
- 快速搜索不会发生旧响应覆盖。
- reactive 解构没有丢失响应性。
- Vue Devtools 中状态变化路径可解释。

</template>

</PracticeLab>

<KnowledgeCheck question="computed 和 watch 的最短区分是什么？">

computed 用来**得到值**；watch 用来因状态变化而**执行副作用**。如果只是从 A 算出 B，优先 computed。

</KnowledgeCheck>

下一课：[组件设计与通信](/vue/components)。
