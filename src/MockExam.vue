<script setup lang="ts">
import { computed, ref } from 'vue'
import { mocks, today } from './progress'
import { overall, correctToBand } from './scoring'

const columns = ['l', 'r', 'w', 's', 'total'] as const
const listening = ref<number>(),
  reading = ref<number>(),
  s = ref(6.5),
  w = ref(7)
const valid = computed(() =>
  [listening.value, reading.value].every(
    (n) => n !== undefined && Number.isInteger(n) && n >= 0 && n <= 40,
  ),
)
const l = computed(() => correctToBand(listening.value ?? 0)),
  r = computed(() => correctToBand(reading.value ?? 0))
const total = computed(() => overall(l.value, r.value, w.value, s.value))
function save() {
  if (valid.value)
    mocks.value.push({
      date: today.value,
      l: l.value,
      r: r.value,
      w: w.value,
      s: s.value,
      total: total.value,
    })
}
</script>
<template>
  <section class="page active" id="page-mock">
    <div class="card">
      <h2>🎯 模考成绩记录</h2>
      <p style="font-size: 14px; color: var(--muted)">
        每次全真模考后，按听力/阅读正确题数估算分数，写作口语对照官方 Band Descriptor 自评。
      </p>
      <table style="margin-top: 8px">
        <tbody>
          <tr>
            <th>听力 (40题)</th>
            <th>阅读 (40题)</th>
            <th>写作</th>
            <th>口语</th>
            <th>总分</th>
          </tr>
          <tr>
            <td>
              <input
                id="mListening"
                v-model.number="listening"
                type="number"
                min="0"
                max="40"
                style="width: 70px; padding: 6px"
              />
            </td>
            <td>
              <input
                id="mReading"
                v-model.number="reading"
                type="number"
                min="0"
                max="40"
                style="width: 70px; padding: 6px"
              />
            </td>
            <td>
              <select id="mWriting" v-model.number="w" style="padding: 6px">
                <option value="6">6.0</option>
                <option value="6.5">6.5</option>
                <option value="7">7.0</option>
                <option value="7.5">7.5</option>
                <option value="8">8.0</option>
              </select>
            </td>
            <td>
              <select id="mSpeaking" v-model.number="s" style="padding: 6px">
                <option value="6">6.0</option>
                <option value="6.5">6.5</option>
                <option value="7">7.0</option>
                <option value="7.5">7.5</option>
                <option value="8">8.0</option>
              </select>
            </td>
            <td>
              <b id="mTotal">{{ valid ? total.toFixed(1) : '--' }}</b>
            </td>
          </tr>
        </tbody>
      </table>
      <button class="btn" id="mSave" @click="save" :disabled="!valid" style="margin-top: 12px">
        💾 保存本次模考
      </button>
    </div>
    <div class="card">
      <h2>📊 历史模考趋势</h2>
      <table>
        <thead>
          <tr>
            <th>日期</th>
            <th>听力</th>
            <th>阅读</th>
            <th>写作</th>
            <th>口语</th>
            <th>总分</th>
          </tr>
        </thead>
        <tbody id="mockHistory">
          <tr v-for="(row, i) in mocks.slice().reverse()" :key="i">
            <td>{{ row.date }}</td>
            <td v-for="key in columns" :key="key">{{ row[key].toFixed(1) }}</td>
          </tr>
        </tbody>
      </table>
      <p id="mockEmpty" v-if="!mocks.length" class="empty">暂无记录，保存第一次模考吧！</p>
    </div>
    <div class="card">
      <h2>📐 正确题数 → 分数对照表（学术类阅读）</h2>
      <table>
        <tbody>
          <tr>
            <th>答对题数</th>
            <th>39–40</th>
            <th>37–38</th>
            <th>35–36</th>
            <th>33–34</th>
            <th>30–32</th>
            <th>27–29</th>
            <th>23–26</th>
            <th>20–22</th>
          </tr>
          <tr>
            <td>分数</td>
            <td>9.0</td>
            <td>8.5</td>
            <td>8.0</td>
            <td>7.5</td>
            <td>7.0</td>
            <td>6.5</td>
            <td>6.0</td>
            <td>5.5</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size: 13px; color: var(--muted); margin-top: 8px">
        听力换算表与上表基本一致（略有浮动）。
      </p>
    </div>
  </section>
</template>
