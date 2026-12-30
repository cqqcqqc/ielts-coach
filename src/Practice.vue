<script setup lang="ts">
import { ref, computed } from 'vue'
import { useVoice } from './audio'
import { VOCAB } from './questions'
import { mistakes, quizzes } from './progress'

const { speak, message } = useVoice()
type Word = (typeof VOCAB)[number]
type Question = { q: string; opts: string[]; a: number; tip?: string; word?: Word }
const props = defineProps<{
  source: Question[] | Word[]
  vocabulary?: boolean
  diagnostic?: boolean
  review?: boolean
  label: string
  startId: string
}>()
const started = ref(false),
  pos = ref(0),
  choice = ref<number | null>(null),
  score = ref(0),
  queue = ref<Question[]>([])
const current = computed(() => queue.value[pos.value])
function shuffle<T>(input: T[]) {
  const copy = input.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
function start() {
  if (!props.source.length) {
    started.value = false
    return
  }
  const source = props.source
  queue.value = props.vocabulary
    ? shuffle(source as Word[])
        .slice(0, props.review ? source.length : 10)
        .map((word) => {
          const alternatives = shuffle([
            ...new Set(VOCAB.map((v) => v.c).filter((c) => c !== word.c)),
          ]).slice(0, 3)
          const opts = shuffle([...alternatives, word.c])
          return { q: word.w + ' ' + word.p, opts, a: opts.indexOf(word.c), word }
        })
    : (source as Question[]).slice()
  started.value = true
  pos.value = score.value = 0
  choice.value = null
}
function answer(i: number) {
  if (choice.value !== null) return
  choice.value = i
  const { word, a } = current.value
  if (i === a) score.value++
  else if (word && !mistakes.value.some((m) => m.w === word.w)) mistakes.value.push(word)
  if (props.vocabulary && pos.value === queue.value.length - 1)
    quizzes.value.push({ acc: Math.round((score.value / queue.value.length) * 100) })
}
function next() {
  pos.value++
  choice.value = null
}
</script>
<template>
  <button v-if="!started" :id="startId" class="btn" :disabled="!source.length" @click="start">
    {{ label }}
  </button>
  <div v-else-if="current">
    <p>
      第 {{ pos + 1 }} / {{ queue.length }} 题　<b>{{ current.q }}</b>
      <button
        v-if="current.word"
        class="btn small secondary"
        id="quizSpeak"
        @click="speak(current.word.w)"
      >
        发音
      </button>
      {{ message }}
    </p>
    <button
      v-for="(o, i) in current.opts"
      :key="i"
      class="quiz-opt"
      :disabled="choice !== null"
      :class="{
        correct: choice !== null && i === current.a,
        wrong: choice === i && i !== current.a,
      }"
      @click="answer(i)"
    >
      {{ String.fromCharCode(65 + i) }}. {{ o }}
    </button>
    <p v-if="choice !== null" role="status">
      {{ choice === current.a ? '回答正确' : '正确答案为 ' + current.opts[current.a] }}
      {{ current.tip }}
    </p>
    <button v-if="choice !== null" class="btn small" @click="next">
      {{ pos === queue.length - 1 ? '查看成绩' : '下一题' }}
    </button>
  </div>
  <div v-else>
    <h3>
      本轮得分 {{ score }} / {{ queue.length }} · {{ Math.round((score / queue.length) * 100) }}%
    </h3>
    <p v-if="diagnostic" class="tip">
      练习参考区间
      {{ score >= 9 ? '7.0+' : score >= 7 ? '6.0–6.5' : score >= 5 ? '5.0–5.5' : '4.0–4.5' }}。{{
        score < 5
          ? '优先巩固语法和词汇。'
          : score < 8
            ? '加入限时阅读与写作。'
            : '进入冲刺阶段，定期模考。'
      }}仅供练习参考。
    </p>
    <button class="btn" @click="start">再练一轮</button>
  </div>
</template>
