import { accent } from './progress'
import { ref, onDeactivated, onUnmounted } from 'vue'
export function useVoice() {
  let audio: HTMLAudioElement | undefined
  const message = ref('')
  function stop() {
    audio?.pause()
    audio = undefined
    window.speechSynthesis?.cancel()
  }
  function pause() {
    audio?.pause()
    window.speechSynthesis?.pause()
  }
  function speak(text: string, rate = 1) {
    stop()
    message.value = ''
    const player = new Audio(
      'https://dict.youdao.com/dictvoice?audio=' +
        encodeURIComponent(text) +
        '&type=' +
        (accent.value === 'en-US' ? 2 : 1),
    )
    audio = player
    player.playbackRate = rate
    player.play().catch(() => {
      if (player !== audio) return
      if (!window.speechSynthesis) {
        message.value = '发音暂不可用，请检查网络或系统语音。'
        return
      }
      const u = new SpeechSynthesisUtterance(text)
      u.lang = accent.value
      u.rate = rate
      u.onerror = () => {
        if (audio === player) message.value = '无法播放，请检查语音设置。'
      }
      speechSynthesis.resume()
      speechSynthesis.speak(u)
    })
  }
  onDeactivated(stop)
  onUnmounted(stop)
  function play(text: string, rate: number) {
    if (audio?.paused && audio.currentTime > 0 && !audio.ended) {
      audio.playbackRate = rate
      audio.play().catch(() => speak(text, rate))
    } else if (window.speechSynthesis?.paused) {
      speechSynthesis.resume()
    } else speak(text, rate)
  }
  return { speak, play, pause, message }
}
