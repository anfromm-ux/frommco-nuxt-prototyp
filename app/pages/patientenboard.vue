<script setup lang="ts">
usePageSeo('/patientenboard', 'Patientenboard für die Spitalstation: Demo | FrommCo', 'Digitales Patientenboard ausprobieren: Betten, Aufgaben, Austritte und Termine aus KIS und RIS auf einer Seite. Interaktive Demo mit erfundenen Daten.')
const facts = [
  ['Was die Demo zeigt', 'Eine Station mit 14 Betten: belegte und freie Betten, geplante Austritte, Behandlungsphasen, Risiken wie Sturz oder Allergie und offene Aufgaben je Team. Namen lassen sich verbergen.'],
  ['Woher die Daten kommen', 'Termine stammen aus KIS, RIS und Therapieplanung und erscheinen in einer gemeinsamen Liste. Neue Meldungen aus den Umsystemen treffen direkt auf dem Board ein.'],
  ['Was es im Alltag bringt', 'Alle sehen denselben Stand. Das erspart Rückfragen beim Rapport und hilft, Austritte und freie Betten früh zu planen.'],
]
</script>

<template>
  <div>
    <section class="wrap intro">
      <h1>Digitales Patientenboard für die Spitalstation</h1>
      <p>Ein Patientenboard ersetzt die Wandtafel im Stationszimmer. Es zeigt Betten, Aufgaben und Termine auf einer Seite, sodass Pflege und Ärzteschaft vom gleichen Stand ausgehen. Die Demo unten läuft mit erfundenen Daten, Sie können alles gefahrlos ausprobieren.</p>
    </section>
    <PatientBoard />
    <section class="wrap facts"><div v-for="[h, t] in facts" :key="h"><h2>{{ h }}</h2><p>{{ t }}</p></div></section>
    <section class="wrap sec">
      <h2>Übergaben auf der Station ohne Zettel und Rückfragen</h2>
      <p class="lead">Wenn Pflege und Ärzteschaft Status, Aufgaben und Austritte noch aus verschiedenen Masken zusammensuchen, kostet das bei jedem Schichtwechsel Zeit. Im Rahmen der digitalen Transformation für Spitäler prüfe ich gemeinsam mit Ihren Teams, wie sich Stationsabläufe und KIS-Ansichten sinnvoll vereinfachen lassen.</p>
    </section>
  </div>
</template>

<style scoped>
.intro{padding-block:28px 24px}.intro p{margin-top:10px;max-width:90ch}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;padding-block:24px}.facts h2{font-size:21px;margin-bottom:6px}.facts p{color:var(--mut)}
.sec .lead{margin-top:10px}
</style>
