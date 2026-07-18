<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <aside class="version-badge" aria-label="课程技术版本">
    <div><span class="version-dot" aria-hidden="true" />已核验 · 2026-07-17</div>
    <ul>
      <li><strong>Vue 3.5.40</strong><span>稳定版</span></li>
      <li><strong>Vue 3.6</strong><span>预发布，不作教学主线</span></li>
      <li><strong>VitePress 1.6.4</strong><span>稳定版</span></li>
    </ul>
    <a :href="withBase('/reference/resources')">查看核验来源与更新方法 →</a>
  </aside>
</template>
