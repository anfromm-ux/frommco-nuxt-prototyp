import assert from 'node:assert/strict'
import { test } from 'node:test'
import { admit, clock, createBoard, discharge, kpis, maskNames, matches, messagesLeft, nextAppointment, patientAt, receiveMessage } from '../app/utils/board.ts'

const values = (s: ReturnType<typeof createBoard>) => kpis(s).map(k => k.value)

test('Startwerte entsprechen der heutigen Wix-Demo', () => {
  assert.deepEqual(values(createBoard()), ['11 / 14', 1, 2, 15])
  assert.equal(clock(640), '10:40')
})
test('jedes Board startet mit eigenen Daten', () => {
  const a = createBoard()
  a.patients[0]!.tasks[0]!.done = false
  a.waiting.pop()
  assert.deepEqual(values(createBoard()), ['11 / 14', 1, 2, 15])
  assert.equal(createBoard().waiting.length, 2)
})
test('Eintritt belegt nur ein freies Bett', () => {
  const s = createBoard()
  admit(s, 0, '306-2') // in Reinigung
  admit(s, 0, '301-1') // belegt
  assert.equal(s.patients.length, 11)
  admit(s, 0, '303-2')
  assert.equal(patientAt(s, '303-2')?.name, 'Lüthi, Vreni')
  assert.equal(patientAt(s, '303-2')?.team, 'A')
  assert.equal(s.waiting.length, 1)
  assert.equal(values(s)[1], 0)
})
test('Austritt nur, wenn austrittsbereit', () => {
  const s = createBoard()
  discharge(s, '301-1')
  assert.equal(s.patients.length, 11)
  discharge(s, '303-1')
  assert.equal(patientAt(s, '303-1'), undefined)
  assert.equal(s.bedStatus['303-1'], 'in Reinigung')
})
test('alle fünf Meldungen wirken, danach passiert nichts mehr', () => {
  const s = createBoard()
  for (let i = 0; i < 6; i++) receiveMessage(s)
  assert.equal(messagesLeft(s), 0)
  assert.equal(s.minute, 660)
  assert.equal(s.feed.length, 8)
  assert.equal(nextAppointment(s, patientAt(s, '304-2')!)?.time, '13:30')
  assert.equal(s.bedStatus['306-2'], 'frei')
  assert.equal(patientAt(s, '306-1')?.phase, 3)
})
test('verborgene Namen sind weder sichtbar noch suchbar', () => {
  const p = createBoard().patients[0]!
  assert.equal(matches(p, 'brunner', '', false), true)
  assert.equal(matches(p, 'brunner', '', true), false)
  assert.equal(matches(p, '', 'B', false), false)
  assert.equal(maskNames('Eintritt Da Silva, Inês gemeldet'), 'Eintritt I. D. gemeldet')
})
