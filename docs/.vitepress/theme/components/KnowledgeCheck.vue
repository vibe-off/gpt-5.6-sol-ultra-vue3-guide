<script setup lang="ts">
defineProps<{ question: string }>()
</script>

<template>
  <details class="knowledge-check">
    <summary><span>自测</span>{{ question }}</summary>
    <div class="knowledge-answer"><slot /></div>
  </details>
</template>
