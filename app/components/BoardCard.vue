<script setup lang="ts">
import type { BoardState, Patient } from '~/utils/board'

const props = defineProps<{ state: BoardState, patient: Patient, name: string, dim: boolean }>()
const next = computed(() => nextAppointment(props.state, props.patient))
const open = computed(() => openTasks(props.patient))
</script>

<template>
  <button class="bed" :class="{ dim }" :data-bed="patient.bed" :aria-pressed="state.selected === patient.bed">
    <small>Bett {{ patient.bed }}, Team {{ patient.team }}</small>
    <b>{{ name }}</b>
    <small>{{ patient.age }} J., {{ patient.sex }}, {{ patient.dx }}</small>
    <BoardFlags :flags="patient.flags" />
    <small class="next"><template v-if="next">{{ next.time }} {{ next.text }}<br></template>{{ open ? `${open} ${open === 1 ? 'Aufgabe' : 'Aufgaben'} offen` : 'Alles erledigt' }}</small>
  </button>
</template>
