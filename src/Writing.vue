<script setup lang="ts">
import { computed, ref } from 'vue'
import { draft } from './progress'
import { evaluate } from './scoring'

const show = ref(false)
const count = computed(() => draft.value.trim().split(/\s+/).filter(Boolean).length)
const result = computed(() =>
  show.value && count.value >= 50 ? evaluate(draft.value.trim()) : null,
)
</script>
<template>
  <section class="page active" id="page-writing">
    <div class="grid cols-2">
      <div class="card">
        <h2>✍️ Task 2 大作文 · 模板</h2>
        <ul class="checklist">
          <li>开头段：改写题目 + 表明立场（2句）</li>
          <li>主体段1：论点1 + 解释 + 举例</li>
          <li>主体段2：论点2 + 解释 + 举例</li>
          <li>结尾段：重申立场 + 升华（2句）</li>
        </ul>
        <div class="tip">
          7 分作文关键：连贯衔接（however/furthermore/as a result）、词汇多样性（避免重复
          good/bad）、至少 250 词。
        </div>
        <textarea
          id="writingArea"
          v-model="draft"
          placeholder="在这里练习你的作文，自动统计字数…"
        ></textarea>
        <p style="margin-top: 6px; font-size: 13px; color: var(--muted)">
          字数：<b id="wordCount">{{ count }}</b> / 250
        </p>
        <button class="btn" id="autoEval" @click="show = true" style="margin-top: 8px">
          写作自评
        </button>
        <div id="evalResult" style="margin-top: 10px">
          <p v-if="show && count < 50" class="tip">请先写够 50 词。</p>
          <div v-else-if="result">
            <table>
              <tbody>
                <tr>
                  <th>维度</th>
                  <th>练习估分</th>
                  <th>依据</th>
                </tr>
                <tr>
                  <td>任务完成度</td>
                  <td>{{ result.task }}</td>
                  <td>{{ count }} 词</td>
                </tr>
                <tr>
                  <td>连贯衔接</td>
                  <td>{{ result.coherence }}</td>
                  <td>{{ result.linkCount }} 个连接词</td>
                </tr>
                <tr>
                  <td>词汇多样性</td>
                  <td>{{ result.lex }}</td>
                  <td>不同词占比 {{ Math.round(result.ratio * 100) }}%</td>
                </tr>
                <tr>
                  <td>句子长度</td>
                  <td>{{ result.grammar }}</td>
                  <td>{{ result.count }} 句中有 {{ result.longCount }} 个长句</td>
                </tr>
              </tbody>
            </table>
            <p class="tip">
              参考分 {{ result.total }}。仅按字数与句式粗略估算，无法判断内容和语法是否正确。
            </p>
            <p>
              {{ count < 250 ? '建议写到 250 词。' : ''
              }}{{ result.lex < 7 ? '尝试减少用词重复。' : ''
              }}{{ result.coherence < 7 ? '检查段落之间的衔接。' : '' }}
            </p>
          </div>
        </div>
      </div>
      <div class="card">
        <h2>🧠 高分句型库</h2>
        <ul style="font-size: 14px; padding-left: 18px">
          <li><i>It is often argued that...</i> （人们常争论…）</li>
          <li><i>While some claim..., others contend that...</i>（对比双方观点）</li>
          <li><i>This is largely attributable to...</i>（归因）</li>
          <li><i>Take..., for example, where...</i>（举例扩展）</li>
          <li><i>Had governments intervened earlier,...</i>（虚拟语气加分）</li>
          <li><i>Only by doing so can...</i>（倒装结尾）</li>
        </ul>
        <div class="tip" style="margin-top: 12px">
          Task 1 小作文（图表题）：关注趋势词（rise/plummet/oscillate）、对比词（whereas/while/in
          contrast），不少于 150 词。
        </div>
      </div>
    </div>
  </section>
</template>
