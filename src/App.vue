<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { warning, streak, today, dayKey } from './progress'

import Dashboard from './Dashboard.vue'
import Diagnostic from './Diagnostic.vue'
import Dictation from './Dictation.vue'
import Grammar from './Grammar.vue'
import Listening from './Listening.vue'
import Mistakes from './Mistakes.vue'
import MockExam from './MockExam.vue'
import Quiz from './Quiz.vue'
import Reading from './Reading.vue'
import Speaking from './Speaking.vue'
import StudyPlan from './StudyPlan.vue'
import Vocabulary from './Vocabulary.vue'
import Writing from './Writing.vue'

const clock = setInterval(() => (today.value = dayKey(new Date())), 30000)
onUnmounted(() => clearInterval(clock))

const pages = {
  dashboard: { label: '🏠 仪表盘', component: Dashboard },
  plan: { label: '📅 备考计划', component: StudyPlan },
  vocab: { label: '📖 词汇闪卡', component: Vocabulary },
  quiz: { label: '✏️ 词汇测验', component: Quiz },
  diagnose: { label: '🧭 水平测试', component: Diagnostic },
  grammar: { label: '📐 语法专项', component: Grammar },
  listening: { label: '🎧 听力训练', component: Listening },
  dictation: { label: '✍️ 听写模式', component: Dictation },
  mistakes: { label: '📕 错题本', component: Mistakes },
  reading: { label: '📘 阅读', component: Reading },
  writing: { label: '✍️ 写作', component: Writing },
  speaking: { label: '🎤 口语', component: Speaking },
  mock: { label: '🎯 模考估分', component: MockExam },
} as const
const active = ref<keyof typeof pages>('dashboard')
function navigate(key: keyof typeof pages) {
  active.value = key
  window.scrollTo({ top: 0 })
}
</script>
<template>
  <header>
    <h1 style="display: flex; align-items: center; gap: 12px">
      <img
        src="../assets/logo.svg"
        alt="logo"
        style="
          width: 42px;
          height: 42px;
          border-radius: 10px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        "
      />
      <span
        >雅思冲刺营
        <span style="opacity: 0.8; font-size: 13px; font-weight: normal; display: block"
          >IELTS Coach · 90天通关计划</span
        ></span
      >
    </h1>
    <div class="streak-badge">
      🔥 连续打卡 <b id="streakDays">{{ streak }}</b> 天
    </div>
  </header>

  <nav id="nav">
    <button
      v-for="(item, key) in pages"
      :key="key"
      :data-page="key"
      :class="{ active: key === active }"
      :aria-current="key === active ? 'page' : undefined"
      @click="navigate(key)"
    >
      {{ item.label }}
    </button>
  </nav>
  <div v-if="warning" class="warning" role="alert">{{ warning }}</div>
  <main>
    <KeepAlive><component :is="pages[active].component" :key="active" /></KeepAlive>
  </main>
  <footer>数据仅保存在本浏览器（localStorage）· 祝你早日屠鸭成功 🦆</footer>
</template>
