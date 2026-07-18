<script setup lang="ts">
const steps = [
  ['01', '理解', '先画出结构、状态与数据流'],
  ['02', '修改', '从小改动验证自己的理解'],
  ['03', '调试', '用 DevTools 收集可复现证据'],
  ['04', '协作', '让 AI 提假设、做评审、补边界'],
  ['05', '验证', '运行、测试、解释，再提交']
]
</script>

<template>
  <section class="learning-loop" aria-labelledby="loop-heading">
    <div class="loop-copy">
      <div class="section-kicker">每一课都重复</div>
      <h2 id="loop-heading">AI 时代更重要的学习闭环</h2>
      <p>不以“生成了多少代码”为目标，而以“能否解释、修改并对结果负责”为标准。</p>
    </div>
    <ol>
      <li v-for="step in steps" :key="step[0]">
        <span>{{ step[0] }}</span>
        <div><strong>{{ step[1] }}</strong><small>{{ step[2] }}</small></div>
      </li>
    </ol>
  </section>
</template>
