<script setup lang="ts">
import { computed, ref } from 'vue'
import { known, accent } from './progress'
import { VOCAB } from './questions'
import { useVoice } from './audio'

const { speak, message } = useVoice()
const index = ref(0),
  flipped = ref(false)
const word = computed(() => VOCAB[index.value])
function flip() {
  flipped.value = !flipped.value
  speak(word.value.w)
}
function move(i: number) {
  index.value = (i + VOCAB.length) % VOCAB.length
  flipped.value = false
}
function mark() {
  if (!known.value.includes(word.value.w)) known.value.push(word.value.w)
  flipped.value = false
}
</script>
<template>
  <section class="page active" id="page-vocab">
    <div class="card">
      <h2>
        📖 高频学术词汇闪卡
        <span class="tag" id="vocabProgress"
          >第 {{ index + 1 }} / {{ VOCAB.length }} 张 · 已掌握 {{ known.length }} 词</span
        >
      </h2>
      <div class="tip">
        点击卡片翻面看释义；点击 🔊 听**真人母语者发音**（英/美切换）；认识点「已掌握」。
        <label class="accent-switch"
          >发音： <input type="radio" v-model="accent" name="accent" value="en-GB" /> 英式
          <input type="radio" v-model="accent" name="accent" value="en-US" /> 美式
        </label>
      </div>
      <div
        class="flashcard"
        id="flashcard"
        :class="{ flipped }"
        @click="flip"
        tabindex="0"
        @keydown.enter.self="flip"
      >
        <div class="flashcard-inner">
          <div class="face front">
            <div class="word">
              <span id="fcWord">{{ word.w }}</span
              ><button class="speak-btn" id="fcSpeak" @click.stop="speak(word.w)" title="播放发音">
                🔊
              </button>
            </div>
            <div class="phonetic" id="fcPhonetic">{{ word.p }}</div>
          </div>
          <div class="face back">
            <div class="cn" id="fcCn">{{ word.c }}</div>
            <div class="example" id="fcExample">{{ word.e }}</div>
          </div>
        </div>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap">
        <button class="btn secondary" id="fcPrev" @click="move(index - 1)">← 上一张</button>
        <button class="btn secondary" id="fcNext" @click="move(index + 1)">下一张 →</button>
        <button class="btn" id="fcKnown" @click="mark">✅ 标记已掌握</button>
        <button
          class="btn secondary"
          id="fcShuffle"
          @click="move(Math.floor(Math.random() * VOCAB.length))"
        >
          🔀 随机
        </button>
      </div>
    </div>
    <p role="status">{{ message }}</p>
  </section>
</template>
