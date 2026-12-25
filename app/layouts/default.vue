<script setup lang="ts">
import { DEMOS, LIVE, href } from '~/data/site'

const route = useRoute()
const base = useRuntimeConfig().app.baseURL
const open = ref(false)
const demos = ref<HTMLDetailsElement>()
const dark = ref(false)

// Gespeicherte Wahl vor dem ersten Zeichnen anwenden, damit nichts aufblitzt
useHead({ script: [{ innerHTML: 'try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}', tagPosition: 'head' }] })
onMounted(() => { dark.value = document.documentElement.classList.contains('dark') })
function toggle() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  try { localStorage.setItem('theme', dark.value ? 'dark' : 'light') } catch { /* Speicher gesperrt: Wahl gilt nur für diese Seite */ }
}
function close() {
  open.value = false
  if (demos.value) demos.value.open = false
}
watch(() => route.path, close)
function outside(e: Event) {
  if (demos.value && !demos.value.contains(e.target as Node)) demos.value.open = false
}
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => document.removeEventListener('click', outside))
</script>

<template>
  <div @keydown.esc="close">
    <a class="skip" href="#inhalt">Zum Inhalt</a>
    <header>
      <div class="wrap bar">
        <NuxtLink to="/" class="logo"><img :src="base + 'logo.png'" alt="FrommCo, zur Startseite" width="460" height="126"></NuxtLink>
        <button class="nb theme" :aria-pressed="dark" aria-label="Dunkle Darstellung" @click="toggle">{{ dark ? '☀' : '☾' }}</button>
        <button class="nb burger" :aria-expanded="open" aria-controls="nav" @click="open = !open">Menü</button>
        <nav id="nav" :class="{ open }" aria-label="Hauptmenü">
          <NuxtLink to="/" class="nb" :class="{ on: route.path === '/' }">Start</NuxtLink>
          <a class="nb" :href="href('/verwaltungen')">Verwaltungen</a>
          <details ref="demos">
            <summary class="nb" :class="{ on: route.path === '/patientenboard' }">Demos</summary>
            <ul>
              <li v-for="d in DEMOS" :key="d.path"><NuxtLink :to="href(d.path)">{{ d.name }}</NuxtLink></li>
            </ul>
          </details>
          <a class="nb" :href="href('/warum-wir')">Warum wir</a>
          <a class="nb" :href="href('/ki-check')">KI-Check</a>
          <NuxtLink to="/post/kis-ris-pacs-lis-spital" class="nb" :class="{ on: route.path.startsWith('/post') }">Blog</NuxtLink>
          <a class="nb" :href="href('/anfrage')">Anfrage</a>
        </nav>
      </div>
    </header>
    <main id="inhalt"><slot /></main>
    <footer>
      <div class="wrap foot">
        <p>© 2026 FrommCo</p>
        <p><a href="mailto:andre@frommco.com">andre@frommco.com</a></p>
        <p><a :href="LIVE + '/impressum'">Impressum</a> · <a :href="LIVE + '/agb'">AGB</a> · <a :href="LIVE + '/datenschutzerkl%C3%A4rung'">Datenschutz</a></p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
header{background:var(--card);box-shadow:0 2px 6px #1a2b6d59;position:sticky;top:0;z-index:10}
.bar{display:flex;align-items:center;gap:8px;min-height:84px}
.logo{margin-right:auto;border-radius:6px;line-height:0}.logo img{height:auto;width:clamp(170px,20vw,230px)}
:root.dark .logo{background:#fff;padding:4px 8px}
nav{display:flex;gap:8px}
.nb{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border:1px solid var(--bd);border-radius:6px;background:var(--card);color:var(--navy);font-size:16px;font-weight:500;text-decoration:none;cursor:pointer;white-space:nowrap}
.nb:hover{border-color:var(--blue)}.nb.on{background:var(--red);border-color:var(--red);color:#fff}
summary{list-style:none}summary::-webkit-details-marker{display:none}
details{position:relative}
details ul{position:absolute;right:0;top:46px;list-style:none;background:var(--card);border:1px solid var(--bd);border-radius:8px;padding:6px;width:270px;box-shadow:0 10px 28px #0a2a4733}
details li a{display:block;padding:9px 12px;border-radius:6px;color:var(--navy);text-decoration:none}details li a:hover{background:var(--bg)}
.burger{display:none}
@media(max-width:1000px){.burger{display:inline-flex}.bar{flex-wrap:wrap;padding-block:10px;min-height:0}nav{display:none;width:100%;flex-direction:column}nav.open{display:flex}.nb{min-height:44px}nav .nb{width:100%}details ul{position:static;width:100%;box-shadow:none;margin-top:6px}}
footer{background:#1a2b6d;color:#fff;font-size:15px}footer a{color:#fff}
.foot{display:flex;flex-wrap:wrap;gap:8px 32px;justify-content:space-between;padding-block:26px}
</style>
