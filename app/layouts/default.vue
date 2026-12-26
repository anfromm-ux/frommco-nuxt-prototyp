<script setup lang="ts">
import { DEMOS, LIVE, href } from '~/data/site'

const route = useRoute()
const base = useRuntimeConfig().app.baseURL
const open = ref(false)
const demos = ref(false)
const menu = ref<HTMLElement>()
const menuButton = ref<HTMLButtonElement>()
const burger = ref<HTMLButtonElement>()
const dark = ref(false)

// Gespeicherte Wahl vor dem ersten Zeichnen anwenden, damit nichts aufblitzt
useHead({ script: [{ innerHTML: 'try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}', tagPosition: 'head' }] })
onMounted(() => { dark.value = document.documentElement.classList.contains('dark') })
const root = () => document.documentElement
const still = () => root().classList.add('still')
const moving = () => root().classList.remove('still')
function toggle() {
  still()
  requestAnimationFrame(() => requestAnimationFrame(moving))
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  try { localStorage.setItem('theme', dark.value ? 'dark' : 'light') } catch { /* Speicher gesperrt: Wahl gilt nur für diese Seite */ }
}
function close() {
  open.value = false
  demos.value = false
}
function esc() {
  if (demos.value) { demos.value = false; menuButton.value?.focus() }
  else if (open.value) { open.value = false; burger.value?.focus() }
}
watch(() => route.path, close)
function outside(e: PointerEvent) {
  moving()
  const t = e.target as Element
  if (!menu.value?.contains(t)) demos.value = false
  if (!t.closest('header')) open.value = false
}
function leave(e: FocusEvent) {
  if (e.relatedTarget && !menu.value?.contains(e.relatedTarget as Node)) demos.value = false
}
onMounted(() => {
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('keydown', still, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside, true)
  document.removeEventListener('keydown', still, true)
})
</script>

<template>
  <div @keydown.esc="esc">
    <a class="skip" href="#inhalt">Zum Inhalt</a>
    <header>
      <div class="wrap bar">
        <NuxtLink to="/" class="logo"><img :src="base + 'logo.png'" alt="FrommCo, zur Startseite" width="460" height="126"></NuxtLink>
        <nav id="nav" :class="{ open }" aria-label="Hauptmenü">
          <a class="nl" :href="href('/verwaltungen')">Verwaltungen</a>
          <div ref="menu" class="dd" :class="{ open: demos }" @focusout="leave">
            <button ref="menuButton" class="nl" :class="{ on: route.path === '/patientenboard' }" :aria-expanded="demos" aria-controls="demo-menu" @click="demos = !demos">
              Demos <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
            </button>
            <ul id="demo-menu" @click="close">
              <li v-for="d in DEMOS" :key="d.path"><NuxtLink :to="href(d.path)">{{ d.name }}</NuxtLink></li>
            </ul>
          </div>
          <a class="nl" :href="href('/warum-wir')">Warum wir</a>
          <a class="nl" :href="href('/ki-check')">KI-Check</a>
          <NuxtLink to="/post/kis-ris-pacs-lis-spital" class="nl" :class="{ on: route.path.startsWith('/post') }">Blog</NuxtLink>
          <a class="nl mob" :href="href('/anfrage')">Anfrage</a>
        </nav>
        <button class="round" :aria-pressed="dark" aria-label="Dunkle Darstellung" @click="toggle">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M9 2.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" /></svg>
        </button>
        <a class="btn alt" :href="href('/anfrage')">Anfrage</a>
        <button ref="burger" class="round burger" aria-label="Menü" :aria-expanded="open" aria-controls="nav" @click="open = !open; demos = false">
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 7h14M3 13h14" /></svg>
        </button>
      </div>
    </header>
    <main id="inhalt"><slot /></main>
    <footer>
      <div class="wrap foot">
        <p>© 2026 FrommCo</p>
        <a href="mailto:andre@frommco.com">andre@frommco.com</a>
        <a href="https://www.linkedin.com/company/frommco/">LinkedIn</a>
        <a href="https://www.facebook.com/frommco">Facebook</a>
        <a :href="LIVE + '/impressum'">Impressum</a>
        <a :href="LIVE + '/agb'">AGB</a>
        <a :href="LIVE + '/datenschutzerkl%C3%A4rung'">Datenschutz</a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
header{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 86%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-bottom:1px solid var(--bd)}
.bar{display:flex;align-items:center;gap:4px;height:68px}
.logo{margin-right:auto;border-radius:8px;line-height:0}.logo img{height:auto;width:158px}
:root.dark .logo{background:#fff;padding:5px 9px}:root.dark .logo img{width:140px}
nav{display:flex;align-items:center;gap:2px}
.nl{display:inline-flex;align-items:center;gap:5px;height:38px;padding:0 11px;border:0;border-radius:8px;background:none;color:var(--mut);font-size:14.5px;font-weight:500;text-decoration:none;white-space:nowrap}
.nl.on{color:var(--ink)}
.nl svg{transition:transform 180ms var(--ease-out)}[aria-expanded=true] svg{transform:rotate(180deg)}
.round{display:grid;place-items:center;flex:none;width:38px;height:38px;padding:0;border:0;border-radius:9px;background:none;color:var(--mut);transition:transform 160ms var(--ease-out)}.round:active{transform:scale(.94)}
.bar .btn{min-height:38px;font-size:14.5px;padding:0 14px;margin-left:8px}
.dd{position:relative}
.dd ul{position:absolute;top:46px;left:-8px;width:264px;padding:6px;list-style:none;background:var(--card);border-radius:14px;box-shadow:var(--lift);transform-origin:44px 0;opacity:0;transform:scale(.96);visibility:hidden;transition:opacity 130ms var(--ease-out),transform 130ms var(--ease-out),visibility 0s 130ms}
.dd.open ul{opacity:1;transform:none;visibility:visible;transition:opacity 180ms var(--ease-out),transform 180ms var(--ease-out),visibility 0s}
.dd li a{display:block;padding:8px 10px;border-radius:8px;color:var(--ink);font-size:14.5px;text-decoration:none}
.burger,.mob{display:none}.burger[aria-expanded=true] svg{transform:none}
@media(hover:hover) and (pointer:fine){.nl:hover{color:var(--ink);background:var(--soft)}.dd li a:hover,.round:hover{background:var(--soft)}}
footer{margin-top:56px;border-top:1px solid var(--bd);font-size:14px;color:var(--mut)}
.foot{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding-block:26px calc(26px + env(safe-area-inset-bottom))}
.foot p{margin-right:auto}.foot a{color:inherit;text-decoration:none;padding-block:4px}
@media(hover:hover) and (pointer:fine){.foot a:hover{color:var(--ink)}}
@media(max-width:900px){
  .round{width:44px;height:44px}.burger{display:grid;margin-right:-12px}
  nav{position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:0;padding:8px 12px 18px;background:var(--bg);border-bottom:1px solid var(--bd);max-height:calc(100dvh - 68px);overflow:auto;opacity:0;transform:translateY(-8px);visibility:hidden;transition:opacity 150ms var(--ease-out),transform 150ms var(--ease-out),visibility 0s 150ms}
  nav.open{opacity:1;transform:none;visibility:visible;transition:opacity 220ms var(--ease-out),transform 220ms var(--ease-out),visibility 0s}
  .nl,.mob{display:flex;height:46px;width:100%;font-size:16px;justify-content:space-between;color:var(--ink)}
  .dd ul{display:none;position:static;width:auto;box-shadow:none;background:none;padding:0 0 6px 8px}.dd.open ul{display:block}
  .dd li a{padding:10px}
}
@media(max-width:600px){.bar .btn{display:none}}
@media(prefers-reduced-motion:reduce){.nl svg,.round{transition:none}.dd ul,nav,.dd.open ul,nav.open{transform:none;transition-property:opacity,visibility}}
</style>
