<script setup lang="ts">
import { href } from '~/data/site'

const at = ref(58)
const move = (d: number) => { at.value = Math.min(Math.max(at.value + d, 0), 100) }
const KEYS: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }
function key(e: KeyboardEvent) {
  const d = KEYS[e.key]
  if (d) { e.preventDefault(); move(d) }
}
// Hauptbau 8 × 3 ohne die zwei Plätze über der Tür, Nebenbau 4 × 2. `lit`: nachts brennt Licht.
const WINDOWS = [
  ...Array.from({ length: 24 }, (_, i) => ({ x: 296 + 27 * (i % 8), y: 62 + 24 * Math.floor(i / 8), lit: i % 5 !== 2 })).filter((_, i) => i !== 19 && i !== 20),
  ...Array.from({ length: 8 }, (_, i) => ({ x: 532 + 27 * (i % 4), y: 88 + 24 * Math.floor(i / 4), lit: i % 3 !== 1 })),
]
</script>

<template>
  <div class="stage day">
    <div class="t">
      <h3>Ein Tag im digitalen Spital</h3>
      <p>Sie haben Frühdienst. Sechs Stationen, jeder Umweg kostet Zeit. Finden Sie das Richtige?</p>
      <NuxtLink class="btn alt" :to="href('/digitales-spital')">Dienst beginnen</NuxtLink>
    </div>
    <div class="scene">
      <svg v-for="s in ['sun', 'moon']" :key="s" :class="s" :style="s === 'moon' ? { clipPath: `inset(0 0 0 ${at}%)` } : undefined" viewBox="100 -60 600 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill="var(--sky)" d="M-400-400h1600v560H-400z" /><circle fill="var(--orb)" cx="588" cy="-14" r="17" />
        <g fill="var(--cloud)"><ellipse cx="226" cy="4" rx="38" ry="9" /><ellipse cx="250" cy="-3" rx="24" ry="9" /><ellipse cx="536" cy="24" rx="26" ry="8" /></g>
        <path fill="var(--hill)" d="M-400 118H0q120-46 250-14t290-8 260 12h400v52H-400z" />
        <path fill="var(--w1)" d="M278 48h240v102H278z" /><path fill="var(--w2)" d="M518 74h136v76H518z" /><path fill="#1a2b6d" d="M278 44h240v6H278zM386 126h26v24h-26z" />
        <path fill="#d41317" d="M391 12h14v10h10v14h-10v8h-14v-8h-10V22h10z" />
        <rect v-for="(w, i) in WINDOWS" :key="i" :x="w.x" :y="w.y" width="13" height="13" :fill="w.lit ? 'var(--lit)' : 'var(--win)'" />
        <path fill="var(--road)" d="M-400 146h1600v20H-400z" />
        <g transform="translate(180 118)"><rect width="62" height="26" rx="4" fill="#fff" /><rect x="62" y="8" width="18" height="18" rx="3" fill="#fff" /><path fill="#d41317" d="M0 13h80v5H0z" /><circle cx="16" cy="27" r="6" fill="#222" /><circle cx="62" cy="27" r="6" fill="#222" /><rect x="26" y="-4" width="8" height="4" fill="#3f73ea" /></g>
      </svg>
      <input v-model.number="at" type="range" min="0" max="100" step="any" aria-label="Spital bei Tag und bei Nacht vergleichen" :aria-valuetext="`${Math.round(at)} Prozent Tag`" @keydown="key">
      <div class="grip" :style="{ left: at + '%' }"><span><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 5 2.5 9l4 4M11.5 5l4 4-4 4" /></svg></span></div>
    </div>
  </div>
</template>

<style scoped>
.day{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);overflow:hidden}
.t{padding:32px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
h3{font-size:22px;letter-spacing:-.02em}.t p{color:var(--mut);margin:8px 0 20px}
.scene{position:relative;height:300px;overflow:hidden}
.sun,.moon{position:absolute;inset:0;width:100%;height:100%}
.sun{--sky:#cfe3f7;--orb:#fff6d6;--cloud:#fff;--hill:#a9c6a4;--w1:#fff;--w2:#e9eef6;--win:#b4cbe2;--lit:#b4cbe2;--road:#7c879d}
.moon{--sky:#17204a;--orb:#e8ebfb;--cloud:#26316a;--hill:#1f2b57;--w1:#3a4679;--w2:#313c6c;--win:#28335f;--lit:#ffdb85;--road:#0f1633}
.grip{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff;pointer-events:none}
.grip span{position:absolute;top:50%;left:50%;width:40px;height:40px;margin:-20px;border-radius:50%;background:#fff;color:#1a2b6d;box-shadow:0 0 0 1px rgb(20 26 51/.08),0 4px 14px rgb(10 14 40/.3);display:grid;place-items:center;transition:transform 160ms var(--ease-out)}
input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
input:active~.grip span{transform:scale(.93)}
input:focus-visible~.grip span{outline:3px solid #4f7df0;outline-offset:2px}
@media(max-width:900px){.day{grid-template-columns:1fr}.scene{order:-1;height:220px}.t{padding:24px}}
@media(prefers-reduced-motion:reduce){.grip span{transition:none}}
</style>
