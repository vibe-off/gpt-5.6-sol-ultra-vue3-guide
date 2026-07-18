<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

const storageKey = 'vue3-ai-guide-progress-v1'
const weeks = [
  'HTML、Web 工作方式与 DevTools',
  'CSS 层叠、盒模型与布局',
  '响应式设计与无障碍',
  'JavaScript 类型、函数与作用域',
  'DOM、事件、数组与对象',
  '异步请求与错误四态',
  'Vite、SFC、模板与响应式',
  '计算属性、组件与单向数据流',
  '表单、生命周期与组合式函数',
  'Vue Router 与 Pinia',
  '测试、TypeScript、性能与安全',
  '现场变更、答辩与交付复盘'
]

const completed = ref<number[]>([])
const isReady = ref(false)
const storageWarning = ref('')
const percentage = computed(() => Math.round((completed.value.length / weeks.length) * 100))

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    if (Array.isArray(saved)) {
      const validWeeks = saved.filter(
        (item): item is number => Number.isInteger(item) && item >= 0 && item < weeks.length
      )
      completed.value = [...new Set(validWeeks)]
    }
  } catch {
    completed.value = []
    storageWarning.value = '浏览器无法读取已保存的进度，本次记录从 0 开始。'
  }
  isReady.value = true
})

function toggle(index: number) {
  completed.value = completed.value.includes(index)
    ? completed.value.filter((item) => item !== index)
    : [...completed.value, index]
  try {
    localStorage.setItem(storageKey, JSON.stringify(completed.value))
    storageWarning.value = ''
  } catch {
    storageWarning.value = '当前浏览器无法保存进度，本次勾选只在本页有效。'
  }
}
</script>

<template>
  <section class="course-progress" aria-labelledby="progress-heading">
    <div class="progress-summary">
      <div>
        <div class="section-kicker">本机学习记录</div>
        <h2 id="progress-heading">我的 12 周进度</h2>
        <p>勾选结果仅保存在当前浏览器，不会上传。</p>
        <p v-if="storageWarning" class="progress-storage-warning" role="status">
          {{ storageWarning }}
        </p>
      </div>
      <strong aria-live="polite">{{ isReady ? percentage : 0 }}%</strong>
    </div>
    <div class="progress-bar" aria-hidden="true"><span :style="{ width: percentage + '%' }" /></div>
    <ol>
      <li v-for="(week, index) in weeks" :key="week">
        <button
          type="button"
          :class="{ completed: completed.includes(index) }"
          :aria-pressed="completed.includes(index)"
          @click="toggle(index)"
        >
          <span class="checkmark" aria-hidden="true">{{ completed.includes(index) ? '✓' : index + 1 }}</span>
          <span><small>第 {{ index + 1 }} 周</small>{{ week }}</span>
        </button>
      </li>
    </ol>
  </section>
</template>
