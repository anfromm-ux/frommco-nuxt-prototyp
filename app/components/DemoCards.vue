<script setup lang="ts">
import { CARDS, href } from '~/data/site'

const cur = ref(0)
let x0 = 0
const go = (i: number) => { cur.value = (i + CARDS.length) % CARDS.length }
function swipe(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - x0
  if (Math.abs(dx) > 40) go(cur.value + (dx < 0 ? 1 : -1))
}
</script>

<template>
  <div>
    <ul class="list" @touchstart.passive="x0 = $event.touches[0]!.clientX" @touchend.passive="swipe">
      <li v-for="(c, i) in CARDS" :key="c.path" :class="{ on: i === cur }">
        <button v-if="i !== cur" class="lab" @click="go(i)">{{ c.name }}</button>
        <div v-else class="txt">
          <small>{{ c.kind }}</small><h3>{{ c.name }}</h3><p>{{ c.text }}</p>
          <NuxtLink class="btn" :to="href(c.path)">Demo öffnen</NuxtLink>
        </div>
      </li>
    </ul>
    <div class="nav">
      <button aria-label="Vorherige Demo" @click="go(cur - 1)">←</button>
      <span>{{ cur + 1 }} von {{ CARDS.length }}</span>
      <button aria-label="Nächste Demo" @click="go(cur + 1)">→</button>
    </div>
  </div>
</template>

<style scoped>
.list{display:flex;gap:10px;height:320px;list-style:none;margin-top:18px}
li{flex:1 1 0;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#1a2b6d,#0a2a47 70%);color:#fff;transition:flex-grow .5s cubic-bezier(.55,.24,.18,1)}
li.on{flex-grow:6}li:not(.on):hover{flex-grow:1.4}
.lab{width:100%;height:100%;border:0;background:none;color:#fff;font-weight:700;writing-mode:vertical-rl;transform:rotate(180deg);text-align:left;padding:18px 0;display:flex;align-items:center}
.txt{height:100%;min-width:250px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:24px}
.txt small{color:#ffb3b6;font-weight:600}.txt h3{color:#fff;font-size:28px}.txt p{color:#dbe4f3;margin:6px 0 16px}
.nav{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:12px;color:var(--mut)}
.nav button{width:44px;height:44px;border-radius:50%;border:1px solid var(--bd);background:var(--card);color:var(--navy);font-size:20px}
@media(max-width:700px){.list{flex-direction:column;height:auto;gap:6px}li,li.on{flex:none}.lab{writing-mode:initial;transform:none;height:48px;padding:0 18px}.txt{min-width:0;padding:22px 18px}}
</style>
