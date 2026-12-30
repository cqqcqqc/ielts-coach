<script setup lang="ts">
import { computed, ref, onUnmounted, onDeactivated } from 'vue'
import { CUES } from './questions'
import { useTimer, formatTime } from './timer'

const { start, reset, left } = useTimer(180)
const index = ref(0),
  cue = computed(() => CUES[index.value])
const busy = ref(false),
  recording = ref(false),
  url = ref(''),
  status = ref('')
let recorder: MediaRecorder | undefined,
  stream: MediaStream | undefined,
  requestId = 0,
  disposed = false
function nextCue() {
  index.value = (index.value + 1) % CUES.length
  reset()
}
function release() {
  stream?.getTracks().forEach((t) => t.stop())
  stream = undefined
}
function stop() {
  requestId++
  if (recorder?.state === 'recording') recorder.stop()
  else busy.value = false
  recording.value = false
  release()
}
async function record() {
  if (busy.value) return
  busy.value = true
  const id = ++requestId
  try {
    const input = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (id !== requestId) {
      input.getTracks().forEach((t) => t.stop())
      return
    }
    stream = input
    const rec = new MediaRecorder(input),
      chunks: Blob[] = []
    recorder = rec
    rec.ondataavailable = (e) => chunks.push(e.data)
    rec.onstop = () => {
      release()
      busy.value = recording.value = false
      if (disposed) return
      if (url.value) URL.revokeObjectURL(url.value)
      url.value = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
      status.value = '录音完成，可以回听。'
    }
    rec.start()
    recording.value = true
    status.value = '录音中…'
  } catch {
    if (id === requestId) {
      status.value = '无法录音，请检查麦克风权限和浏览器支持。'
      busy.value = false
      release()
    }
  }
}
onDeactivated(stop)
onUnmounted(() => {
  disposed = true
  stop()
  if (url.value) URL.revokeObjectURL(url.value)
})
</script>
<template>
  <section class="page active" id="page-speaking">
    <div class="grid cols-2">
      <div class="card">
        <h2>🎤 Part 2 Cue Card 练习</h2>
        <p style="font-size: 14px">
          话题：<b id="cueTopic">{{ cue.t }}</b>
        </p>
        <ul style="font-size: 14px; padding-left: 18px" id="cuePoints">
          <li v-for="p in cue.p" :key="p">{{ p }}</li>
        </ul>
        <div style="margin-top: 10px">
          <button class="btn small" id="cueNext" @click="nextCue">换一个话题 🎲</button>
          <span class="timer" id="speakingTimer" style="margin-left: 8px"
            >{{
              left > 120
                ? '准备 ' + formatTime(left - 120)
                : left
                  ? '独白 ' + formatTime(left)
                  : '时间到'
            }}
            <button class="btn small secondary" @click="start">开始计时</button></span
          >
        </div>
        <div style="margin-top: 12px; padding: 12px; background: #f6f8fa; border-radius: 10px">
          <p style="font-size: 13.5px; font-weight: 600; margin-bottom: 8px">
            🎙 口语录音回放（用你的麦克风录下来，回听找卡顿）
          </p>
          <button class="btn small" id="recStart" :disabled="busy" @click="record">
            🔴 开始录音
          </button>
          <button class="btn small secondary" id="recStop" :disabled="!recording" @click="stop">
            ⏹ 停止
          </button>
          <audio
            id="recPlayback"
            v-if="url"
            :src="url"
            controls
            style="width: 100%; margin-top: 8px"
          ></audio>
          <p id="recStatus" style="font-size: 12px; color: var(--muted); margin-top: 6px">
            {{ status }}
          </p>
        </div>
        <div class="tip">
          雅思口语 Part 2 要求：1 分钟准备，2 分钟连续作答，不被打断。建议录音回听，标记卡顿处。
        </div>
      </div>
      <div class="card">
        <h2>🗣 Part 1 高频话题</h2>
        <table>
          <tbody>
            <tr>
              <th>话题</th>
              <th>示例问题</th>
            </tr>
            <tr>
              <td>Hometown</td>
              <td>Where is your hometown? What do you like most about it?</td>
            </tr>
            <tr>
              <td>Hobbies</td>
              <td>What do you usually do in your free time? Why?</td>
            </tr>
            <tr>
              <td>Study/Work</td>
              <td>Why did you choose your major/job?</td>
            </tr>
            <tr>
              <td>Music</td>
              <td>Do you often listen to music? When and where?</td>
            </tr>
          </tbody>
        </table>
        <div class="tip">Part 1 答题公式：直接回答 + 1 句扩展 + 举例，每题答 2–3 句即可。</div>
      </div>
    </div>
  </section>
</template>
