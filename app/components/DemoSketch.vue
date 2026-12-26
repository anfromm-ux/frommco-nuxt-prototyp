<script setup lang="ts">
/** Kleine Skizze je Demo statt eines Bildschirmfotos, folgt hell und dunkel. */
defineProps<{ name: string }>()
const bed = (i: number) => (i === 4 ? 'red' : [6, 9, 12].includes(i) ? 'box' : i === 1 || i === 10 ? 'navy' : 'grey')
</script>

<template>
  <svg viewBox="0 0 200 120" aria-hidden="true">
    <template v-if="name === 'board'">
      <rect v-for="i in 14" :key="i" :x="13 + ((i - 1) % 7) * 25.5" :y="i > 7 ? 62 : 26" width="21" height="30" rx="5" :class="bed(i - 1)" />
    </template>
    <template v-else-if="name === 'labor'">
      <rect x="10" y="38" width="180" height="40" rx="6" class="grey" opacity=".55" />
      <path class="l-navy" d="m16 66 28-12 28 8 28-16 28 10 28-34 28 8" /><circle cx="156" cy="22" r="5.5" class="red" />
    </template>
    <template v-else-if="name === 'netz'">
      <g transform="translate(0 22)"><text x="8" y="3.5">HL7</text><path class="l-navy" d="M56 0h112" /><circle cx="184" r="6" class="navy" /></g>
      <g transform="translate(0 60)"><text x="8" y="3.5">FHIR</text><path class="l-red" stroke-dasharray="1 7" d="M56 0h112" /><circle cx="184" r="6" class="red" /></g>
      <g transform="translate(0 98)"><text x="8" y="3.5">DICOM</text><path class="l-grey" d="M56 0h112" /><path class="l-navy" d="M56 0h74" /><circle cx="184" r="6" class="navy" /></g>
    </template>
    <template v-else-if="name === 'tele'">
      <rect x="26" y="8" width="148" height="104" rx="12" class="box" /><circle cx="88" cy="48" r="15" class="grey" /><path class="grey" d="M58 98a30 30 0 0 1 60 0z" />
      <rect x="130" y="18" width="34" height="42" rx="7" class="navy" /><circle cx="147" cy="34" r="6" class="on" /><path class="on" d="M136 54a11 11 0 0 1 22 0z" /><circle cx="147" cy="96" r="6" class="red" />
    </template>
    <template v-else-if="name === 'radio'">
      <rect x="44" y="4" width="112" height="112" rx="12" class="navy" />
      <path class="l-on" opacity=".6" d="M100 18v84M94 30q-28 0-32 18M94 46q-30 0-34 20M94 62q-28 0-32 20M94 78q-22 0-26 16M106 30q28 0 32 18M106 46q30 0 34 20M106 62q28 0 32 20M106 78q22 0 26 16" />
      <rect x="112" y="46" width="30" height="30" rx="7" fill="none" stroke="#ff4d51" stroke-width="2.6" />
    </template>
    <template v-else>
      <g v-for="(w, i) in [64, 82, 52]" :key="i" :transform="`translate(14 ${8 + i * 36})`">
        <rect width="172" height="30" rx="8" class="box" /><rect x="12" y="11" :width="w" height="8" rx="4" class="grey" />
        <path v-if="i === 1" class="l-red" d="m150 11 8 8m0-8-8 8" /><path v-else class="l-navy" d="m148 15 4 4 7-8" />
      </g>
    </template>
  </svg>
</template>

<style scoped>
.box{fill:var(--card);stroke:var(--wire)}.grey{fill:var(--fill)}.navy{fill:var(--navy)}.red{fill:var(--red)}.on{fill:var(--on-navy)}
[class^=l-]{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.l-navy{stroke:var(--navy)}.l-red{stroke:var(--red)}.l-grey{stroke:var(--wire)}.l-on{stroke:var(--on-navy)}
text{font:600 10px var(--f);fill:var(--mut)}
</style>
