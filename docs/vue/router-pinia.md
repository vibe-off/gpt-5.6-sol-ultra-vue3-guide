---
title: Router 与 Pinia
description: 组织多页面导航、路由状态与真正需要共享的应用状态
---

# Router 与 Pinia

Vue Router 管理“URL 对应哪个界面”，Pinia 管理“多个不相邻组件真正共享的客户端状态”。它们都不是把所有变量集中起来的理由。

## 路由先从信息架构开始

校园生活服务台可以有：

```text
/
/events
/events/:id
/favorites
/profile
```

路由配置：

```js
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
    { path: '/events', name: 'events', component: () => import('@/views/EventsView.vue') },
    {
      path: '/events/:id',
      name: 'event-detail',
      component: () => import('@/views/EventDetailView.vue'),
      props: true
    },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
```

路由组件懒加载可以减少首屏包体。详情页刷新必须能根据 URL 参数重新获取数据，不能只依赖从列表页点击时留在内存里的对象。

## 用 RouterLink，而不是手拼点击

```vue
<RouterLink
  :to="{ name: 'event-detail', params: { id: event.id } }"
>
  {{ event.title }}
</RouterLink>
```

命名路由比硬编码字符串更容易重构。导航是链接语义，不要用按钮加 `router.push` 代替所有链接。

## 观察需要的路由字段

```js
import { useRoute } from 'vue-router'
import { watch } from 'vue'

const route = useRoute()

watch(
  () => route.params.id,
  (id) => loadEvent(String(id)),
  { immediate: true }
)
```

不要 watch 整个 route 对象；只观察业务真正依赖的字段。

## Pinia Setup Store

```js
// src/stores/favorites.js
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref([])
  const count = computed(() => ids.value.length)

  function toggle(id) {
    ids.value = ids.value.includes(id)
      ? ids.value.filter((item) => item !== id)
      : [...ids.value, id]
  }

  function has(id) {
    return ids.value.includes(id)
  }

  return { ids, count, toggle, has }
})
```

组件中保持响应式解构：

```vue
<script setup>
import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
const { count } = storeToRefs(favorites)
const { toggle, has } = favorites
</script>
```

store 的方法可以直接解构，响应式 state/getter 使用 `storeToRefs`。

## 什么不该进 Pinia

- 某个弹窗是否打开。
- 一个输入框的草稿。
- 只在一页使用的加载状态。
- 能从 store 其他字段计算的重复计数。
- 服务器列表的永久副本，却没有缓存失效策略。

“以后可能用”不是全局状态的充分理由。

## 路由守卫保持简单

```js
router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isSignedIn) {
    return {
      name: 'sign-in',
      query: { redirect: to.fullPath }
    }
  }
})
```

守卫处理导航许可，不适合塞入所有页面请求和 UI 初始化。真正的后端权限仍必须在服务器验证。

## Bug Clinic：刷新详情页变空白

根因：页面只从 Pinia 中读取“用户刚才点击的 event”，刷新后内存清空。修复是把 URL 中的 id 视为事实来源，详情页按 id 加载；store 可缓存，但不能成为唯一入口。

<PracticeLab title="可刷新、可分享的导航 MVP" level="D">

为校园服务台建立列表、详情、收藏、个人页和 404。详情 URL 可复制到新标签打开；收藏跨页面共享，但筛选条件保持在 URL query 或当前页面。

<template #check>

- 刷新 `/events/:id` 仍能恢复详情。
- 浏览器前进/后退行为正确。
- 当前导航有可感知状态。
- 仅真正共享的收藏进入 Pinia。
- 使用 `storeToRefs` 后响应式未丢失。
- 未登录重定向保留原目标，后端权限不依赖前端守卫。

</template>

</PracticeLab>

<AiCoach title="状态归属决策评审" mode="review">

列出项目所有状态，要求 AI 为每项给出“组件本地、URL、Pinia、服务器缓存”四选一及理由。你重点找它是否把“方便”误当作“需要全局”，并写出最终决策记录。

</AiCoach>

下一阶段：[测试、TypeScript 与代码质量](/engineering/testing-typescript)。
