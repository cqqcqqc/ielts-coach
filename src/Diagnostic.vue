<script setup lang="ts">
import { DIAG_Q } from './questions'

import Practice from './Practice.vue'
</script>
<template>
  <section class="page active" id="page-diagnose">
    <div class="card">
      <h2>🧭 入学水平测试（10题定位当前水平）</h2>
      <div class="tip">做完会估算你当前的雅思水平，并告诉你距离目标该补哪些短板。</div>
      <div id="diagBox">
        <Practice :source="DIAG_Q" diagnostic label="开始测试" start-id="diagStart" />
      </div>
    </div>
  </section>
</template>
