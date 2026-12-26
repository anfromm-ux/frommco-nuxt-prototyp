<script setup lang="ts">
import { href } from '~/data/site'

const MAIL = 'andre@frommco.com'
const done = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  try { await navigator.clipboard.writeText(MAIL) }
  catch { location.href = 'mailto:' + MAIL; return } // Zwischenablage gesperrt: Mailprogramm öffnen
  done.value = true
  clearTimeout(timer)
  timer = setTimeout(() => { done.value = false }, 1600)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="stage contact">
    <div><h2>Kontaktanfrage</h2><p class="lead">Die erste Analyse Ihrer digitalen Infrastruktur und Potenziale ist kostenlos.</p></div>
    <div class="reach">
      <a class="btn" :href="href('/anfrage')">Nachricht schreiben</a>
      <button class="btn alt" :class="{ done }" :aria-label="`E-Mail-Adresse ${MAIL} kopieren`" @click="copy">
        {{ MAIL }}
        <span class="ic" aria-hidden="true">
          <svg class="cp" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="2" /><path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" /></svg>
          <svg class="ok" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.5 3.2 3.2L13 5" /></svg>
        </span>
      </button>
      <a class="btn alt" href="tel:+41767831357">076 783 13 57</a>
      <span class="sr" role="status">{{ done ? 'E-Mail-Adresse kopiert' : '' }}</span>
    </div>
  </section>
</template>

<style scoped>
.contact{position:relative;padding:clamp(32px,5vw,56px);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:28px}
.lead{max-width:44ch;margin-top:10px}.reach{display:flex;flex-wrap:wrap;gap:10px}
.ic{position:relative;width:16px;height:16px}.ic svg{position:absolute;inset:0;transition:opacity 160ms ease,transform 160ms var(--ease-out),filter 160ms ease}
.ok,.done .cp{opacity:0;transform:scale(.8);filter:blur(2px)}.done .ok{opacity:1;transform:none;filter:none}
@media(prefers-reduced-motion:reduce){.ic svg{transform:none;transition-property:opacity}}
</style>
