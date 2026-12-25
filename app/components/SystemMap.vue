<script setup lang="ts">
import { EDGES, NODES, href } from '~/data/site'

const sel = ref<string>()
// Auf dem Handy rücken die Systeme waagrecht zusammen, damit die Schrift lesbar bleibt
const layout = (k: number) => {
  const at = (n: string) => [450 + (NODES[n]!.at[0] - 450) * k, NODES[n]!.at[1]] as const
  return {
    nodes: Object.keys(NODES).map(name => ({ name, x: at(name)[0], y: at(name)[1], w: name.length * 11.5 + (k < 1 ? 26 : 44) })),
    edges: EDGES.map((e) => {
      const [x1, y1] = at(e.a)
      const [x2, y2] = at(e.b)
      const f = e.f ?? 0.5
      return { ...e, x1, y1, x2, y2, x: x1 + (x2 - x1) * f, y: y1 + (y2 - y1) * f, w: e.via.length * 11 + 20 }
    }),
  }
}
const maps = [{ id: 'wide', box: '60 15 790 350', ...layout(1) }, { id: 'narrow', box: '205 15 490 350', ...layout(0.57) }]
const info = computed(() => (sel.value ? NODES[sel.value] : undefined))
const links = computed(() => EDGES.filter(e => e.a === sel.value || e.b === sel.value).map(e => `${e.a === sel.value ? e.b : e.a} (${e.via})`).join(', '))
const hot = (e: { a: string, b: string }) => e.a === sel.value || e.b === sel.value
</script>

<template>
  <section class="map" aria-label="Systemlandschaft im Spital">
    <svg v-for="m in maps" :key="m.id" :class="m.id" :viewBox="m.box" role="group" aria-label="Vernetzte Systeme eines Spitals">
      <line v-for="e in m.edges" :key="e.a + e.b" :x1="e.x1" :y1="e.y1" :x2="e.x2" :y2="e.y2" class="edge" :class="{ on: hot(e) }" />
      <g v-for="e in m.edges" :key="'l' + e.a + e.b" class="via" :class="{ on: hot(e) }" aria-hidden="true">
        <rect :x="e.x - e.w / 2" :y="e.y - 13" :width="e.w" height="26" rx="13" /><text :x="e.x" :y="e.y + 1">{{ e.via }}</text>
      </g>
      <g
        v-for="n in m.nodes" :key="n.name" class="node" :class="{ on: sel === n.name || (!sel && n.name === 'KIS') }" tabindex="0" role="button" :aria-pressed="sel === n.name"
        @click="sel = n.name" @mouseenter="sel = n.name" @focus="sel = n.name" @keydown.enter="sel = n.name" @keydown.space.prevent="sel = n.name"
      >
        <rect :x="n.x - n.w / 2" :y="n.y - 25" :width="n.w" height="50" rx="10" /><text :x="n.x" :y="n.y + 1">{{ n.name }}</text>
      </g>
    </svg>
    <div class="cap" aria-live="polite">
      <template v-if="info">
        <p><b>{{ sel }}.</b> {{ info.info }}<br><small>Schnittstellen: {{ links }}</small></p>
        <NuxtLink v-if="info.path" class="btn" :to="href(info.path)">Demo öffnen</NuxtLink>
      </template>
      <p v-else><b>Wählen Sie ein System</b> und öffnen Sie die passende Demo.</p>
    </div>
  </section>
</template>

<style scoped>
.map{padding-top:18px}svg{display:block;width:100%;max-height:400px}
text{font:600 18px var(--f);text-anchor:middle;dominant-baseline:central;pointer-events:none;fill:var(--ink)}
.edge{stroke:#a9b6c4;stroke-width:1.5}.edge.on{stroke:var(--accent);stroke-width:2.5}
.via rect{fill:var(--bg);stroke:var(--bd)}.via text{font-size:14px;fill:var(--mut)}
.via.on rect{fill:var(--tint);stroke:var(--accent)}.via.on text{fill:var(--accent)}
.node{cursor:pointer;outline:0}.node rect{fill:var(--card);stroke:#c9d1d9;stroke-width:1.5}
.node:hover rect,.node.on rect{fill:var(--blue);stroke:var(--blue)}.node:hover text,.node.on text{fill:#fff}
.node:focus-visible rect{stroke:#6ea8ff;stroke-width:4}
.cap{display:flex;align-items:center;justify-content:center;gap:24px;min-height:92px;text-align:left}.cap b{color:var(--navy)}.cap small{color:var(--mut)}.cap .btn{flex:none}
.narrow{display:none}
@media(max-width:600px){.wide{display:none}.narrow{display:block}.via text{font-size:15px}.cap{flex-direction:column;align-items:flex-start;gap:10px;min-height:165px;justify-content:flex-start;padding-top:12px}}
</style>
