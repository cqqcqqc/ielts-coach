<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  questions: Array<{ q: string; opts: string[]; a: number; exp?: string }>
  id: string
}>()
const picks = ref<number[]>([]),
  graded = ref(false)
const score = computed(() => props.questions.filter((q, i) => picks.value[i] === q.a).length)
function submit() {
  if (graded.value) picks.value = []
  graded.value = !graded.value
}
</script>
<template>
  <div v-for="(q, i) in questions" :key="q.q" style="margin-top: 14px">
    <b>{{ q.q }}</b><button
      v-for="(option, j) in q.opts"
      :key="j"
      class="quiz-opt"
      :disabled="graded"
      :class="{
        userpick: picks[i] === j,
        correct: graded && j === q.a,
        wrong: graded && picks[i] === j && j !== q.a,
      }"
      @click="picks[i] = j"
    >
      {{ String.fromCharCode(65 + j) }}. {{ option }}
    </button>
    <p v-if="graded && q.exp">{{ q.exp }}</p>
  </div>
  <button class="btn small" :id="id" @click="submit">
    {{ graded ? '重新练习' : '提交并查看得分' }}
  </button>
  <p v-if="graded" role="status">得分 {{ score }} / {{ questions.length }}</p>
</template>
