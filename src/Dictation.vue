<script setup lang="ts">
import { ref, computed } from 'vue'
import { tokens } from './scoring'
import { DICT_SENTENCES } from './questions'
import { useVoice } from './audio'

const { speak, message } = useVoice()
const index = ref(0),
  text = ref(''),
  checked = ref(false)
const sentence = computed(() => DICT_SENTENCES[index.value])
const expected = computed(() => tokens(sentence.value)),
  actual = computed(() => tokens(text.value))
const accuracy = computed(() =>
  Math.round(
    (100 * expected.value.filter((w, i) => w === actual.value[i]).length) /
      Math.max(expected.value.length, actual.value.length),
  ),
)
function next() {
  index.value = (index.value + 1) % DICT_SENTENCES.length
  text.value = ''
  checked.value = false
  speak(sentence.value, 0.85)
}
</script>
<template>
  <section class="page active" id="page-dictation">
    <div class="card">
      <h2>✍️ 听写模式（听一句 → 写一句 → 自动批改）</h2>
      <div class="tip">
        逐句播放，你在输入框里写下听到的句子，系统自动标出你错了哪些词。这是提升听力+拼写最快的方法。
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap; margin: 10px 0">
        <button class="btn" id="dictPlay" @click="speak(sentence, 0.85)">🔊 播放当前句</button>
        <button class="btn secondary" id="dictNext" @click="next">下一句 →</button>
        <span style="font-size: 13px; color: var(--muted); align-self: center"
          >进度：<b id="dictProg">{{ index + 1 }} / {{ DICT_SENTENCES.length }}</b></span
        >
      </div>
      <textarea
        id="dictInput"
        @input="checked = false"
        v-model="text"
        placeholder="在这里写下你听到的句子…"
        style="min-height: 80px"
      ></textarea>
      <button class="btn small" id="dictCheck" @click="checked = true" style="margin-top: 8px">
        ✅ 对答案
      </button>
      <div id="dictResult" style="margin-top: 10px; font-size: 14.5px">
        <p>{{ message }}</p>
        <template v-if="checked"
          ><p>原文 {{ sentence }}</p>
          <span
            v-for="(w, i) in expected"
            :key="i"
            :style="{ color: w === actual[i] ? 'var(--primary)' : 'var(--danger)' }"
            >{{ w }} <small v-if="w !== actual[i]">（{{ actual[i] || '漏词' }}）</small>
          </span>
          <p>准确率 {{ accuracy }}%</p></template
        >
      </div>
    </div>
  </section>
</template>
