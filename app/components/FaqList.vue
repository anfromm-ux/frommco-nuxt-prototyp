<script setup lang="ts">
import { FAQ } from '~/data/site'
</script>

<template>
  <div>
    <details v-for="(f, i) in FAQ" :key="f.q" name="faq" :open="i === 0">
      <summary>{{ f.q }}<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg></summary>
      <div class="a"><p>{{ f.a }}</p><p><NuxtLink class="tl" :to="f.to">{{ f.link }}</NuxtLink></p></div>
    </details>
  </div>
</template>

<style scoped>
details{interpolate-size:allow-keywords;border-bottom:1px solid var(--bd)}details:first-child{border-top:1px solid var(--bd)}
summary{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:58px;font-weight:550;letter-spacing:-.008em;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary svg{flex:none;color:var(--mut);transition:transform 220ms var(--ease-out)}[open]>summary svg{transform:rotate(45deg)}
details::details-content{height:0;overflow:clip;opacity:0;transition:height 220ms var(--ease-out),opacity 180ms ease,content-visibility 220ms allow-discrete}
details[open]::details-content{height:auto;opacity:1}
.a{padding:0 36px 22px 0;color:var(--mut)}.a p+p{margin-top:10px;font-size:15px}
@media(prefers-reduced-motion:reduce){summary svg{transition:none}details::details-content{transition:opacity 180ms ease}}
</style>
