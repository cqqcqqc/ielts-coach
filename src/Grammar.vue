<script setup lang="ts">
import { GRAMMAR_Q } from './questions'

import Practice from './Practice.vue'
</script>
<template>
  <section class="page active" id="page-grammar">
    <div class="card">
      <h2>📐 高频语法专项（雅思写作口语最常丢分点）</h2>
      <div id="grammarBox">
        <Practice :source="GRAMMAR_Q" label="开始语法练习" start-id="grammarStart" />
      </div>
    </div>
  </section>
</template>
