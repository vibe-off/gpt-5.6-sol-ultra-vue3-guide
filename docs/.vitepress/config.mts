import { defineConfig } from 'vitepress'

const repositoryName = 'gpt-5.6-sol-ultra-vue3-guide'
const repositoryUrl = `https://github.com/vibe-off/${repositoryName}`
const siteUrl = `https://vibe-off.github.io/${repositoryName}/`
const requestedBase = process.env.VITEPRESS_BASE || '/'
const base = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'Vue 3 × AI 学习指南',
  titleTemplate: ':title · Vue 3 × AI 学习指南',
  description: '面向大学生的 Vue 3、Web 基础、调试与 AI 协作课程',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: siteUrl },
  head: [
    ['meta', { name: 'theme-color', content: '#087a55' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: 'Vue 3 × AI 学习指南' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }]
  ],
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' }
  },
  themeConfig: {
    logo: { src: '/logo.svg', alt: 'Vue 3 × AI 学习指南' },
    siteTitle: 'Vue 3 × AI',
    nav: [
      { text: '学习路线', link: '/start/' },
      { text: 'Web 基础', link: '/foundations/html' },
      { text: 'Vue 3', link: '/vue/mental-model' },
      { text: '项目实战', link: '/projects/' },
      { text: '教学资源', items: [
        { text: '12 周教学计划', link: '/teaching/12-week-plan' },
        { text: '考核与评分', link: '/teaching/assessment' },
        { text: '调试手册', link: '/reference/debug-playbook' },
        { text: '知识速查', link: '/reference/cheatsheet' }
      ] }
    ],
    sidebar: [
      {
        text: '开始学习',
        collapsed: false,
        items: [
          { text: '课程导览', link: '/start/' },
          { text: '环境与第一步', link: '/start/environment' },
          { text: '与 AI 一起学，而非代学', link: '/start/learning-with-ai' }
        ]
      },
      {
        text: '第一阶段 · Web 基础',
        collapsed: false,
        items: [
          { text: 'HTML：给内容正确的结构', link: '/foundations/html' },
          { text: 'CSS：从盒模型到响应式', link: '/foundations/css' },
          { text: 'JavaScript：让页面响应用户', link: '/foundations/javascript' },
          { text: '浏览器与 DevTools', link: '/foundations/browser-devtools' }
        ]
      },
      {
        text: '第二阶段 · Vue 3 核心',
        collapsed: false,
        items: [
          { text: 'Vue 的心智模型', link: '/vue/mental-model' },
          { text: 'SFC 与模板语法', link: '/vue/sfc-template' },
          { text: '响应式与派生状态', link: '/vue/reactivity' },
          { text: '组件设计与通信', link: '/vue/components' },
          { text: '表单、生命周期与副作用', link: '/vue/forms-lifecycle' },
          { text: '组合式函数', link: '/vue/composables' },
          { text: 'Router 与 Pinia', link: '/vue/router-pinia' }
        ]
      },
      {
        text: '第三阶段 · 工程与质量',
        collapsed: true,
        items: [
          { text: '测试、TypeScript 与代码质量', link: '/engineering/testing-typescript' },
          { text: '性能、无障碍与安全', link: '/engineering/performance-a11y-security' },
          { text: '工程化与部署', link: '/engineering/tooling-deployment' },
          { text: '拓展主题地图', link: '/engineering/advanced-map' }
        ]
      },
      {
        text: '第四阶段 · 项目实战',
        collapsed: false,
        items: [
          { text: '项目阶梯', link: '/projects/' },
          { text: 'Vue 迁移挑战', link: '/projects/vue-migration' },
          { text: '毕业项目：校园生活服务台', link: '/projects/capstone' }
        ]
      },
      {
        text: '教师专区',
        collapsed: true,
        items: [
          { text: '12 周教学计划', link: '/teaching/12-week-plan' },
          { text: '考核与评分量规', link: '/teaching/assessment' }
        ]
      },
      {
        text: '随身参考',
        collapsed: true,
        items: [
          { text: '调试作战手册', link: '/reference/debug-playbook' },
          { text: '核心知识速查', link: '/reference/cheatsheet' },
          { text: '官方资源与版本说明', link: '/reference/resources' }
        ]
      }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索课程', buttonAriaLabel: '搜索课程' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    outline: { level: [2, 3], label: '本页内容' },
    lastUpdated: { text: '最后更新' },
    editLink: {
      pattern: `${repositoryUrl}/edit/main/docs/:path`,
      text: '在 GitHub 上编辑此页'
    },
    docFooter: { prev: '上一课', next: '下一课' },
    returnToTopLabel: '返回顶部',
    skipToContentLabel: '跳到正文',
    sidebarMenuLabel: '课程目录',
    darkModeSwitchLabel: '切换主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    footer: {
      message: '内容采用“基础能力 + AI 协作 + 调试验证”的教学原则。',
      copyright: 'Built for learners who want to understand, debug, and deliver.'
    },
    socialLinks: [
      { icon: 'github', link: repositoryUrl }
    ]
  }
})
