<script setup lang="ts">
import type { Patient } from '~/utils/board'

const { state, toast, act, undo, reset } = useBoard()
const view = ref<'rooms' | 'phases'>('rooms')
const query = ref('')
const team = ref('')
const hideNames = ref(false)
const drawer = ref(false)
const side = ref<HTMLElement>()
const root = ref<HTMLElement>()
const over = ref(-1)
let dragged = ''

const show = (name: string) => (hideNames.value ? initials(name) : name)
const filtered = computed(() => !!(query.value.trim() || team.value))
const dim = (p: Patient) => !matches(p, query.value, team.value, hideNames.value)
const status = (bed: string) => state.value.bedStatus[bed] ?? ''
const plan = computed(() => state.value.patients
  .flatMap(p => p.appointments.map(a => ({ ...a, patient: p })))
  .filter(a => a.time >= clock(state.value.minute)).sort(byTime).slice(0, 7))

const isNarrow = () => window.matchMedia('(max-width:1079px)').matches
async function pick(bed: string, fromPlan = false) {
  state.value.selected = bed
  drawer.value = true
  await nextTick()
  if (isNarrow()) side.value?.focus()
  else if (fromPlan) root.value?.scrollIntoView({ block: 'start' })
}
function close() {
  if (!drawer.value) return
  drawer.value = false
  root.value?.querySelector<HTMLElement>(`[data-bed="${state.value.selected}"]`)?.focus({ preventScroll: true })
}
function drop(phase: number) {
  over.value = -1
  const p = patientAt(state.value, dragged)
  if (p && p.phase !== phase) {
    act(`Phase geändert: ${PHASES[phase]}`, (s) => { patientAt(s, p.bed)!.phase = phase; s.selected = p.bed })
  }
}
function drag(e: DragEvent, bed: string) {
  dragged = bed
  e.dataTransfer?.setData('text/plain', bed)
}
function resetAll() {
  query.value = team.value = ''
  reset()
}
</script>

<template>
  <div @keydown.esc="close">
    <section ref="root" class="board">
      <div class="in">
        <div class="head">
          <div><h2>Patientenboard Station 3B</h2><p>Innere Medizin, Frühdienst, Demo-Zeit {{ clock(state.minute) }}</p></div>
          <dl><div v-for="k in kpis(state)" :key="k.label"><dt>{{ k.label }}</dt><dd>{{ k.value }}</dd></div></dl>
        </div>
        <div class="tools">
          <button class="tog" :class="{ red: view === 'rooms' }" :aria-pressed="view === 'rooms'" @click="view = 'rooms'">Zimmer</button>
          <button class="tog" :class="{ red: view === 'phases' }" :aria-pressed="view === 'phases'" @click="view = 'phases'">Behandlungsphasen</button>
          <input v-model="query" type="search" placeholder="Name, Bett, Diagnose" aria-label="Patienten suchen">
          <select v-model="team" aria-label="Pflegeteam"><option value="">Alle Teams</option><option value="A">Team A</option><option value="B">Team B</option></select>
          <button class="tog" :class="{ white: hideNames }" :aria-pressed="hideNames" @click="hideNames = !hideNames">Namen verbergen</button>
        </div>
        <div class="main">
          <div v-if="view === 'rooms'" class="rooms">
            <section v-for="r in ROOMS" :key="r.id" class="room">
              <h3><span>Zimmer {{ r.id }}</span><span v-if="r.beds.length === 1">Einzelzimmer</span></h3>
              <div class="beds" :class="{ single: r.beds.length === 1 }">
                <template v-for="b in r.beds" :key="b">
                  <BoardCard v-if="patientAt(state, b)" :state="state" :patient="patientAt(state, b)!" :name="show(patientAt(state, b)!.name)" :dim="dim(patientAt(state, b)!)" @click="pick(b)" />
                  <button v-else class="bed free" :class="{ dim: filtered }" :data-bed="b" :aria-pressed="state.selected === b" @click="pick(b)">
                    <small>Bett {{ b }}</small><b>{{ upperFirst(status(b)) }}</b><small v-if="status(b) === 'frei' && state.waiting.length">Eintritt zuweisen</small>
                  </button>
                </template>
              </div>
            </section>
          </div>
          <div v-else class="scroll">
            <div class="phases">
              <section v-for="(h, i) in PHASES" :key="h" class="col" :class="{ over: over === i }" @dragover.prevent="over = i" @drop.prevent="drop(i)">
                <h3><span>{{ h }}</span><span>{{ state.patients.filter(p => p.phase === i).length }}</span></h3>
                <BoardCard v-for="p in state.patients.filter(p => p.phase === i)" :key="p.bed" :state="state" :patient="p" :name="show(p.name)" :dim="dim(p)" draggable="true" @click="pick(p.bed)" @dragstart="drag($event, p.bed)" @dragend="over = -1" />
              </section>
            </div>
          </div>
          <div class="shade" :class="{ open: drawer }" @click="close" />
          <aside ref="side" class="side" :class="{ open: drawer }" tabindex="-1" aria-label="Details zum gewählten Bett">
            <BoardDetails :state="state" :act="act" :show="show" @close="close" />
          </aside>
        </div>
      </div>
    </section>

    <section class="wrap low">
      <div>
        <h2>Nächste Termine</h2><p>Aus RIS, KIS und Therapieplanung zusammengeführt.</p>
        <ul class="plan">
          <li v-for="a in plan" :key="a.patient.bed + a.time"><button @click="pick(a.patient.bed, true)"><time>{{ a.time }}</time><span>{{ a.text }}<small>{{ show(a.patient.name) }}, Bett {{ a.patient.bed }}</small></span><span class="src">{{ a.source }}</span></button></li>
          <li v-if="!plan.length">Heute keine weiteren Termine.</li>
        </ul>
      </div>
      <div>
        <h2>Meldungen aus den Systemen</h2><p>Jede Meldung aktualisiert das Board. In der Demo lösen Sie sie selbst aus.</p>
        <div class="acts">
          <button class="btn" :disabled="!messagesLeft(state)" @click="act('Meldung empfangen', receiveMessage)">{{ messagesLeft(state) ? 'Nächste Meldung empfangen' : 'Alle Meldungen abgespielt' }}</button>
          <button class="ghost" @click="resetAll">Demo zurücksetzen</button>
        </div>
        <ul class="feed" aria-live="polite">
          <li v-for="f in state.feed.slice(0, 7)" :key="f.minute + f.text" :class="{ new: f.isNew }"><time>{{ clock(f.minute) }}</time><span>{{ hideNames ? maskNames(f.text) : f.text }}<span class="src">{{ f.source }}</span></span></li>
        </ul>
      </div>
      <p class="note">Alle Personen, Befunde und Termine sind erfunden. Nicht für den klinischen Einsatz bestimmt.</p>
    </section>
    <div class="toast" role="status" :class="{ on: toast }"><template v-if="toast"><span>{{ toast.text }}</span><button v-if="toast.undo" @click="undo">Rückgängig</button></template></div>
  </div>
</template>

<style scoped>
.board{background:#062a44;color:#fff;scroll-margin-top:84px}.in{width:min(1080px,100% - 40px);margin:auto;padding:28px 0 32px}
.head{display:flex;flex-wrap:wrap;gap:16px 40px;align-items:end;justify-content:space-between}
.head h2{color:#fff;font-size:clamp(25px,4vw,38px);font-weight:500}.head p,dt{color:#abc8e5}
dl{display:flex;flex-wrap:wrap;gap:8px 32px}dl div{display:flex;flex-direction:column-reverse}dt{font-size:14px}dd{font-size:28px;font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums}
@media(max-width:600px){dl{display:grid;grid-template-columns:1fr 1fr;width:100%}}
.tools{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 18px}
.tog,.tools input,.tools select{min-height:44px;border-radius:8px;border:1px solid #2f5f8f;background:#0d3a5e;color:#fff;padding:0 14px;font-size:16px}
.tog{font-weight:500}.tog:hover{border-color:#8fb8e6}.tog.red{background:var(--red);border-color:var(--red)}.tog.white{background:#fff;color:#062a44}
.tools input{flex:1 1 180px;max-width:280px}.tools input::placeholder{color:#abc8e5}
.main{display:grid;gap:20px;align-items:start}@media(min-width:1080px){.main{grid-template-columns:minmax(0,1fr) 372px}}
.rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:14px}
.room,.col{border:1px solid #1d4a72;border-radius:10px;padding:10px 12px 12px}
.room h3,.col h3{font-size:14px;font-weight:500;color:#abc8e5;display:flex;justify-content:space-between;margin-bottom:8px}.col h3{color:#fff;font-size:15px;margin:0}
.beds{display:grid;grid-template-columns:1fr 1fr;gap:10px}.beds.single{grid-template-columns:1fr}
.board :deep(.bed){display:flex;flex-direction:column;gap:3px;text-align:left;width:100%;min-height:146px;padding:10px 11px;border-radius:8px;border:1px solid #2f5f8f;background:#0d3a5e;color:#fff;font-size:16px;line-height:1.35}
.board :deep(.bed:hover){border-color:#8fb8e6}.board :deep(.bed[aria-pressed=true]){background:#1c50c4;border-color:#a9c8ff}
.board :deep(.bed b){font-weight:600;overflow-wrap:anywhere}.board :deep(.bed small){font-size:13px;color:#abc8e5}.board :deep(.bed[aria-pressed=true] small){color:#e0ebff}
.board :deep(.next){margin-top:auto;padding-top:6px}.board :deep(.dim){opacity:.28}
.board .free{background:transparent;border-style:dashed;justify-content:center;align-items:center;text-align:center}
.scroll{overflow-x:auto}.phases{display:grid;grid-template-columns:repeat(4,minmax(190px,1fr));gap:12px}
.col{display:flex;flex-direction:column;gap:8px;min-height:340px}.col :deep(.bed){min-height:0}.col.over{border-color:#fff;background:#0a3454}
.side{color-scheme:light;background:#fff;color:#16202e;border-radius:10px;padding:18px;display:grid;gap:16px;align-content:start;line-height:1.5;font-size:16px}
.shade{display:none}
@media(max-width:1079px){.side{position:fixed;z-index:12;right:0;top:0;bottom:0;width:min(430px,100%);border-radius:0;overflow:auto;visibility:hidden;transform:translateX(100%);transition:transform .2s,visibility .2s}.side.open{visibility:visible;transform:none;transition:transform .2s}.shade.open{display:block;position:fixed;inset:0;background:#021525b0;z-index:11}}
.low{display:grid;gap:36px 48px;padding-block:36px}@media(min-width:860px){.low{grid-template-columns:1fr 1fr}}
.low h2{font-size:24px}.low div>p{color:var(--mut);margin:6px 0 14px;font-size:15px}
.low ul{list-style:none}.low li{border-bottom:1px solid var(--bd)}time{font-variant-numeric:tabular-nums;font-weight:600}
.plan button{display:grid;grid-template-columns:52px 1fr auto;gap:10px;width:100%;text-align:left;background:none;border:0;padding:10px 4px;font-size:16px}.plan button:hover{background:var(--soft)}
.plan small{display:block;color:var(--mut)}.src{font-size:13px;font-weight:500;color:#1c50c4}:root.dark .low .src{color:#9dbcff}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:8px}.btn:disabled{background:#667085;cursor:default}
.ghost{background:var(--card);border:1px solid #9aa7ba;min-height:44px;padding:0 16px;border-radius:8px;font-weight:600;font-size:16px}
.feed li{display:grid;grid-template-columns:52px 1fr;gap:10px;padding:10px 4px;font-size:16px}.feed li.new{background:var(--soft)}.feed .src{display:block}
.note{grid-column:1/-1;color:var(--mut);font-size:15px}
.toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:13;background:#16202e;color:#fff;border-radius:8px;display:flex;gap:14px;align-items:center;width:max-content;max-width:calc(100vw - 32px);font-size:15px}
.toast.on{padding:4px 10px 4px 18px;min-height:52px}.toast button{background:none;border:0;color:#a9cbff;font-weight:600;min-height:44px}
@media(prefers-reduced-motion:reduce){.side,.side.open{transition:none}}
</style>
