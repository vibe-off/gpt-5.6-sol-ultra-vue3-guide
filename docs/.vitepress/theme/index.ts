import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import CourseRoadmap from './components/CourseRoadmap.vue'
import LearningLoop from './components/LearningLoop.vue'
import CourseProgress from './components/CourseProgress.vue'
import AiCoach from './components/AiCoach.vue'
import PracticeLab from './components/PracticeLab.vue'
import KnowledgeCheck from './components/KnowledgeCheck.vue'
import VersionBadge from './components/VersionBadge.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('CourseRoadmap', CourseRoadmap)
    app.component('LearningLoop', LearningLoop)
    app.component('CourseProgress', CourseProgress)
    app.component('AiCoach', AiCoach)
    app.component('PracticeLab', PracticeLab)
    app.component('KnowledgeCheck', KnowledgeCheck)
    app.component('VersionBadge', VersionBadge)
  }
} satisfies Theme
