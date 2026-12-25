<script setup lang="ts">
import { STEPS, href } from '~/data/site'

const cur = ref(0)
const tabs = ref<HTMLButtonElement[]>([])
function key(d: number) {
  cur.value = Math.min(Math.max(cur.value + d, 0), STEPS.length - 1)
  tabs.value[cur.value]?.focus()
}
</script>

<template>
  <div>
    <div class="steps" role="tablist" aria-label="Vier Schritte">
      <button
        v-for="(s, i) in STEPS" :id="'t' + i" :key="s.name" ref="tabs" role="tab" :aria-selected="i === cur" :aria-controls="'p' + i" :tabindex="i === cur ? 0 : -1"
        @click="cur = i" @keydown.right.prevent="key(1)" @keydown.left.prevent="key(-1)"
      ><b>{{ i + 1 }}</b>{{ s.name }}</button>
    </div>
    <div class="box">
      <div v-for="(s, i) in STEPS" :id="'p' + i" :key="s.name" class="pn" :class="{ on: i === cur }" role="tabpanel" :aria-labelledby="'t' + i">
        <h3>{{ s.name }}</h3><p>{{ s.text }}</p>
      </div>
    </div>
    <p class="more"><a :href="href('/warum-wir')">Alle 29 Schritte in 5 Phasen ansehen →</a></p>
  </div>
</template>

<style scoped>
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:18px 0 10px}
button{display:flex;align-items:center;gap:10px;text-align:left;min-height:56px;padding:8px 12px;border:1px solid var(--bd);border-radius:12px;background:var(--card);color:var(--navy);font-weight:600;font-size:15px;line-height:1.3;hyphens:auto}
button b{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--bg)}
button[aria-selected=true]{background:#1a2b6d;color:#fff;border-color:#1a2b6d}button[aria-selected=true] b{background:var(--red)}
.box{display:grid;background:var(--card);border:1px solid var(--bd);border-radius:12px}
.pn{grid-area:1/1;padding:22px 24px;visibility:hidden}.pn.on{visibility:visible}
h3{font-size:20px;margin-bottom:8px}.pn p{color:var(--mut);max-width:80ch}.more{margin-top:12px;font-weight:600}
@media(max-width:800px){.steps{grid-template-columns:1fr 1fr}}
</style>
