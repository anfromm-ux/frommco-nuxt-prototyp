<script setup lang="ts">
import { REPO } from '~/data/site'
</script>

<template>
  <div class="repo">
    <span class="logo"><svg width="28" height="28" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" /></svg></span>
    <div class="t">
      <h3>{{ REPO.owner }} / <wbr>{{ REPO.name }}</h3>
      <p>{{ REPO.text }}</p>
    </div>
    <a class="btn alt" :href="`https://github.com/${REPO.owner}/${REPO.name}`" aria-label="Stern auf GitHub geben">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="m8 .9 2.2 4.5 4.9.7-3.55 3.45.84 4.9L8 12.14l-4.39 2.31.84-4.9L.9 6.1l4.9-.7z" /></svg>
      Stern
    </a>
  </div>
</template>

<style scoped>
.repo{display:flex;align-items:center;gap:18px;padding:20px;border-radius:18px;background:var(--card);box-shadow:var(--edge)}
.logo{display:grid;place-items:center;flex:none;width:56px;height:56px;border-radius:13px;background:var(--navy);color:var(--on-navy)}
.t{flex:1}h3{font-size:17px;overflow-wrap:anywhere}p{font-size:15px;line-height:1.5;color:var(--mut);text-wrap:pretty}
.btn{flex:none}
@media(max-width:600px){.repo{flex-wrap:wrap;gap:14px}.t{flex-basis:calc(100% - 70px)}.btn{width:100%}}
</style>
