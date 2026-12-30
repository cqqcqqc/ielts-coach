import { ref, onUnmounted } from 'vue'
export function useTimer(duration: number) {
  const left = ref(duration)
  let handle: number | undefined
  function reset() {
    clearInterval(handle)
    handle = undefined
    left.value = duration
  }
  function start() {
    if (handle !== undefined) return
    const end = Date.now() + duration * 1000
    left.value = duration
    handle = window.setInterval(() => {
      left.value = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      if (!left.value) {
        clearInterval(handle)
        handle = undefined
      }
    }, 250)
  }
  onUnmounted(reset)
  return { left, start, reset }
}
export const formatTime = (n: number) =>
  [Math.floor(n / 60), n % 60].map((x) => String(x).padStart(2, '0')).join(':')
