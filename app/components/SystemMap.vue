<script setup lang="ts">
import { EDGES, NODES, href } from '~/data/site'

const sel = ref('KIS')
const info = computed(() => NODES[sel.value]!)
const links = computed(() => EDGES.filter(hot).map(e => `${e.a === sel.value ? e.b : e.a} (${e.via})`).join(', '))
function hot(e: { a: string, b: string }) { return e.a === sel.value || e.b === sel.value }

// Linien wachsen vom gewählten System aus. Bereits aktive Linien behalten ihre Richtung.
const flipped = ref(EDGES.map(() => false))
function select(name: string) {
  EDGES.forEach((e, i) => { if (!hot(e)) flipped.value[i] = e.b === name })
  sel.value = name
}
const views = (['at', 'mob'] as const).map(id => ({
  id,
  lines: EDGES.map((e) => {
    const [a, b] = [NODES[e.a]![id], NODES[e.b]![id]]
    return { x1: a[0] + '%', y1: a[1] + '%', x2: b[0] + '%', y2: b[1] + '%' }
  }),
}))
type Line = (typeof views)[number]['lines'][number]
const flip = (l: Line) => ({ x1: l.x2, y1: l.y2, x2: l.x1, y2: l.y1 })
const pos = (a: number[], m: number[]) => ({ '--x': a[0] + '%', '--y': a[1] + '%', '--mx': m[0] + '%', '--my': m[1] + '%' })
const mid = (a: number[], b: number[]) => [(a[0]! + b[0]!) / 2, (a[1]! + b[1]!) / 2]
</script>

<template>
  <div class="stage map" role="group" aria-label="Systemlandschaft im Spital. Wählen Sie ein System.">
    <div class="net">
      <svg v-for="v in views" :key="v.id" :class="v.id" aria-hidden="true">
        <line v-for="(l, i) in v.lines" :key="'w' + i" v-bind="l" class="wire" />
        <line v-for="(l, i) in v.lines" :key="'h' + i" v-bind="flipped[i] ? flip(l) : l" class="hot" :class="{ on: hot(EDGES[i]!) }" pathLength="1" />
      </svg>
      <span v-for="e in EDGES" :key="e.a + e.b" class="pt via" :class="{ on: hot(e) }" :style="pos(mid(NODES[e.a]!.at, NODES[e.b]!.at), mid(NODES[e.a]!.mob, NODES[e.b]!.mob))" aria-hidden="true">{{ e.via }}</span>
      <span v-for="(n, name) in NODES" :key="name" class="pt" :style="pos(n.at, n.mob)">
        <button class="node" :aria-pressed="sel === name" @click="select(String(name))">{{ name }}</button>
      </span>
    </div>
    <div class="cap">
      <div aria-live="polite">
        <Transition name="swap" mode="out-in">
          <div :key="sel"><p>{{ info.info }}</p><small>Verbunden mit {{ links }}</small></div>
        </Transition>
      </div>
      <NuxtLink v-if="info.path" class="btn alt" :to="href(info.path)">Demo öffnen</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.map{overflow:hidden}
.net{position:relative;height:440px;background:radial-gradient(var(--dots) 1px,transparent 1.2px) center/22px 22px}
svg{position:absolute;inset:0;width:100%;height:100%}
.mob{display:none}
.wire{stroke:var(--wire);stroke-width:1.5}
.hot{stroke:var(--navy);stroke-width:2;stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset 220ms var(--ease-out)}
.hot.on{stroke-dashoffset:0;transition:stroke-dashoffset 480ms var(--ease-out)}
.pt{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%)}
.via{font-size:11.5px;font-weight:600;letter-spacing:.02em;line-height:1;padding:6px 8px;border-radius:7px;background:var(--stage);color:var(--mut);transition:color 200ms ease,background-color 200ms ease;pointer-events:none}
.via.on{background:var(--navy);color:var(--on-navy)}
.node{height:44px;padding:0 16px;border:0;border-radius:12px;background:var(--card);box-shadow:var(--edge);color:var(--ink);font-size:15px;font-weight:550;white-space:nowrap;transition:transform 160ms var(--ease-out),background-color 150ms ease,box-shadow 150ms ease}
.node:active{transform:scale(.97)}
.node[aria-pressed=true]{background:var(--navy);color:var(--on-navy);box-shadow:none}
@media(hover:hover) and (pointer:fine){.node:not([aria-pressed=true]):hover{box-shadow:var(--lift)}}
.cap{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:96px;padding:18px 20px 18px 24px;background:var(--card);border-top:1px solid var(--bd)}
.cap small{display:block;font-size:14px;color:var(--mut)}.cap .btn{flex:none}
.swap-enter-active{transition:opacity 180ms ease,filter 180ms ease}.swap-leave-active{transition:opacity 90ms ease,filter 90ms ease}
.swap-enter-from,.swap-leave-to{opacity:0;filter:blur(2px)}
@media(max-width:600px){
  .net{height:480px}.at{display:none}.mob{display:block}.pt{left:var(--mx);top:var(--my)}.node{padding:0 12px;font-size:14px}
  .cap{flex-direction:column;align-items:flex-start;min-height:196px;padding:20px;gap:14px}
}
@media(prefers-reduced-motion:reduce){.hot,.hot.on{transition:none}.node{transition-property:background-color,box-shadow}.node:active{transform:none}}
</style>
