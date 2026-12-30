<script setup lang="ts">
import { useTimer, formatTime } from './timer'
import { READING_Q } from './questions'

import QuestionSet from './QuestionSet.vue'
const { left, start } = useTimer(3600)
</script>
<template>
  <section class="page active" id="page-reading">
    <div class="card">
      <h2>📘 阅读真题模拟（学术类）</h2>
      <div class="timer" id="readingTimer">{{ left ? formatTime(left) : '时间到' }}</div>
      <button class="btn small" id="readingStart" @click="start" style="margin-left: 8px">
        开始计时
      </button>
      <div class="tip">
        雅思阅读 3 篇文章共 40 题，60 分钟。建议每篇 20
        分钟，先题后文、关键词定位。下面是一套节选模拟：
      </div>

      <h3 style="margin: 16px 0 8px; font-size: 15px">Passage: The Power of Bias</h3>
      <p
        style="
          font-size: 14.5px;
          background: var(--primary-light);
          padding: 14px;
          border-radius: 10px;
        "
        id="readingPassage"
      >
        For decades, psychologists believed that humans made rational decisions by weighing costs
        and benefits. This view was challenged in the 1970s by Daniel Kahneman and Amos Tversky,
        whose "prospect theory" demonstrated that people systematically deviate from logic when
        facing uncertainty. Their experiments showed that losses loom larger than equivalent gains:
        losing $100 hurts more than finding $100 pleases. This asymmetry, now called loss aversion,
        affects everything from financial investment to healthcare choices. Researchers have also
        discovered confirmation bias — the tendency to seek information that supports existing
        beliefs while ignoring contradictory evidence. In one famous study, participants watched
        identical footage of a football match but opposing fans each believed the referee favoured
        the other team.
      </p>

      <div id="readingQs"><QuestionSet :questions="READING_Q" id="readingCheck" /></div>
    </div>
  </section>
</template>
