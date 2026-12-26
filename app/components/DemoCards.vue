<script setup lang="ts">
import { CARDS, href } from '~/data/site'
</script>

<template>
  <ul>
    <li v-for="c in CARDS" :key="c.path">
      <NuxtLink class="card" :to="href(c.path)">
        <div class="pic"><DemoSketch :name="c.sketch" /></div>
        <h3>{{ c.name }}<svg class="arr" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></h3>
        <p>{{ c.text }}</p>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
ul{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;list-style:none}
.card{display:block;height:100%;padding:6px 6px 20px;border-radius:18px;background:var(--card);box-shadow:var(--edge);color:var(--ink);text-decoration:none;transition:box-shadow 200ms ease,transform 160ms var(--ease-out)}
.card:active{transform:scale(.985)}
.pic{height:168px;border-radius:13px;background:var(--stage);display:grid;place-items:center;overflow:hidden}.pic svg{width:200px;height:120px}
h3{display:flex;align-items:center;justify-content:space-between;margin:18px 16px 4px;font-size:17px}
p{margin:0 16px;font-size:15px;line-height:1.5;color:var(--mut);text-wrap:pretty}
.arr{color:var(--mut);transition:transform 200ms var(--ease-out)}
@media(hover:hover) and (pointer:fine){.card:hover{box-shadow:var(--lift)}.card:hover .arr{transform:translateX(3px)}}
@media(max-width:900px){ul{grid-template-columns:1fr 1fr}}
@media(max-width:600px){ul{grid-template-columns:1fr}.pic{height:150px}}
@media(prefers-reduced-motion:reduce){.card,.arr{transition-property:box-shadow}.card:active,.card:hover .arr{transform:none}}
</style>
