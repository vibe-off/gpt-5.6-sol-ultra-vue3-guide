---
title: CSS：从盒模型到响应式
description: 掌握层叠、盒模型、Flex、Grid 与移动优先布局
---

# CSS：从盒模型到响应式

**建议用时：** 4 课时讲解 + 2 课时实践<br>
**本节产物：** 在 360px 到大屏都可用的校园活动卡片页

## 学习目标

- 根据来源、选择器权重与声明顺序解释“为什么样式没生效”。
- 使用 `box-sizing`、正常流与尺寸约束解决溢出。
- 在一维排列中使用 Flex，在二维页面区域中使用 Grid。
- 使用移动优先媒体查询建立少量、内容驱动的断点。
- 用 Elements、Styles、Computed 和盒模型图验证 CSS。

## 心智模型一：每个元素都是盒子

默认内容盒的最终宽度会加上内边距与边框。课程项目统一采用：

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

这让设置的 `width` 包含 padding 与 border，更符合布局直觉。但更重要的是：不要给移动界面写大量固定宽度。

```css
.page {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

`min()` 让页面在小屏保留边距，在大屏限制行宽。

## 心智模型二：层叠是一套决策过程

遇到样式未生效，按顺序查：

1. 属性有没有拼错，选择器是否匹配？
2. 声明是否被划掉？哪一条赢了？
3. 是否继承？元素本身是否有更明确的值？
4. 是否被更高权重、后出现的规则或 `!important` 覆盖？
5. 计算值和你写入的值是否相同？

不要用更多 `!important` 对抗不理解的层叠。优先保持选择器扁平：

```css
/* 难以覆盖 */
#app .page main .event-list .event-card h3 { }

/* 组件职责清楚 */
.event-card__title { }
```

## Flex 与 Grid 如何选择

### Flex：处理一条轴

导航、按钮组、卡片内部“图标 + 文本”通常是一维关系：

```css
.toolbar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.toolbar__search {
  flex: 1 1 16rem;
  min-width: 0;
}
```

`min-width: 0` 是 Flex 子项文字或输入框无法收缩时的常见修复。

### Grid：处理行和列

```css
.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}
```

这一条能在空间允许时增加列，小屏自动退回单列。它比为每一种设备写断点更有弹性。

## 移动优先

先写窄屏的单列和自然流，再在内容真的需要时增强：

```css
.hero {
  display: grid;
  gap: 1.5rem;
  padding-block: 3rem;
}

@media (min-width: 48rem) {
  .hero {
    grid-template-columns: 1.15fr 0.85fr;
    align-items: center;
    padding-block: 5rem;
  }
}
```

断点不是“iPhone 尺寸”，而是内容开始拥挤的临界点。拖动浏览器宽度寻找断裂位置，再决定是否需要媒体查询。

## 字体、间距与可访问性

```css
:root {
  font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
  line-height: 1.7;
}

:focus-visible {
  outline: 3px solid #2159c5;
  outline-offset: 3px;
}

.description {
  max-width: 68ch;
}
```

- 正文不要因为“精致”而过小；中文建议从 16px 左右起步。
- 行宽过长会降低阅读效率。
- 焦点样式不能被 `outline: none` 无条件删除。
- 不能只靠颜色区分成功/失败；同时提供文字或图标含义。
- 动画应尊重 `prefers-reduced-motion`。

## Bug Clinic：手机出现横向滚动

坏代码：

```css
.dashboard {
  width: 1200px;
  display: flex;
}

.dashboard main {
  width: 900px;
}

.task-title {
  white-space: nowrap;
}
```

排查不要随机改成 `overflow-x: hidden`。那只会裁掉证据。

1. 在 Elements 中逐层查看溢出元素的盒模型。
2. 给可疑元素临时加 `outline: 1px solid red`。
3. 检查固定宽度、最小宽度、长字符串、绝对定位和 `white-space`。
4. 修复产生溢出的约束，再确认 360px、390px、768px 与桌面宽度。

可能的最小方向：

```css
.dashboard {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.task-title {
  overflow-wrap: anywhere;
}

@media (min-width: 64rem) {
  .dashboard {
    grid-template-columns: 16rem minmax(0, 1fr);
  }
}
```

<PracticeLab title="响应式活动卡片墙" level="C">

为上一课的活动页增加视觉样式：移动端单列，空间足够时自动增加列；卡片底部按钮对齐；标题超长不会撑破卡片；键盘焦点明显。

<template #check>

- 360px、390px、768px、1280px 无页面级横向滚动。
- 卡片不依赖固定高度截断主要信息。
- 页面缩放到 200% 仍能完成报名。
- 对比度和焦点状态清楚。
- DevTools 中能指出一个属性的最终计算值来自哪条规则。

</template>

</PracticeLab>

<AiCoach title="比较两种布局方案" mode="review">

要求 AI 分别给出 Flex 与 Grid 方案，但先不要让它写完整 CSS。让它比较：主轴/交叉轴、自动换列、内容最小宽度、浏览器支持和维护成本。你根据页面关系做决定，再让 AI 评审最终实现。

</AiCoach>

<KnowledgeCheck question="为什么 overflow-x: hidden 通常不是修复移动端溢出的第一选择？">

它会隐藏现象，却没有消除错误尺寸约束；用户仍可能看不到内容，焦点元素也可能移到裁切区域。应先定位真正溢出的元素和约束。

</KnowledgeCheck>

下一课：[JavaScript：让页面响应用户](/foundations/javascript)。
