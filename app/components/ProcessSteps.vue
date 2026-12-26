<script setup lang="ts">
import { STEPS } from '~/data/site'

const cur = ref(0)
const ready = ref(false)
const list = ref<HTMLElement>()
const pill = ref<HTMLElement>()
const tabs = ref<HTMLButtonElement[]>([])

// Eine zweite, eingefärbte Reihe liegt über den Reitern und wird auf den aktiven zugeschnitten.
// So wechselt die Schriftfarbe genau an der Kante der Markierung.
function clip() {
  const b = tabs.value[cur.value]
  if (!b || !list.value || !pill.value) return
  pill.value.style.clipPath = `inset(0 ${list.value.clientWidth - b.offsetLeft - b.offsetWidth}px 0 ${b.offsetLeft}px round 13px)`
}
function go(i: number, focus = false) {
  cur.value = (i + STEPS.length) % STEPS.length
  clip()
  if (focus) tabs.value[cur.value]?.focus()
}
let watcher: ResizeObserver | undefined
onMounted(() => {
  // Neue Breite oder nachgeladene Schrift: Markierung ohne Bewegung nachführen
  watcher = new ResizeObserver(() => {
    if (!pill.value) return
    pill.value.style.transition = 'none'
    clip()
    pill.value.getBoundingClientRect()
    pill.value.style.transition = ''
  })
  for (const b of tabs.value) watcher.observe(b)
  clip()
  ready.value = true
})
onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <div class="stage steps">
    <div class="view">
      <div ref="list" class="tabs" :class="{ ready }" role="tablist" aria-label="Vier Schritte">
        <button
          v-for="(s, i) in STEPS" :id="'t' + i" :key="s.tab" ref="tabs" class="tab" role="tab" :aria-selected="i === cur" :aria-controls="'p' + i" :tabindex="i === cur ? 0 : -1"
          @click="go(i)" @keydown.right.prevent="go(i + 1, true)" @keydown.left.prevent="go(i - 1, true)" @keydown.home.prevent="go(0, true)" @keydown.end.prevent="go(STEPS.length - 1, true)"
        >{{ s.tab }}</button>
        <div ref="pill" class="pill" aria-hidden="true"><span v-for="s in STEPS" :key="s.tab" class="tab">{{ s.tab }}</span></div>
      </div>
    </div>
    <div class="panel">
      <div v-for="(s, i) in STEPS" :id="'p' + i" :key="s.tab" :class="{ on: i === cur }" role="tabpanel" :aria-labelledby="'t' + i">
        <h3>{{ s.name }}</h3><p>{{ s.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.steps{padding:6px}
.view{overflow-x:auto;scrollbar-width:none}
.tabs{position:relative;display:inline-flex;min-width:100%}
.tab{flex:1 0 auto;height:44px;padding:0 18px;border:0;border-radius:12px;background:none;font-size:15px;font-weight:550;display:grid;place-items:center;color:var(--mut);white-space:nowrap}
.pill{position:absolute;inset:0;display:flex;visibility:hidden;background:var(--navy);pointer-events:none;transition:clip-path 260ms var(--ease-in-out)}
.pill .tab{color:var(--on-navy)}
.ready .pill{visibility:visible}
.tabs:not(.ready) [aria-selected=true]{background:var(--navy);color:var(--on-navy)}
.tab:focus-visible{outline-offset:-4px}
.panel{display:grid;background:var(--card);border-radius:14px;box-shadow:var(--edge);margin-top:6px}
.panel>div{grid-area:1/1;padding:30px 32px;opacity:0;visibility:hidden;filter:blur(2px);transition:opacity 120ms ease,filter 120ms ease,visibility 0s 120ms}
.panel>.on{opacity:1;visibility:visible;filter:none;transition:opacity 220ms ease,filter 220ms ease,visibility 0s}
h3{font-size:20px;letter-spacing:-.018em}p{color:var(--mut);max-width:68ch;margin-top:8px;text-wrap:pretty}
@media(max-width:600px){.tab{padding:0 5px;font-size:13px}.panel>div{padding:22px 20px}}
@media(prefers-reduced-motion:reduce){.pill{transition:none}}
</style>
