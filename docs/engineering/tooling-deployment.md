---
title: 工程化与部署
description: 使用环境配置、Git、自动化质量门和生产验证交付 Vue 应用
---

# 工程化与部署

工程化的目标是让团队可以稳定重复“安装 → 开发 → 检查 → 构建 → 发布 → 回退”，不是收集更多配置文件。

## package.json 是项目入口

每位同学都应能解释：

- `dependencies` 与 `devDependencies` 的区别。
- 每个 script 运行什么。
- 锁文件为什么必须提交。
- Node 与包管理器版本如何对齐。

不要手工编辑锁文件，也不要在一次无关修改中更新所有依赖。

## 环境变量与模式

```text
.env                 # 通用，不放秘密
.env.development     # 开发环境
.env.production      # 生产环境
.env.local           # 个人本地，不提交
```

代码读取：

```js
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
```

再次提醒：`VITE_*` 会暴露给浏览器，不能保存密钥。为缺失配置尽早抛出清楚错误，而不是请求到 `undefined/api` 才失败。

## Git 保存可验证的增量

推荐节奏：

1. 从能运行的主分支创建功能分支。
2. 每个提交只完成一个可解释目的。
3. 提交前查看 diff，删除调试日志和密钥。
4. 运行项目 validate。
5. PR 描述需求、关键决策、验证证据与风险。

提交信息示例：

```text
feat(events): add recoverable empty and error states
fix(search): cancel stale requests when query changes
test(favorites): cover persistence after page reload
```

## 构建不是部署

`npm run build` 生成生产资产；部署还要确认托管平台的路径、缓存、重写和运行时配置。

生产验证至少包括：

```powershell
npm run validate
npm run build
npm run preview
```

在 preview 中检查：

- 直接打开嵌套路由和刷新。
- JS、CSS、字体、图片没有 404。
- API 基础地址指向正确环境。
- Console 没有 hydration、资源或运行时错误。
- 手机宽度、键盘与失败路径可用。

### 子路径部署

如果站点部署到 `https://example.com/campus/`，需要配置 Vite 的 `base`，Router 使用 `import.meta.env.BASE_URL`。硬编码以 `/` 开头的资产和路由可能在子路径失效。

## 自动化质量门

一个最小 CI 流程：

```yaml
name: validate

on:
  pull_request:
  push:
    branches: [main]

jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run validate
```

CI 版本应与项目约定一致。`npm ci` 依赖锁文件，适合可重复安装。

## 发布与回退

上线前记录：

- 发布的 commit。
- 迁移或配置变化。
- 健康检查 URL 与核心路径。
- 失败时如何回退。
- 谁观察错误、性能与用户反馈。

能发布但不能定位当前版本、不能回退，不算完整交付。

<PracticeLab title="从本机到可重复交付" level="D">

为毕业项目建立 `validate` 脚本和 CI，创建生产构建并用 preview 验证。模拟一个错误 API 地址，确认用户看到可恢复反馈，再恢复正确配置。

<template #check>

- 新环境可按 README 安装和启动。
- 锁文件已提交，Node 版本有说明。
- lint、type-check、test、build 是一个质量门。
- 生产预览直接刷新详情路由不报 404。
- 前端 bundle 不含秘密。
- 发布记录包含版本、验证与回退方法。

</template>

</PracticeLab>

下一课：[拓展主题地图](/engineering/advanced-map)。
