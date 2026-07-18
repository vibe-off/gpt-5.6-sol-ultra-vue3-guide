---
title: 组合式函数
description: 抽取可复用的有状态逻辑并保留清晰的数据契约
---

# 组合式函数

组合式函数（composable）是利用 Composition API 封装和复用**有状态逻辑**的函数，约定以 `use` 开头。

## 什么时候抽取

适合：

- 多个组件重复“状态 + 动作 + 副作用”。
- 组件已经难以看出主要业务流程。
- 逻辑可以形成清楚的输入/输出契约。

不适合：

- 只有两行且只用一次。
- 抽取后仍依赖大量组件内部变量。
- 仅为把文件变短，却增加来回跳转。

## 示例：useTaskFilter

```js
// src/composables/useTaskFilter.js
import { computed, ref, toValue } from 'vue'

export function useTaskFilter(tasks) {
  const filter = ref('all')

  const visibleTasks = computed(() => {
    const source = toValue(tasks)
    if (filter.value === 'active') {
      return source.filter((task) => !task.done)
    }
    if (filter.value === 'done') {
      return source.filter((task) => task.done)
    }
    return source
  })

  const counts = computed(() => {
    const source = toValue(tasks)
    return {
      all: source.length,
      active: source.filter((task) => !task.done).length,
      done: source.filter((task) => task.done).length
    }
  })

  return { filter, visibleTasks, counts }
}
```

组件传入 ref，组合式函数返回 ref/computed：

```vue
<script setup>
import { ref } from 'vue'
import { useTaskFilter } from '@/composables/useTaskFilter'

const tasks = ref([])
const { filter, visibleTasks, counts } = useTaskFilter(tasks)
</script>
```

返回对象便于按名称解构；返回响应式对象后直接解构则可能失去连接。

## 示例：可取消的请求

```js
import { ref } from 'vue'

export function useEventSearch() {
  const results = ref([])
  const status = ref('idle')
  const error = ref('')
  let controller

  async function search(query) {
    controller?.abort()
    const currentController = new AbortController()
    controller = currentController

    status.value = 'loading'
    error.value = ''

    try {
      const response = await fetch(
        '/api/events?q=' + encodeURIComponent(query),
        { signal: currentController.signal }
      )
      if (!response.ok) throw new Error('搜索失败')
      if (controller !== currentController) return
      results.value = await response.json()
      status.value = 'success'
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === 'AbortError') {
        if (controller === currentController) status.value = 'idle'
        return
      }
      if (controller !== currentController) return
      status.value = 'error'
      error.value = reason instanceof Error ? reason.message : '未知错误'
    } finally {
      if (controller === currentController) controller = undefined
    }
  }

  function cancel() {
    controller?.abort()
  }

  return { results, status, error, search, cancel }
}
```

组合式函数仍要定义谁负责何时调用 `cancel`，不能因为抽出文件就忘记生命周期。

## 可测试的契约

测试组合式函数时关注行为：

- 输入任务变化，`visibleTasks` 是否更新。
- 切换 filter，源数组是否保持不变。
- 快速搜索时旧请求是否被取消。
- 失败后再次 search 能否恢复。

不要只断言“ref 存在”或内部函数调用次数，除非那是公开行为。

## Bug Clinic：万能 useApp

一个 `useApp()` 同时管理登录、主题、活动、任务、路由与通知。它成为没有约束的全局 store，任何组件都能改任何状态。拆分依据应是业务能力与生命周期，而不是“所有可复用代码放一起”。

<PracticeLab title="抽取而不过度抽象" level="C">

从项目中选择一段至少被两个组件使用的逻辑，写出输入、输出、副作用和清理责任，再提取 composable。保留一次提取前后对比。

<template #check>

- 名称表达能力，如 `useEventSearch`，不是 `useCommon`。
- 输入既可观察又有文档，输出保持最小。
- 源数据不会被意外原地排序或替换。
- 副作用能取消或清理。
- 至少有三个行为测试或手工验证场景。

</template>

</PracticeLab>

<AiCoach title="让 AI 质疑抽象" mode="review">

给 AI 看提取前后 API，要求它列出：耦合是否真的降低、是否隐藏所有权、是否需要清理、命名是否过宽。不要只问“这样写好吗”。

</AiCoach>

下一课：[Router 与 Pinia](/vue/router-pinia)。
