---
title: Vue 迁移挑战
description: 将原生 JavaScript 功能迁移为状态驱动、组件化的 Vue 3 应用
---

# Vue 迁移挑战

## 任务

从原生任务看板中选择“列表 + 筛选 + 新增 + 持久化”模块，迁移到 Vue 3。禁止把原文件整体交给 AI 后直接提交生成结果。

## 第一步：迁移前状态表

| 类别 | 内容示例 | Vue 去向 |
|---|---|---|
| 原始状态 | tasks、filter、draft | `ref` / `reactive` |
| 派生状态 | visibleTasks、counts | `computed` |
| 用户事件 | add、toggle、remove | 命名函数 + emit |
| 副作用 | localStorage | watch 或明确动作边界 |
| 外部输入 | 初始任务、路由 query | props / route |

如果你不能填写这张表，就还没有准备好迁移。

## 第二步：设计组件契约

```text
TaskBoard（状态所有者）
├─ TaskForm
│  └─ emits: add(title)
├─ TaskFilters
│  ├─ props: modelValue, counts
│  └─ emits: update:modelValue(filter)
└─ TaskList
   ├─ props: tasks
   └─ TaskRow
      ├─ props: task
      └─ emits: toggle(id), remove(id)
```

组件名、prop 和事件都应能从领域语言理解。

## 第三步：先跑通一条垂直路径

按顺序：

1. 渲染静态任务列表。
2. 任务数据改为 ref。
3. 实现 toggle，从点击到 DOM 更新完整跑通。
4. 添加 computed 筛选。
5. 拆 TaskRow 并使用 props/emit。
6. 添加表单。
7. 最后接入持久化。

每一步都运行并提交，避免一次制造十个未知变量。

## 必须解决的故障

教师至少注入四个：

- 脚本中遗漏 `.value`。
- 解构 reactive 后字段不再更新。
- 使用数组索引作为 key，排序后输入状态错位。
- 子组件直接修改 prop。
- watch 持久化时触发循环。
- 旧 localStorage JSON 损坏导致白屏。

学生报告必须包含复现、证据、假设、最小修复和回归。

## 现场变更

完成后抽取一张：

1. 增加“逾期”筛选，不能保存第二份逾期列表。
2. 支持编辑标题，取消时恢复原值。
3. 删除前出现确认对话框并正确管理焦点。
4. 让筛选条件进入 URL query，刷新后恢复。
5. 将持久化逻辑提取为 composable，并加损坏数据测试。

<PracticeLab title="迁移答辩" level="D">

用 5 分钟展示：原生版本的一处命令式 DOM 更新如何变为状态驱动；为什么一个值使用 computed；为什么一个状态留在父组件；一次 AI 建议为何被拒绝。

<template #check>

- 没有手动查询 DOM 更新普通内容。
- 原始与派生状态没有重复。
- props 向下、events 向上。
- 列表 key 稳定。
- 持久化失败可恢复。
- `npm run build` 与关键行为测试通过。

</template>

</PracticeLab>

下一项目：[毕业项目：校园生活服务台](/projects/capstone)。
