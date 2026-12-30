<script setup lang="ts">
import { ref } from 'vue'
import { LISTEN_SCRIPT, LISTEN_Q } from './questions'
import { useVoice } from './audio'

import QuestionSet from './QuestionSet.vue'
const { speak, play, pause, message } = useVoice()
const show = ref(false),
  rate = ref(0.8)
</script>
<template>
  <section class="page active" id="page-listening">
    <div class="card">
      <h2>🎧 听力训练（Section 1 模拟）</h2>
      <div class="tip">
        听下面这段 1 分半的录音（由 TTS 朗读），听两遍后回答问题。可以调整语速、暂停、重听。
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin: 10px 0">
        <button class="btn" id="listenPlay" @click="play(LISTEN_SCRIPT, rate)">▶️ 播放录音</button>
        <button class="btn secondary" id="listenPause" @click="pause">⏸ 暂停</button>
        <button class="btn secondary" id="listenReplay" @click="speak(LISTEN_SCRIPT, rate)">
          🔁 重听
        </button>
        <label style="font-size: 13px"
          >语速：
          <select id="listenRate" v-model.number="rate">
            <option value="1">正常</option>
            <option value="0.8">慢速（适合精听）</option>
            <option value="0.6">极慢</option>
          </select>
        </label>
      </div>
      <div
        id="listenScript"
        v-show="show"
        style="
          background: var(--primary-light);
          padding: 14px;
          border-radius: 10px;
          font-size: 14.5px;
        "
      >
        {{ LISTEN_SCRIPT }}
      </div>
      <button
        class="btn small secondary"
        id="toggleScript"
        @click="show = !show"
        style="margin: 8px 0"
      >
        📄 显示/隐藏原文
      </button>
      <div id="listenQs">
        <p>{{ message }}</p>
        <QuestionSet id="listenCheck" :questions="LISTEN_Q" />
      </div>
    </div>
  </section>
</template>
