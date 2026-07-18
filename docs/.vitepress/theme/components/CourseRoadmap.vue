<script setup lang="ts">
import { withBase } from 'vitepress'

const stages = [
  {
    number: '01',
    eyebrow: '看得见',
    title: 'HTML 与 CSS',
    weeks: '第 1–3 周',
    description: '建立语义结构、布局、响应式与无障碍基础。',
    output: '响应式校园活动页',
    link: '/foundations/html'
  },
  {
    number: '02',
    eyebrow: '动起来',
    title: 'JavaScript',
    weeks: '第 4–6 周',
    description: '掌握数据、函数、DOM、事件、模块与异步错误处理。',
    output: '原生 JS 任务看板',
    link: '/foundations/javascript'
  },
  {
    number: '03',
    eyebrow: '组件化',
    title: 'Vue 3 核心',
    weeks: '第 7–10 周',
    description: '用响应式状态、组件、路由与状态管理构建应用。',
    output: '可导航的 Vue 应用',
    link: '/vue/mental-model'
  },
  {
    number: '04',
    eyebrow: '能交付',
    title: '工程与质量',
    weeks: '第 11–12 周',
    description: '用调试、测试、可访问性、安全与部署证明质量。',
    output: '毕业项目与现场答辩',
    link: '/projects/capstone'
  }
]
</script>

<template>
  <section class="course-roadmap" aria-labelledby="roadmap-heading">
    <div class="section-kicker">12 周主线</div>
    <div class="section-heading-row">
      <h2 id="roadmap-heading">一条从基础到交付的能力链</h2>
      <a :href="withBase('/start/')">查看完整课程地图 <span aria-hidden="true">→</span></a>
    </div>
    <ol class="roadmap-track">
      <li v-for="stage in stages" :key="stage.number" class="roadmap-stage">
        <a :href="withBase(stage.link)" class="stage-link">
          <div class="stage-topline">
            <span class="stage-number">{{ stage.number }}</span>
            <span class="stage-weeks">{{ stage.weeks }}</span>
          </div>
          <p class="stage-eyebrow">{{ stage.eyebrow }}</p>
          <h3>{{ stage.title }}</h3>
          <p>{{ stage.description }}</p>
          <div class="stage-output"><span>阶段产物</span>{{ stage.output }}</div>
        </a>
      </li>
    </ol>
  </section>
</template>
