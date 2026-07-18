---
title: HTML：给内容正确的结构
description: 用语义、表单与无障碍基础建立可靠页面骨架
---

# HTML：给内容正确的结构

**建议用时：** 2 课时讲解 + 2 课时实践<br>
**本节产物：** 一张可用键盘操作、结构清楚的校园活动详情页

## 学习目标

完成后你应能：

- 用语义元素表达页面区域，而不是用 `div` 猜结构。
- 建立正确的标题层级、链接、按钮、图片与列表。
- 让表单标签、错误提示和键盘操作可用。
- 在 Elements 与 Accessibility Tree 中验证结构。

## 先预测：浏览器只看外观吗？

下面两段代码可能看起来一样：

```html
<div class="title">报名参加 AI 创作营</div>
<div class="button" onclick="submitForm()">提交</div>
```

```html
<h1>报名参加 AI 创作营</h1>
<button type="submit">提交</button>
```

第二段不只是“更规范”。它为浏览器、搜索引擎、键盘和读屏软件提供了可理解的角色与行为。CSS 可以改变外观，但不能可靠补回丢失的语义。

## 心智模型：HTML 是内容模型

写标签前先问三件事：

1. 这是什么内容：标题、导航、文章、列表、表单还是补充信息？
2. 用户要对它做什么：访问、跳转、提交、展开还是仅阅读？
3. 如果去掉 CSS，它是否仍有清楚顺序？

一个活动页可以这样分区：

```html
<header>
  <a href="/" aria-label="校园活动平台首页">Campus Hub</a>
  <nav aria-label="主导航">
    <a href="/events">全部活动</a>
    <a href="/my">我的报名</a>
  </nav>
</header>

<main>
  <article>
    <header>
      <p>创新创业学院</p>
      <h1>AI 创作营：从问题到作品</h1>
      <p><time datetime="2026-09-18T14:00">9 月 18 日 14:00</time></p>
    </header>

    <section aria-labelledby="intro-heading">
      <h2 id="intro-heading">活动简介</h2>
      <p>两小时完成一次可解释、可验证的 AI 协作实践。</p>
    </section>
  </article>
</main>

<footer>
  <p>如需帮助，请联系活动负责人。</p>
</footer>
```

## 元素选择的四个高频判断

### 链接还是按钮？

- **跳到另一个地址**：`<a href="...">`。
- **在当前页面触发动作**：`<button>`。

不要用 `div` 模拟按钮。它没有默认键盘行为、焦点和按钮角色。

### 图片是否需要替代文本？

- 传递信息：`alt` 写出图片在当前语境中的意义。
- 纯装饰：`alt=""`，让读屏软件忽略。
- 不要写“图片”“一张图”；设备已经知道它是图片。

### 标题能跳级吗？

标题表达文档层级，不是字号工具。通常一页一个主要 `h1`，下属部分使用 `h2`，再细分才使用 `h3`。想改变大小请用 CSS。

### 列表是不是列表？

课程步骤、活动条件、导航选项都具有集合关系。使用 `ul`/`ol` 与 `li`，不要用多个段落和破折号模拟。

## 表单：标签是契约

```html
<form id="signup-form">
  <div>
    <label for="student-name">姓名</label>
    <input
      id="student-name"
      name="studentName"
      autocomplete="name"
      required
    >
  </div>

  <fieldset>
    <legend>参与方式</legend>
    <label><input type="radio" name="mode" value="offline" checked> 线下</label>
    <label><input type="radio" name="mode" value="online"> 线上</label>
  </fieldset>

  <p id="form-error" role="alert" hidden></p>
  <button type="submit">提交报名</button>
</form>
```

关键点：

- `label` 的 `for` 与输入框 `id` 对应，点击文字也能聚焦。
- 同组单选框共享 `name`；`fieldset` 与 `legend` 表达组名。
- 浏览器可以用 `required`、`type="email"` 等做第一层约束，但业务验证仍需 JavaScript。
- 动态错误使用明确文字，并与字段建立关联；不能只把边框变红。
- 表单内不触发表单提交的按钮要写 `type="button"`。

## Bug Clinic：页面“看起来没问题”

现象：

- Tab 键无法聚焦“查看详情”。
- 点击“邮箱”文字不会聚焦输入框。
- 读屏软件把四个区域都读作普通文本。

坏代码：

```html
<div class="nav">
  <div onclick="location.href='/events'">查看详情</div>
</div>
<div class="label">邮箱</div>
<input id="email" type="text">
```

调试证据：

1. 在 Elements 面板选中元素，查看 Accessibility 中的 Role。
2. 只用 Tab、Shift+Tab、Enter 与 Space 操作。
3. 暂时关闭 CSS，观察信息顺序。

最小修复是把导航动作改为带 `href` 的链接，把普通文字改为与输入框关联的 `label`，并为页面区域使用合适的语义元素。

<PracticeLab title="校园活动详情页" level="B">

实现包含站点导航、活动标题、时间地点、三条参与条件、负责人信息与报名表单的页面。先只写 HTML；不允许通过增加 `div` 和 class 解决语义问题。

<template #hint>

在纸上先画出文档大纲：页面标题下有哪几个二级部分？“参与条件”是否是列表？负责人邮箱是动作还是文字？

</template>

<template #check>

- 去掉 CSS 后仍有正确阅读顺序。
- 标题层级无跳跃；导航有可理解的名称。
- 所有输入框都有可点击标签。
- Tab 顺序符合视觉和阅读顺序。
- 按钮与链接的用途没有混用。
- W3C Validator 或编辑器没有明显嵌套错误。

</template>

</PracticeLab>

<AiCoach title="让 AI 做语义评审" mode="review">

把**脱敏后的 HTML**交给 AI，要求它按“语义结构、键盘、表单标签、替代文本、标题层级”五项检查，并为每条建议说明可验证方法。你要在浏览器中逐项复现，不能因为建议听起来专业就直接接受。

</AiCoach>

## Exit Ticket

1. 为什么一个带点击事件的 `div` 仍不等于按钮？
2. `alt=""` 与缺少 `alt` 有什么区别？
3. 如何在浏览器里证明表单标签真的关联成功？

下一课：[CSS：从盒模型到响应式](/foundations/css)。
