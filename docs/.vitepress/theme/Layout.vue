<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

const readingProgress = ref(0)
const route = useRoute()

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = scrollable > 0
    ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
    : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})

watch(() => route.path, async () => {
  await nextTick()
  updateProgress()
})
</script>

<template>
  <div
    class="reading-progress"
    :style="{ transform: 'scaleX(' + readingProgress / 100 + ')' }"
    aria-hidden="true"
  />
  <DefaultTheme.Layout />
</template>
