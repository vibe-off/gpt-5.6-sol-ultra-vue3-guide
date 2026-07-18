<script setup lang="ts">
withDefaults(defineProps<{ title?: string; mode?: 'ask' | 'review' | 'debug' }>(), {
  title: 'AI 协作站',
  mode: 'ask'
})
</script>

<template>
  <aside class="ai-coach" :data-mode="mode">
    <div class="ai-coach-label"><span aria-hidden="true">AI</span>{{ title }}</div>
    <div class="ai-coach-content"><slot /></div>
    <p class="ai-coach-rule">提交前问自己：我能解释它、运行它、验证它，并在需求变化时修改它吗？</p>
  </aside>
</template>
