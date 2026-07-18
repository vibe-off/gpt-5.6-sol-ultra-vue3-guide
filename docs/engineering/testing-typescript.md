---
title: 测试、TypeScript 与代码质量
description: 用行为测试、静态类型和自动检查提升 Vue 项目的可信度
---

# 测试、TypeScript 与代码质量

“我点过一次，能用”不是可重复的质量证据。测试、类型、lint 与构建把关键假设变成可以再次执行的检查。

## 测试最有价值的行为

优先级：

1. 用户最重要的路径。
2. 容易出错的边界与失败路径。
3. 复杂纯函数和状态转换。
4. 曾经发生过的缺陷。

不要为了覆盖率测试框架实现细节，例如 ref 是否存在、内部函数调用了几次、组件内部 class 名是什么。

## 纯函数测试

```js
// task-filter.test.js
import { describe, expect, it } from 'vitest'
import { getVisibleTasks } from './task-filter'

const tasks = [
  { id: '1', done: true },
  { id: '2', done: false }
]

describe('getVisibleTasks', () => {
  it('returns only active tasks', () => {
    expect(getVisibleTasks(tasks, 'active')).toEqual([
      { id: '2', done: false }
    ])
  })

  it('does not mutate source tasks', () => {
    getVisibleTasks(tasks, 'done')
    expect(tasks).toEqual([
      { id: '1', done: true },
      { id: '2', done: false }
    ])
  })
})
```

第二个测试保护了数据所有权，不只是“得到一个数组”。

## 组件测试关注用户可见结果

```js
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TaskForm from './TaskForm.vue'

describe('TaskForm', () => {
  it('shows an accessible error for blank title', async () => {
    const wrapper = mount(TaskForm)

    await wrapper.get('button[type="submit"]').trigger('submit')

    expect(wrapper.get('[role="alert"]').text()).toContain('请输入任务名称')
    expect(wrapper.emitted('add')).toBeUndefined()
  })

  it('emits a normalized title', async () => {
    const wrapper = mount(TaskForm)

    await wrapper.get('input').setValue('  写   测试  ')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.emitted('add')?.[0]).toEqual(['写 测试'])
  })
})
```

测试通过语义选择器和用户动作观察公开行为。样式重构不应导致业务测试全部失效。

## 异步测试覆盖失败与竞态

至少验证：

- 请求开始时显示加载。
- 200 空数组显示空状态。
- 500 显示错误与重试。
- 重试成功能恢复。
- 快速切换查询时旧响应不覆盖新响应。

使用可控 mock，不让单元测试依赖不稳定公网。

## TypeScript 是反馈工具，不是毕业仪式

在学生理解 JavaScript 数据流后引入 TypeScript：

```vue
<script setup lang="ts">
interface Task {
  id: string
  title: string
  done: boolean
}

const props = defineProps<{
  task: Task
  compact?: boolean
}>()

const emit = defineEmits<{
  toggle: [id: string]
  remove: [id: string]
}>()
</script>
```

类型可以提前发现 id 混用、遗漏字段与事件 payload 错误，但不能证明业务逻辑、接口权限或页面可用性正确。

### 渐进迁移

1. 为领域对象定义接口。
2. 为组件 props/emits 添加类型。
3. 为 composable 输入输出添加类型。
4. 为 API 响应建立运行时校验；TypeScript 不会验证真实 JSON。
5. 收紧 `any`，不要一次改完整项目。

## 自动化质量门

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "type-check": "vue-tsc --build",
    "test:unit": "vitest",
    "build": "vite build",
    "validate": "npm run lint && npm run type-check && npm run test:unit -- --run && npm run build"
  }
}
```

以项目实际脚本为准。最终提交前运行完整 validate，而不是只依赖编辑器绿线。

<PracticeLab title="为关键路径建立证据" level="D">

为毕业项目选择三个关键行为：筛选、收藏、失败后重试。每个行为至少有一个正向和一个失败/边界测试，再把 TypeScript 引入一个组件契约。

<template #check>

- 测试失败时信息能指向业务行为。
- 不依赖真实公网或测试顺序。
- 至少一个测试能防止历史缺陷回归。
- 没有用 `any` 绕过主要领域对象。
- lint、type-check、test、build 全部通过。

</template>

</PracticeLab>

<AiCoach title="AI 生成测试候选" mode="review">

给 AI 需求与公开契约，让它先列测试矩阵，不写代码。删除只测实现细节或重复的案例，再让它为选中的行为起草测试。你必须故意破坏实现，确认测试真的会失败。

</AiCoach>

下一课：[性能、无障碍与安全](/engineering/performance-a11y-security)。
