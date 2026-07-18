---
title: JavaScript：让页面响应用户
description: 从数据、函数、DOM 与事件走向异步请求和可靠状态
---

# JavaScript：让页面响应用户

**建议用时：** 10–12 课时<br>
**本节产物：** 可新增、筛选、保存并处理异步四态的原生 JavaScript 任务看板

JavaScript 是课程课时最多的部分。框架可以替换，数据、函数、事件、异步和错误处理的心智模型仍然存在。

## 学习目标

- 区分值、引用、作用域、纯函数与副作用。
- 使用数组方法把数据转换为界面需要的形状。
- 通过 DOM 与事件委托处理用户输入。
- 使用模块拆分数据、渲染与持久化职责。
- 正确处理异步请求的加载、空、成功、失败状态。

## 1. 状态不是屏幕上的文字

先定义数据：

```js
let tasks = [
  { id: 'task-1', title: '完成语义 HTML 练习', done: true },
  { id: 'task-2', title: '检查移动端溢出', done: false }
]

let filter = 'all'
```

`tasks` 和 `filter` 是状态。屏幕上的列表与数量是由它们**派生**的结果：

```js
function getVisibleTasks(tasks, filter) {
  if (filter === 'done') return tasks.filter((task) => task.done)
  if (filter === 'active') return tasks.filter((task) => !task.done)
  return tasks
}

function getSummary(tasks) {
  const completed = tasks.filter((task) => task.done).length
  return { completed, total: tasks.length }
}
```

尽量不要再保存一份 `completedCount`。两份描述同一事实的状态迟早会不一致。

## 2. 函数：输入、输出与副作用

纯函数只由输入决定输出，更容易测试：

```js
function normalizeTitle(rawTitle) {
  return rawTitle.trim().replace(/\s+/g, ' ')
}
```

写入 DOM、localStorage、网络与日志属于副作用。把它们集中在边界：

```js
function saveTasks(tasks) {
  localStorage.setItem('campus-tasks', JSON.stringify(tasks))
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('campus-tasks') || '[]')
  } catch (error) {
    console.error('任务数据损坏', error)
    return []
  }
}
```

这比把读取、计算、渲染全部塞进一个点击回调更可维护。

## 3. 数组方法是在表达数据转换

| 意图 | 方法 | 是否产生新数组 |
|---|---|---|
| 每项转换 | `map` | 是 |
| 保留满足条件的项 | `filter` | 是 |
| 找到第一项 | `find` | 否，返回元素或 `undefined` |
| 判断是否存在 | `some` | 否，返回布尔值 |
| 汇总为一个值 | `reduce` | 否，返回累计结果 |
| 逐项执行副作用 | `forEach` | 否 |

不要为了“高级”而强行使用 `reduce`。代码首先要让下一位同学读懂意图。

## 4. DOM：渲染必须考虑不可信文本

```js
const taskList = document.querySelector('[data-task-list]')

function createTaskItem(task) {
  const item = document.createElement('li')
  const title = document.createElement('span')
  const toggle = document.createElement('button')

  title.textContent = task.title
  toggle.type = 'button'
  toggle.dataset.action = 'toggle'
  toggle.dataset.id = String(task.id)
  toggle.textContent = task.done ? '标记为未完成' : '标记为完成'

  item.append(title, toggle)
  return item
}

function renderTasks(tasks) {
  taskList.replaceChildren(...tasks.map(createTaskItem))
}
```

使用 `textContent` 展示用户输入；不要把不可信内容拼进 `innerHTML`。这既减少转义错误，也降低 XSS 风险。

## 5. 事件委托：让动态列表保持可控

```js
taskList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]')
  if (!button) return

  const taskId = button.dataset.id
  if (!taskId) return
  if (button.dataset.action === 'toggle') {
    toggleTask(taskId)
  }
})
```

把监听器放在稳定的父元素上，新增加的任务也自动生效。调试时区分：

- `event.target`：真正被点击的最深元素。
- `event.currentTarget`：注册监听器的元素。

## 6. 表单：先验证，再更新状态

```js
form.addEventListener('submit', (event) => {
  event.preventDefault()

  const data = new FormData(form)
  const title = normalizeTitle(String(data.get('title') || ''))

  if (!title) {
    showError('请输入任务名称')
    return
  }

  tasks = [...tasks, { id: crypto.randomUUID(), title, done: false }]
  saveTasks(tasks)
  render()
  form.reset()
})
```

输入、业务状态、持久化与界面反馈各有边界。修改数据后统一调用 `render()`，可以减少“某个角落忘记更新”的情况。

## 7. 异步不是只有 await

一个可靠的数据区域至少要区分四种状态：

```js
const viewState = {
  status: 'idle', // idle | loading | success | error
  data: [],
  error: ''
}

async function loadEvents() {
  viewState.status = 'loading'
  render()

  try {
    const response = await fetch('/api/events')
    if (!response.ok) {
      throw new Error('请求失败：' + response.status)
    }

    viewState.data = await response.json()
    viewState.status = 'success'
  } catch (error) {
    viewState.error = error instanceof Error ? error.message : '未知错误'
    viewState.status = 'error'
  } finally {
    render()
  }
}
```

`fetch` 只有在网络层失败时才 reject；404/500 仍需检查 `response.ok`。成功后数据为空也不是错误，应显示清楚的空状态和下一步。

### 防止旧请求覆盖新结果

快速切换筛选条件时，先发出的请求可能最后返回：

```js
let latestRequest = 0

async function searchEvents(query) {
  const requestId = ++latestRequest
  const response = await fetch('/api/events?q=' + encodeURIComponent(query))
  const data = await response.json()

  if (requestId !== latestRequest) return
  renderResults(data)
}
```

生产项目还可以使用 `AbortController` 取消旧请求。核心不是背 API，而是理解**异步完成顺序不等于发起顺序**。

## Bug Clinic：筛选按钮变了，列表没变

坏代码：

```js
let filter = 'all'

filterButtons.addEventListener('click', (event) => {
  filter = event.target.dataset.filter
  event.target.setAttribute('aria-pressed', 'true')
})

function render() {
  renderTasks(tasks)
}
```

证据：

- 断点中 `filter` 已更新。
- 按钮样式已改变。
- `render` 没有在点击后执行。
- 即使执行，仍渲染原始 `tasks`。

最小修复需要更新所有按钮状态、调用 `render()`，并在渲染时使用 `getVisibleTasks(tasks, filter)`。这是两处独立根因，不能只改 CSS。

<PracticeLab title="原生 JS 任务看板" level="D">

实现新增、编辑、删除、完成切换、全部/进行中/已完成筛选与 localStorage。再加入一个模拟数据加载区，明确显示加载、空、失败、成功四态。

<template #hint>

先写纯函数和状态对象，再写渲染。把持久化放在一个模块里；不要在每个事件回调中复制 DOM 更新。

</template>

<template #check>

- 刷新后数据保留；损坏的 localStorage 不会让应用白屏。
- 空标题被拒绝；超长标题不撑破布局。
- 动态列表只注册必要的事件监听器。
- 404/500 会进入失败状态，并有重试入口。
- 筛选和计数都由同一份任务状态派生。
- Console 无未处理异常，Network 证据与界面状态一致。

</template>

</PracticeLab>

<AiCoach title="让 AI 生成边界，而不是整站" mode="review">

把纯函数签名、数据结构和验收条件交给 AI，让它列出 10 个边界输入与测试预期。你先判断哪些真正有价值，再实现。对于它生成的代码，逐项检查是否修改输入数组、是否处理 `undefined`、是否引入不存在的浏览器 API。

</AiCoach>

## Exit Ticket

1. 为什么 `filter`、可见列表和已完成数量不应都作为独立状态保存？
2. `fetch` 收到 500 时为什么可能不会进入 `catch`？
3. 快速搜索的旧结果覆盖新结果，根因属于 CSS、DOM 还是异步时序？

下一课：[浏览器与 DevTools](/foundations/browser-devtools)。
