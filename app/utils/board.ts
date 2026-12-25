/** Fachlogik des Patientenboards, ohne Vue und deshalb einzeln testbar. Alle Personen sind erfunden. */
export interface Task { text: string, done: boolean }
export interface Appointment { time: string, text: string, source: string }
export interface Patient {
  bed: string, name: string, age: number, sex: 'w' | 'm', dx: string, phase: number, doctor: string, team: 'A' | 'B'
  admitted: string, discharge: string, flags: string[], tasks: Task[], appointments: Appointment[]
}
export interface Waiting { name: string, age: number, sex: 'w' | 'm', dx: string, from: string }
export interface Message { minute: number, source: string, text: string, bed: string, isNew?: boolean }
export interface BoardState {
  minute: number, selected: string, played: number
  patients: Patient[], waiting: Waiting[], bedStatus: Record<string, string>, feed: Message[]
}

export const PHASES = ['Eintritt', 'Abklärung', 'Behandlung', 'Austrittsbereit']
export const HOT_FLAGS = ['Isolation', 'Sturzrisiko', 'Allergie']
export const BEDS = ['301-1', '301-2', '302-1', '302-2', '303-1', '303-2', '304-1', '304-2', '305-1', '305-2', '306-1', '306-2', '307-1', '308-1']
export const ROOMS = [...new Set(BEDS.map(b => b.slice(0, 3)))].map(id => ({ id, beds: BEDS.filter(b => b.startsWith(id)) }))

// '*' am Anfang einer Aufgabe bedeutet: erledigt
type Row = [string, string, number, 'w' | 'm', string, number, string, 'A' | 'B', string, string, string[], string[], [string, string, string][]]
const ROWS: Row[] = [
  ['301-1', 'Brunner, Heidi', 74, 'w', 'Pneumonie', 2, 'Dr. Keller', 'A', '11.12.', '18.12.', ['Sturzrisiko'], ['*Morgenvisite', 'Mobilisation am Nachmittag', 'Angehörige zurückrufen'], [['09:30', 'Atemtherapie', 'Therapie'], ['14:00', 'Physiotherapie', 'Therapie']]],
  ['301-2', 'Ammann, Ruth', 68, 'w', 'Unklare Dyspnoe', 1, 'Dr. Keller', 'A', '14.12.', 'offen', ['Allergie'], ['*Aufklärung CT', 'Verlaufseintrag ergänzen'], [['10:15', 'CT Thorax', 'RIS'], ['15:30', 'Besprechung Befund', 'KIS']]],
  ['302-1', 'Gashi, Arben', 52, 'm', 'Diabetes, Neueinstellung', 2, 'Dr. Meili', 'A', '12.12.', '17.12.', [], ['*Morgenvisite', 'Laborbefund prüfen', 'Schulung Selbstmessung'], [['11:00', 'Diabetesberatung', 'KIS']]],
  ['302-2', 'Widmer, Paul', 81, 'm', 'Herzinsuffizienz', 2, 'Dr. Meili', 'A', '09.12.', '19.12.', ['Sturzrisiko'], ['*Gewicht erfasst', 'Trinkmenge bilanzieren'], [['13:00', 'Echokardiografie', 'KIS']]],
  ['303-1', 'Rossi, Carla', 45, 'w', 'Pyelonephritis', 3, 'Dr. Keller', 'A', '11.12.', '15.12.', [], ['*Austrittsgespräch', '*Rezept ausgestellt', 'Austrittsbericht versenden'], [['11:30', 'Austritt geplant', 'KIS']]],
  ['304-1', 'Steiner, Urs', 63, 'm', 'COPD, Verschlechterung', 2, 'Dr. Baumann', 'B', '10.12.', '18.12.', [], ['*Morgenvisite', 'Inhalationstechnik prüfen'], [['11:15', 'Atemtherapie', 'Therapie']]],
  ['304-2', 'Novak, Milan', 58, 'm', 'Rückenschmerz, Abklärung', 1, 'Dr. Baumann', 'B', '14.12.', 'offen', [], ['MRI-Fragebogen unterschreiben'], [['11:45', 'MRI LWS', 'RIS']]],
  ['305-1', 'Hofer, Margrit', 79, 'w', 'Gastroenteritis', 2, 'Dr. Baumann', 'B', '13.12.', '17.12.', ['Isolation'], ['*Isolation angemeldet', 'Trinkmenge bilanzieren'], [['14:30', 'Arztvisite', 'KIS']]],
  ['306-1', 'Schmid, Daniel', 39, 'm', 'Lungenembolie', 2, 'Dr. Meili', 'B', '12.12.', '16.12.', [], ['*Morgenvisite', 'Austrittsverordnung vorbereiten'], [['16:00', 'Gespräch Antikoagulation', 'KIS']]],
  ['307-1', 'Da Silva, Inês', 34, 'w', 'Fieber unklarer Ursache', 0, 'Dr. Meili', 'B', '15.12.', 'offen', ['Allergie'], ['Pflegeanamnese', 'Medikamente abgleichen'], [['11:00', 'Eintrittsuntersuchung', 'KIS'], ['13:30', 'Thorax Röntgen', 'RIS']]],
  ['308-1', 'Frei, Hans-Peter', 70, 'm', 'Vorhofflimmern', 3, 'Dr. Keller', 'B', '13.12.', '15.12.', [], ['*Rezept ausgestellt', 'Transport bestellen', 'Spitex informieren'], [['14:00', 'Austritt geplant', 'KIS']]],
]
const WAITING: Waiting[] = [
  { name: 'Lüthi, Vreni', age: 77, sex: 'w', dx: 'Harnwegsinfekt', from: 'Notfall' },
  { name: 'Baumgartner, Reto', age: 61, sex: 'm', dx: 'Cellulitis Unterschenkel', from: 'Zuweisung Hausarzt' },
]

export const createBoard = (): BoardState => ({
  minute: 640, selected: '301-2', played: 0,
  patients: ROWS.map(r => ({
    bed: r[0], name: r[1], age: r[2], sex: r[3], dx: r[4], phase: r[5], doctor: r[6], team: r[7], admitted: r[8], discharge: r[9], flags: [...r[10]],
    tasks: r[11].map(t => ({ text: t.replace('*', ''), done: t.startsWith('*') })),
    appointments: r[12].map(([time, text, source]) => ({ time, text, source })),
  })),
  waiting: WAITING.map(w => ({ ...w })),
  bedStatus: { '303-2': 'frei', '305-2': 'gesperrt (Isolation)', '306-2': 'in Reinigung' },
  feed: [
    { minute: 638, source: 'KIS, HL7 ADT', text: 'Eintritt Da Silva, Inês auf Bett 307-1 gemeldet', bed: '307-1' },
    { minute: 625, source: 'RIS, HL7 ORM', text: 'CT Thorax für Ammann, Ruth begonnen', bed: '301-2' },
    { minute: 611, source: 'Bettenmanagement, API', text: 'Bett 306-2 zur Reinigung angemeldet', bed: '306-2' },
  ],
})

export const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
export const initials = (name: string) => name.split(', ').reverse().map(x => x[0] + '.').join(' ')
export const patientAt = (s: BoardState, bed: string) => s.patients.find(p => p.bed === bed)
export const openTasks = (p: Patient) => p.tasks.filter(t => !t.done).length
export const byTime = (a: Appointment, b: Appointment) => a.time.localeCompare(b.time)
export const nextAppointment = (s: BoardState, p: Patient) => p.appointments.filter(a => a.time >= clock(s.minute)).sort(byTime)[0]
export const upperFirst = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

/** Ersetzt alle bekannten Namen in einem Meldungstext durch Initialen. */
export const maskNames = (text: string) => [...ROWS.map(r => r[1]), ...WAITING.map(w => w.name)].reduce((t, n) => t.replace(n, initials(n)), text)

export function matches(p: Patient, query: string, team: string, hideNames: boolean) {
  const q = query.trim().toLowerCase()
  return (!team || p.team === team) && (!q || `${p.bed} ${hideNames ? initials(p.name) : p.name} ${p.dx}`.toLowerCase().includes(q))
}

export const kpis = (s: BoardState) => [
  { label: 'Betten belegt', value: `${s.patients.length} / ${BEDS.length}` },
  { label: 'Sofort frei', value: BEDS.filter(b => !patientAt(s, b) && s.bedStatus[b] === 'frei').length },
  { label: 'Austrittsbereit', value: s.patients.filter(p => p.phase === 3).length },
  { label: 'Offene Aufgaben', value: s.patients.reduce((n, p) => n + openTasks(p), 0) },
]

const log = (s: BoardState, source: string, text: string, bed: string) => s.feed.unshift({ minute: s.minute, source, text, bed, isNew: true })

export function admit(s: BoardState, index: number, bed: string) {
  if (patientAt(s, bed) || s.bedStatus[bed] !== 'frei' || !s.waiting[index]) return
  const { from: _, ...w } = s.waiting.splice(index, 1)[0]!
  delete s.bedStatus[bed]
  s.patients.push({ ...w, bed, phase: 0, doctor: 'Dr. Baumann', team: bed < '304' ? 'A' : 'B', admitted: '15.12.', discharge: 'offen', flags: [], tasks: [{ text: 'Pflegeanamnese', done: false }, { text: 'Medikamente abgleichen', done: false }], appointments: [] })
  log(s, 'KIS, HL7 ADT', `Eintritt ${w.name} auf Bett ${bed} gemeldet`, bed)
}

export function discharge(s: BoardState, bed: string) {
  const p = patientAt(s, bed)
  if (!p || p.phase !== 3) return
  s.patients = s.patients.filter(x => x.bed !== bed)
  s.bedStatus[bed] = 'in Reinigung'
  log(s, 'KIS, HL7 ADT', `Austritt ${p.name} von Bett ${bed} gemeldet`, bed)
}

const MESSAGES: ((s: BoardState) => void)[] = [
  (s) => {
    patientAt(s, '302-1')?.tasks.filter(t => t.text === 'Laborbefund prüfen').forEach((t) => { t.text = 'Neuen Laborbefund prüfen' })
    log(s, 'LIS, HL7 ORU', 'Laborbefund für Gashi, Arben eingetroffen', '302-1')
  },
  (s) => {
    patientAt(s, '304-2')?.appointments.filter(a => a.text === 'MRI LWS').forEach((a) => { a.time = '13:30' })
    log(s, 'RIS, HL7 SIU', 'MRI LWS für Novak, Milan auf 13:30 verschoben', '304-2')
  },
  (s) => {
    patientAt(s, '301-2')?.tasks.push({ text: 'CT-Bilder ansehen', done: false })
    log(s, 'PACS, DICOM', 'CT Thorax für Ammann, Ruth ist verfügbar', '301-2')
  },
  (s) => {
    if (s.bedStatus['306-2']) s.bedStatus['306-2'] = 'frei'
    log(s, 'Bettenmanagement, API', 'Reinigung von Bett 306-2 abgeschlossen', '306-2')
  },
  (s) => {
    const p = patientAt(s, '306-1')
    if (p?.name === 'Schmid, Daniel') {
      p.phase = 3
      p.tasks.filter(t => t.text.startsWith('Austrittsv')).forEach((t) => { t.done = true })
    }
    log(s, 'KIS, FHIR', 'Austrittsverordnung für Schmid, Daniel freigegeben', '306-1')
  },
]
export const messagesLeft = (s: BoardState) => MESSAGES.length - s.played

export function receiveMessage(s: BoardState) {
  const next = MESSAGES[s.played]
  if (!next) return
  s.minute += 4
  s.played++
  s.feed.forEach((f) => { f.isNew = false })
  next(s)
  s.selected = s.feed[0]!.bed
}
