<script setup lang="ts">
import { FAQ, href } from '~/data/site'

usePageSeo('/', 'ICT-Strategie und Digitalisierung für Spitäler | FrommCo', 'Herstellerunabhängige ICT-Strategie, KIS/ERP-Analyse, Telemedizin, EPD und Datenanalyse mit KI für Schweizer Spitäler. Demos live testen.')
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': FAQ.map(f => ({ '@type': 'Question', 'name': f.q, 'acceptedAnswer': { '@type': 'Answer', 'text': f.a } })) }) }] })
</script>

<template>
  <div class="wrap">
    <SystemMap />
    <section class="sec">
      <h1>Digitalisierung im Gesundheitswesen, die im Arbeitsalltag funktioniert</h1>
      <p class="big">Sichere, skalierbare, regulierte IT-Lösungen für Kliniken und öffentliche Verwaltungen.</p>
      <p>Sie arbeiten in einer Gemeinde, Stadt oder kantonalen Verwaltung? <a :href="href('/verwaltungen')"><b>Digitalisierung für Verwaltungen ansehen →</b></a></p>
    </section>
    <section class="sec"><h2>Demos zum Ausprobieren</h2><DemoCards /></section>
    <section class="sec"><h2>In vier Schritten zur nachhaltigen Prozessoptimierung</h2><ProcessSteps /></section>
    <section class="sec"><h2>Häufige Fragen zur Digitalisierung im Spital</h2><p class="lead">Kurze Antworten für Spitalleitungen, IT-Verantwortliche und Praxen.</p><FaqList /></section>
  </div>
</template>

<style scoped>.big{font-size:21px;margin:14px 0 8px}</style>
