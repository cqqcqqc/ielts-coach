import { computed, ref, watch } from 'vue'
import type { VOCAB } from './questions'
type Word = (typeof VOCAB)[number]
interface Mock {
  date: string
  l: number
  r: number
  w: number
  s: number
  total: number
}
export const warning = ref('')
function persisted<T>(key: string, initial: T) {
  const slot = 'ielts_' + key
  let data = initial
  try {
    const saved = JSON.parse(localStorage.getItem(slot) ?? 'null')
    if (Array.isArray(initial) ? Array.isArray(saved) : typeof saved === 'string') data = saved
  } catch {
    warning.value = '无法读取学习记录，请检查浏览器存储。'
  }
  const value = ref(data)
  watch(
    value,
    (v) => {
      try {
        localStorage.setItem(slot, JSON.stringify(v))
      } catch {
        warning.value = '本次更改未保存，请检查浏览器存储权限和容量。'
      }
    },
    { deep: true, flush: 'sync' },
  )
  return value
}
export const known = persisted<string[]>('known', [])
export const checkins = persisted<string[]>('checkins', [])
export const quizzes = persisted<{ acc: number }[]>('quiz', [])
export const mocks = persisted<Mock[]>('mocks', [])
export const mistakes = persisted<Word[]>('mistakes', [])
export const exam = persisted('examDate', '')
export const draft = persisted('writing', '')
export const accent = persisted('accent', 'en-GB')
export const dayKey = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
export const today = ref(dayKey(new Date()))
export const streak = computed(() => {
  const d = new Date(today.value + 'T12:00:00')
  const days = new Set(checkins.value)
  let count = 0
  while (days.has(dayKey(d))) {
    count++
    d.setDate(d.getDate() - 1)
  }
  return count
})
