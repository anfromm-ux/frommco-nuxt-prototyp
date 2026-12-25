<script setup lang="ts">
import type { BoardState } from '~/utils/board'

const props = defineProps<{ state: BoardState, act: (text: string, change: (s: BoardState) => void) => void, show: (name: string) => string }>()
defineEmits<{ close: [] }>()
const bed = computed(() => props.state.selected)
const p = computed(() => patientAt(props.state, bed.value))
const status = computed(() => props.state.bedStatus[bed.value] ?? '')
const newTask = ref('')
watch(bed, () => { newTask.value = '' })

function setPhase(e: Event) {
  const phase = Number((e.target as HTMLSelectElement).value)
  props.act(`Phase geändert: ${PHASES[phase]}`, (s) => { patientAt(s, bed.value)!.phase = phase })
}
function setTask(i: number, e: Event) {
  const done = (e.target as HTMLInputElement).checked
  props.act(done ? 'Aufgabe erledigt' : 'Aufgabe wieder offen', (s) => { patientAt(s, bed.value)!.tasks[i]!.done = done })
}
function addTask() {
  const text = newTask.value.trim()
  if (!text) return
  props.act('Aufgabe hinzugefügt', (s) => { patientAt(s, bed.value)!.tasks.push({ text, done: false }) })
  newTask.value = ''
}
</script>

<template>
  <div class="top">
    <div>
      <h3>{{ p ? show(p.name) : `Bett ${bed}` }}</h3>
      <p class="sub">{{ p ? `Bett ${bed}, ${p.age} Jahre, ${p.sex === 'w' ? 'weiblich' : 'männlich'}` : upperFirst(status) }}</p>
    </div>
    <button class="close" aria-label="Details schliessen" @click="$emit('close')">×</button>
  </div>

  <template v-if="p">
    <BoardFlags :flags="p.flags" light />
    <dl><dt>Diagnose</dt><dd>{{ p.dx }}</dd><dt>Zuständig</dt><dd>{{ p.doctor }}, Team {{ p.team }}</dd><dt>Eintritt</dt><dd>{{ p.admitted }}</dd><dt>Austritt</dt><dd>{{ p.discharge }}</dd></dl>
    <label><h4>Behandlungsphase</h4><select :value="p.phase" @change="setPhase"><option v-for="(h, i) in PHASES" :key="h" :value="i">{{ h }}</option></select></label>
    <div>
      <h4>Aufgaben</h4>
      <label v-for="(t, i) in p.tasks" :key="i" class="task"><input type="checkbox" :checked="t.done" @change="setTask(i, $event)"><span>{{ t.text }}</span></label>
      <form @submit.prevent="addTask"><input v-model="newTask" maxlength="80" placeholder="Neue Aufgabe" aria-label="Neue Aufgabe"><button class="ghost">Hinzufügen</button></form>
    </div>
    <div>
      <h4>Termine heute</h4>
      <ul v-if="p.appointments.length"><li v-for="a in [...p.appointments].sort(byTime)" :key="a.time + a.text" :class="{ past: a.time < clock(state.minute) }"><span>{{ a.time }}</span><span>{{ a.text }}</span><span class="src">{{ a.source }}</span></li></ul>
      <p v-else>Keine Termine</p>
    </div>
    <button v-if="p.phase === 3" class="btn" @click="act('Austritt abgeschlossen, Bett in Reinigung', s => discharge(s, bed))">Austritt abschliessen</button>
  </template>

  <template v-else-if="status === 'frei'">
    <template v-if="state.waiting.length">
      <div><h4>Geplante Eintritte</h4><p class="sub">Wählen Sie, wer dieses Bett erhält.</p></div>
      <div v-for="(w, i) in state.waiting" :key="w.name"><b>{{ show(w.name) }}</b><p class="sub">{{ w.age }} J., {{ w.sex }}, {{ w.dx }}. {{ w.from }}.</p><button class="ghost" @click="act('Bett zugewiesen', s => admit(s, i, bed))">Bett zuweisen</button></div>
    </template>
    <p v-else>Keine weiteren Eintritte geplant.</p>
  </template>
  <template v-else-if="status === 'in Reinigung'">
    <p>Das Bett ist nach der Reinigung wieder belegbar.</p>
    <button class="ghost" @click="act('Bett ist frei', (s) => { s.bedStatus[bed] = 'frei' })">Reinigung abschliessen</button>
  </template>
  <p v-else>Das Nachbarbett ist isoliert. Dieses Bett bleibt bis zur Aufhebung gesperrt.</p>
</template>

<style scoped>
h3{font-size:23px;color:#1a2b6d}h4{margin:0 0 4px;font-size:15px;color:#1a2b6d}.sub{color:#51607a;font-size:15px}
.top{display:flex;justify-content:space-between;gap:10px}
.close{display:none;width:44px;height:44px;flex:none;border:0;background:#f0f0f0;border-radius:50%;font-size:22px;line-height:1}
@media(max-width:1079px){.close{display:block}}
dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:15px}dt{color:#51607a}
.task{display:flex;gap:10px;align-items:center;min-height:44px;border-bottom:1px solid #d3d9e2;font-size:15px;line-height:1.35;cursor:pointer}
.task input{width:20px;height:20px;flex:none;accent-color:#1c50c4}.task input:checked+span{color:#51607a;text-decoration:line-through}
form{display:flex;gap:8px;margin-top:10px}form button{flex:none}
form input,select{width:100%;min-height:44px;border:0;border-bottom:1px solid #1a2b6d;background:#f0f0f0;padding:0 10px;font-size:16px}
ul{list-style:none}li{display:grid;grid-template-columns:48px 1fr auto;gap:8px;font-size:15px;padding:6px 0;border-bottom:1px solid #d3d9e2}.past{color:#51607a}
.src{font-size:13px;font-weight:500;color:#1c50c4}
.ghost{background:#fff;border:1px solid #9aa7ba;min-height:44px;padding:0 14px;border-radius:8px;font-weight:600;font-size:16px}div>.ghost{margin-top:8px}.ghost:hover{border-color:#1c50c4;color:#1c50c4}
</style>
