<script setup lang="ts">
import { FAQ, href } from '~/data/site'

usePageSeo('/', 'ICT-Strategie und Digitalisierung für Spitäler | FrommCo', 'Herstellerunabhängige ICT-Strategie, KIS/ERP-Analyse, Telemedizin, EPD und Datenanalyse mit KI für Schweizer Spitäler. Demos live testen.')
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': FAQ.map(f => ({ '@type': 'Question', 'name': f.q, 'acceptedAnswer': { '@type': 'Answer', 'text': f.a } })) }) }] })
</script>

<template>
  <div class="wrap">
    <div class="hero">
      <h1 class="in">Digitalisierung im Gesundheitswesen, die im Arbeitsalltag funktioniert</h1>
      <p class="sub in">Sichere, skalierbare, regulierte IT&#8209;Lösungen für Kliniken und öffentliche Verwaltungen.</p>
      <div class="cta in"><a class="btn" href="mailto:andre@frommco.com?subject=Kostenlose%20Analyse">Kostenlose Analyse anfragen</a><NuxtLink class="btn alt" :to="{ hash: '#demos' }">Demos ausprobieren</NuxtLink></div>
      <p class="side in">Gemeinde, Stadt oder Kanton? <a class="tl" :href="href('/verwaltungen')">Digitalisierung für Verwaltungen ansehen</a></p>
      <SystemMap class="in map" />
    </div>
    <section id="demos">
      <h2>Sechs Demos zum Ausprobieren</h2>
      <p class="lead">Und ein ganzer Arbeitstag dazu. Alles läuft direkt im Browser.</p>
      <DayNight class="gap" /><DemoCards class="cards" /><RepoCard class="cards" />
    </section>
    <section>
      <h2>In vier Schritten zur nachhaltigen Prozessoptimierung</h2>
      <ProcessSteps class="gap" />
      <p class="more"><a class="tl" :href="href('/warum-wir')">Alle 29 Schritte in 5 Phasen ansehen</a></p>
    </section>
    <section class="faq">
      <div><h2>Häufige Fragen zur Digitalisierung im Spital</h2><p class="lead">Kurze Antworten für Spitalleitungen, IT-Verantwortliche und Praxen.</p></div>
      <FaqList />
    </section>
    <ContactBox class="contact" />
  </div>
</template>

<style scoped>
.hero{padding-top:clamp(56px,8vw,104px)}
h1{font-size:clamp(34px,5.2vw,56px);line-height:1.06;letter-spacing:-.035em;max-width:21ch}
.sub{font-size:clamp(17px,1.7vw,20px);line-height:1.5;letter-spacing:-.01em;color:var(--mut);max-width:46ch;margin-top:20px;text-wrap:pretty}
.cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.side{margin-top:22px;font-size:15px;color:var(--mut)}
.map{margin-top:clamp(44px,6vw,68px)}
.wrap>section:not(.contact){padding-top:var(--gap)}
.lead{margin-top:10px}.gap{margin-top:28px}.cards{margin-top:16px}.more{margin-top:18px;font-size:15px}
.faq{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:32px 56px}
.contact{margin-top:var(--gap)}
/* Eine Welle beim ersten Laden: der Titel führt, der Rest folgt kürzer, die Karte blendet nur ein */
@keyframes rise{from{opacity:0;transform:translateY(var(--y,6px))}}
.in{animation:rise 500ms var(--ease-out) var(--d,140ms) backwards}
h1.in{--y:12px;--d:0ms;animation-duration:600ms}.sub.in{--y:8px;--d:80ms}.map.in{--y:0px;--d:180ms}
@media(max-width:900px){.faq{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.in,h1.in{--y:0px;animation-delay:0ms;animation-duration:200ms}}
</style>
