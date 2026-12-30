<script setup lang="ts">
import { mistakes } from './progress'

import Practice from './Practice.vue'
function clear() {
  if (confirm('清空所有错题？')) mistakes.value = []
}
</script>
<template>
  <section class="page active" id="page-mistakes">
    <div class="card">
      <h2>📕 错题本（自动收集你答错的词汇题）</h2>
      <div class="tip">
        错题是最值得反复练的。这里会自动记录你在词汇测验中答错的单词，支持"只练错题"专项突破。
      </div>
      <div id="mistakeList">
        <p v-if="!mistakes.length" class="empty">测验答错的词会自动收录到这里。</p>
        <p v-for="m in mistakes" :key="m.w">
          <b>{{ m.w }}</b> {{ m.p }} — {{ m.c }}<br />{{ m.e }}
        </p>
      </div>
      <Practice
        v-if="mistakes.length"
        :source="mistakes"
        vocabulary
        review
        label="只练错题"
        start-id="practiceMistakes"
      />
      <button
        class="btn secondary"
        id="clearMistakes"
        @click="clear"
        :disabled="!mistakes.length"
        style="margin-top: 10px"
      >
        清空错题本
      </button>
    </div>
  </section>
</template>
