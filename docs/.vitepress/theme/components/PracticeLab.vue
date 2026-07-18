<script setup lang="ts">
withDefaults(defineProps<{ title?: string; level?: 'A' | 'B' | 'C' | 'D' }>(), {
  title: '动手实验',
  level: 'B'
})
</script>

<template>
  <section class="practice-lab">
    <header><span>LEVEL {{ level }}</span><h3>{{ title }}</h3></header>
    <div class="practice-task"><slot /></div>
    <details v-if="$slots.hint">
      <summary>需要一点提示？</summary>
      <div><slot name="hint" /></div>
    </details>
    <div v-if="$slots.check" class="practice-check"><strong>验收标准</strong><slot name="check" /></div>
  </section>
</template>
