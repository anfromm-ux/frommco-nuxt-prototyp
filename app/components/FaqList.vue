<script setup lang="ts">
import { FAQ } from '~/data/site'
</script>

<template>
  <div class="faq">
    <details v-for="(f, i) in FAQ" :key="f.q" name="faq" :open="i === 0">
      <summary>{{ f.q }}</summary>
      <p>{{ f.a }}</p>
      <p><NuxtLink :to="f.to">{{ f.link }} →</NuxtLink></p>
    </details>
  </div>
</template>

<style scoped>
.faq{display:grid;gap:10px;margin-top:18px;max-width:860px}
details{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:0 18px}details[open]{padding-bottom:16px}
summary{cursor:pointer;padding:14px 0;font-weight:600;color:var(--navy)}p{color:var(--mut)}p+p{margin-top:8px;font-weight:600}
</style>
