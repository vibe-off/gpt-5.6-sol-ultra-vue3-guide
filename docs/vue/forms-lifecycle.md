---
title: 表单、生命周期与副作用
description: 使用 v-model、验证、模板引用与生命周期管理交互和异步资源
---

# 表单、生命周期与副作用

表单的难点不是绑定输入框，而是同时处理初始值、用户输入、验证、提交、重复点击、服务器错误与焦点反馈。

## v-model 是值与事件的组合

```vue
<script setup>
import { reactive } from 'vue'

const form = reactive({
  title: '',
  category: 'study',
  seats: 1,
  agreed: false
})
</script>

<template>
  <input v-model.trim="form.title">

  <select v-model="form.category">
    <option value="study">学习</option>
    <option value="sports">体育</option>
  </select>

  <input v-model.number="form.seats" type="number" min="1">

  <label>
    <input v-model="form.agreed" type="checkbox">
    我确认信息真实
  </label>
</template>
```

`.trim` 与 `.number` 是输入规范化工具，不是完整业务验证。`Number('')`、范围和服务器规则仍需明确处理。

## 错误可以从当前值计算

```js
import { computed, reactive, ref } from 'vue'

const form = reactive({ title: '', email: '' })
const touched = reactive({ title: false, email: false })
const submitting = ref(false)

const errors = computed(() => ({
  title: form.title.length < 4 ? '活动名称至少 4 个字符' : '',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ? ''
    : '请输入有效邮箱'
}))

const isValid = computed(() =>
  Object.values(errors.value).every((message) => !message)
)
```

模板中让错误与字段关联：

```vue
<label for="event-title">活动名称</label>
<input
  id="event-title"
  v-model.trim="form.title"
  :aria-invalid="Boolean(touched.title && errors.title)"
  :aria-describedby="touched.title && errors.title ? 'title-error' : undefined"
  @blur="touched.title = true"
>
<p v-if="touched.title && errors.title" id="title-error">
  {{ errors.title }}
</p>
```

不要仅用红色边框表达错误。

## 提交状态是一条状态机

```js
const submitState = reactive({
  status: 'idle', // idle | submitting | success | error
  error: ''
})

async function submitForm() {
  Object.keys(touched).forEach((key) => { touched[key] = true })
  if (!isValid.value || submitState.status === 'submitting') return

  submitState.status = 'submitting'
  submitState.error = ''

  try {
    const response = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (!response.ok) throw new Error('提交失败，请稍后重试')
    submitState.status = 'success'
  } catch (error) {
    submitState.status = 'error'
    submitState.error = error instanceof Error ? error.message : '未知错误'
  }
}
```

提交时禁用按钮并显示状态，但不要在失败后清空用户输入。

## 生命周期钩子何时使用

```js
import { onBeforeUnmount, onMounted } from 'vue'

function handleOnline() {
  // 更新联网提示
}

onMounted(() => {
  window.addEventListener('online', handleOnline)
})

onBeforeUnmount(() => {
  window.removeEventListener('online', handleOnline)
})
```

生命周期用于连接和清理外部系统：DOM、计时器、事件监听、第三方库、网络请求。普通计算不需要塞进 `onMounted`。

### 模板引用

```vue
<script setup>
import { nextTick, ref } from 'vue'

const titleInput = ref(null)
const showForm = ref(false)

async function openForm() {
  showForm.value = true
  await nextTick()
  titleInput.value?.focus()
}
</script>

<template>
  <button @click="openForm">新建活动</button>
  <form v-if="showForm">
    <input ref="titleInput">
  </form>
</template>
```

ref 访问真实元素是“逃生舱”，适合焦点、测量和第三方库；不要用它手动改普通文本和 class。

## Bug Clinic：切换页面后仍弹错误

详情页发起请求，用户很快离开；旧请求失败后仍修改已离开页面的状态。解决方向是取消请求或在清理时标记失效：

```js
const controller = new AbortController()

onBeforeUnmount(() => controller.abort())

const response = await fetch(url, { signal: controller.signal })
```

如果请求由 route 参数变化触发，应在 watch 的 cleanup 中取消上一请求，而不仅是组件卸载时。

<PracticeLab title="可恢复的活动发布表单" level="D">

实现必填字段、字符限制、邮箱验证、提交中、成功与服务器失败状态；提交失败保留输入，错误摘要出现后把焦点移动到摘要。

<template #check>

- 输入字段都有关联 label 与错误描述。
- 连续点击不会重复提交。
- 服务端 400 与网络中断有不同可理解反馈。
- 切换页面后旧请求不会覆盖新状态。
- 无鼠标也能完成填写、发现错误并重试。

</template>

</PracticeLab>

下一课：[组合式函数](/vue/composables)。
