<script setup lang="ts">
import { computed, ref } from 'vue'
import { known, checkins, quizzes, mocks, exam, today, dayKey } from './progress'

const tasks = [
  '📖 浏览 10 张词汇闪卡',
  '✏️ 完成一轮词汇测验',
  '📘 精读 1 篇阅读文章',
  '✍️ 写 1 段 Task 2 主体段落',
  '🎤 口语 cue card 录音练习',
]

const done = computed(() => checkins.value.includes(today.value))
function checkin() {
  today.value = dayKey(new Date())
  if (!done.value) checkins.value.push(today.value)
}
const inputDate = ref(exam.value)
const days = computed(() =>
  exam.value ? Math.round((Date.parse(exam.value) - Date.parse(today.value)) / 86400000) : null,
)
const reminder = computed(() => {
  const n = days.value
  return n === null || n < 0
    ? ''
    : n > 60
      ? '按计划打基础'
      : n > 30
        ? '进入强化期，开始限时训练'
        : n > 7
          ? '冲刺期，每周两次模考'
          : '最后一周，调整作息，回顾错题'
})
const accuracy = computed(() =>
  Math.round(quizzes.value.reduce((s, q) => s + q.acc, 0) / (quizzes.value.length || 1)),
)
</script>
<template>
  <section class="page active" id="page-dashboard">
    <div
      class="card"
      style="
        background: linear-gradient(135deg, #fff5e6, #ffe8cc);
        border-left: 5px solid var(--accent);
      "
    >
      <h2 style="color: #b35900">⏳ 考试倒计时</h2>
      <p style="font-size: 14px">
        距雅思考试还有
        <b id="countdownDays" style="font-size: 24px; color: #b35900">{{
          days === null ? '--' : days < 0 ? '已到期' : days
        }}</b>
        天
        <input
          type="date"
          id="examDate"
          v-model="inputDate"
          style="margin-left: 10px; padding: 6px; border-radius: 8px; border: 1px solid #ddd"
        />
        <button
          class="btn small secondary"
          id="saveExamDate"
          @click="exam = inputDate"
          style="margin-left: 6px"
        >
          设置
        </button>
      </p>
      <p id="dailyReminder" style="font-size: 13px; color: #8a5a00; margin-top: 6px">
        {{ reminder }}
      </p>
    </div>

    <div class="card">
      <h2>💪 今日学习任务</h2>
      <div class="tip">
        建议每天投入 2–3 小时：词汇 30 分钟 + 阅读/写作 60 分钟 + 口语自测 20 分钟。完成后记得打卡！
      </div>
      <ul class="checklist" id="todayTasks">
        <li v-for="item in tasks" :key="item">{{ item }}</li>
      </ul>
      <button class="btn" id="checkinBtn" :disabled="done" @click="checkin">✅ 完成今日打卡</button>
      <span id="checkinStatus" style="margin-left: 10px; font-size: 13px; color: var(--muted)">{{
        done ? '今天已打卡' : ''
      }}</span>
    </div>

    <div class="grid cols-4">
      <div class="card stat">
        <div class="num" id="stVocab">{{ known.length }}</div>
        <div class="label">已掌握词汇</div>
      </div>
      <div class="card stat">
        <div class="num" id="stQuiz">{{ accuracy }}%</div>
        <div class="label">测验平均正确率</div>
      </div>
      <div class="card stat">
        <div class="num" id="stMock">{{ mocks.at(-1)?.total.toFixed(1) ?? '--' }}</div>
        <div class="label">最近模考总分</div>
      </div>
      <div class="card stat">
        <div class="num" id="stDays">{{ checkins.length }}</div>
        <div class="label">累计学习天数</div>
      </div>
    </div>

    <div class="card">
      <h2>🎯 目标拆解（以总分 7.0 为例）</h2>
      <p style="font-size: 14px; color: var(--muted)">
        雅思总分 = 听说读写四项平均分（0.25 进位规则：小数部分 ≥0.25 进 0.5，≥0.75
        进整数）。常见目标组合：
      </p>
      <table style="margin-top: 10px">
        <tbody>
          <tr>
            <th>总分目标</th>
            <th>常见单项组合</th>
            <th>关键瓶颈</th>
          </tr>
          <tr>
            <td>6.5</td>
            <td>L6.5 R6.5 W6.0 S6.5</td>
            <td>写作Task 2 论证深度</td>
          </tr>
          <tr>
            <td>7.0</td>
            <td>L7.0 R7.0 W6.5 S7.0</td>
            <td>写作词汇多样性 + 口语流利度</td>
          </tr>
          <tr>
            <td>7.5</td>
            <td>L8.0 R7.5 W6.5 S7.5</td>
            <td>阅读速度 + 长难句定位</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
