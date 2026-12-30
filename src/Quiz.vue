<script setup lang="ts">
import { VOCAB } from './questions'

import Practice from './Practice.vue'
</script>
<template>
  <section class="page active" id="page-quiz">
    <div class="card">
      <h2>✏️ 词汇四选一测验</h2>
      <div id="quizBox">
        <Practice :source="VOCAB" vocabulary label="开始测验" start-id="quizStart" />
      </div>
    </div>
  </section>
</template>
