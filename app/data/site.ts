/** Seiten, die es im Prototyp gibt. Alles andere führt zur heutigen Wix-Seite. */
const LOCAL = ['/', '/patientenboard', '/post/kis-ris-pacs-lis-spital']
export const LIVE = 'https://www.frommco.com'
export const href = (path: string) => (LOCAL.includes(path) ? path : LIVE + path)

/** Karte zum Quellcode auf der Startseite */
export const REPO = { owner: 'anfromm-ux', name: 'frommco-nuxt-prototyp', text: 'Nuxt 4 + TypeScript · Quellcode dieser Testseite' }

export const DEMOS = [
  { path: '/digitales-spital', name: 'Ein Tag im digitalen Spital' },
  { path: '/zeitrechner', name: 'Zeitrechner' },
  { path: '/projekte', name: 'Projekte' },
  { path: '/patientenboard', name: 'Patientenboard' },
  { path: '/schnittstellenmonitor', name: 'Schnittstellenmonitor' },
  { path: '/labor', name: 'Laborsystem (LIS)' },
  { path: '/abrechnung', name: 'Abrechnung' },
  { path: '/telemedizin', name: 'Telemedizin' },
  { path: '/radiologie', name: 'Radiologie-Viewer' },
]

export const CARDS = [
  { sketch: 'board', path: '/patientenboard', name: 'Patientenboard', text: 'Betten, Aufgaben und Hinweise der ganzen Station auf einen Blick.' },
  { sketch: 'labor', path: '/labor', name: 'Labor (LIS)', text: 'Proben verfolgen, Befunde freigeben, kritische Werte sofort erkennen.' },
  { sketch: 'netz', path: '/schnittstellenmonitor', name: 'Schnittstellen', text: 'HL7-, FHIR- und DICOM-Verbindungen live überwachen.' },
  { sketch: 'tele', path: '/telemedizin', name: 'Telemedizin', text: 'Virtuelles Wartezimmer mit Messwerten und Gespräch per Video.' },
  { sketch: 'radio', path: '/radiologie', name: 'Radiologie mit KI', text: 'Die KI markiert Auffälligkeiten, die Radiologie entscheidet.' },
  { sketch: 'abr', path: '/abrechnung', name: 'Abrechnung', text: 'Fälle prüfen, Rechnungen senden, Rückweisungen klären.' },
]

export const STEPS = [
  { tab: 'Analyse', name: 'Analyse & Potenzialerkennung', text: 'Wir beginnen mit einer detaillierten Analyse der aktuellen Prozesse direkt bei Ihnen vor Ort. Indem wir die Abläufe aktiv begleiten, beobachten und dokumentieren, erfassen wir die Ist-Situation präzise. Aus diesen Einblicken leiten wir konkrete Themenfelder ab, in denen ungenutztes Verbesserungspotenzial liegt.' },
  { tab: 'Zielbild', name: 'Zielbild & Lösungsdesign', text: 'Basierend auf den Analyseergebnissen entwerfen wir gemeinsam mit Ihrem Projektteam ein klares Soll-Konzept. Dieses Zielbild definiert, wie die optimierten Prozesse zukünftig aussehen sollen. In dieser Phase stellen wir sicher, dass die entwickelten Lösungen sowohl ambitioniert als auch realistisch umsetzbar sind.' },
  { tab: 'Implementierung', name: 'Implementierung & Praxisbezug', text: 'In der Umsetzungsphase werden die identifizierten Bereiche gezielt optimiert. Wir entwickeln massgeschneiderte Lösungen in enger Zusammenarbeit mit einem interdisziplinären Team aus Ihren Mitarbeitenden. Dieser praxisnahe Austausch stellt sicher, dass die neuen Prozesse von allen Berufsgruppen mitgetragen und erfolgreich im Klinikalltag verankert werden.' },
  { tab: 'Wirksamkeit', name: 'Wirksamkeitsprüfung & Nachhaltigkeit', text: 'Auch nach der offiziellen Einführung der neuen Lösungen überprüfen wir deren Wirksamkeit regelmässig. Mit unseren bewährten Nachhaltigkeitskonzepten stellen wir sicher, dass die erzielten Verbesserungen dauerhaft bestehen bleiben und einen langfristigen positiven Effekt auf Ihre Klinikorganisation haben.' },
]

export const FAQ = [
  { q: 'Für wen arbeitet FrommCo?', a: 'Für Spitäler, Kliniken, Arztpraxen und Spitex in der Deutschschweiz sowie für öffentliche Verwaltungen. Geleitet wird FrommCo von André Fromm, Dipl. Informatiker, mit langjähriger Erfahrung als CIO und Senior Projektleiter im Gesundheitswesen.', link: 'Mehr über FrommCo', to: href('/warum-wir') },
  { q: 'Wie läuft ein Projekt ab?', a: 'In 29 Schritten und fünf Phasen: Commitment, Organisation, Pilot, Roll-out und Verankerung. Am Anfang stehen die ICT-Strategie, die Potenzialanalyse vor Ort und die Aufnahme von Systemen, Schnittstellen und Prozessen.', link: 'Ihr Weg mit FrommCo', to: href('/warum-wir') },
  { q: 'Was kostet der Einstieg?', a: 'Die erste Analyse Ihrer digitalen Infrastruktur und Potenziale ist kostenlos. Danach wissen Sie, wo sich ein Projekt lohnt.', link: 'Kostenlose Analyse anfragen', to: 'mailto:andre@frommco.com?subject=Kostenlose%20Analyse' },
  { q: 'Welche Systeme und Schnittstellen?', a: 'KIS, RIS, PACS, LIS, Abrechnung, Patientenportal und Telemedizin, verbunden über HL7, FHIR, DICOM und API.', link: 'Schnittstellenmonitor testen', to: href('/schnittstellenmonitor') },
  { q: 'Ist FrommCo an Hersteller gebunden?', a: 'Nein. FrommCo arbeitet als unabhängiger Dienstleister und erstellt Digitalisierungskonzepte, die zu Ihren Abläufen passen.', link: 'Warum FrommCo', to: href('/warum-wir') },
  { q: 'Wo hilft KI im Spital?', a: 'Zum Beispiel bei der Bildanalyse in der Radiologie, bei Notizen zur Videosprechstunde und beim Prüfen von Rechnungen.', link: 'Zum KI-Readiness-Check', to: href('/ki-check') },
]

/** Lage der Systeme in Prozent der Karte: `at` ab Tablet, `mob` auf dem Handy. */
type XY = [number, number]
export const NODES: Record<string, { at: XY, mob: XY, info: string, path?: string }> = {
  KIS: { at: [50, 50], mob: [50, 50], path: '/patientenboard', info: 'Das KIS ist die Drehscheibe: alle Daten laufen hier zusammen.' },
  RIS: { at: [22, 17], mob: [18, 24], path: '/radiologie', info: 'Das RIS steuert die Radiologie und liefert Aufträge an das PACS.' },
  PACS: { at: [10, 50], mob: [13, 50], path: '/radiologie', info: 'Das PACS speichert Bilder (DICOM) und teilt sie mit KIS und KI.' },
  LIS: { at: [50, 13], mob: [50, 9], path: '/labor', info: 'Das LIS meldet Laborwerte direkt in die Patientenakte.' },
  Portal: { at: [78, 17], mob: [83, 26], info: 'Das Portal gibt Patientinnen und Patienten sicheren Zugang.' },
  'KI-Analyse': { at: [22, 83], mob: [20, 77], path: '/radiologie', info: 'KI-Analyse liest Bilder aus dem PACS und liefert Hinweise zurück.' },
  Telemedizin: { at: [89, 50], mob: [80, 74], path: '/telemedizin', info: 'Telemedizin bindet Konsultationen an Portal und Akte an.' },
  Abrechnung: { at: [78, 83], mob: [50, 92], path: '/abrechnung', info: 'Die Abrechnung übernimmt Leistungen automatisch aus dem KIS.' },
}
export const EDGES: { a: string, b: string, via: string }[] = [
  { a: 'KIS', b: 'RIS', via: 'HL7' }, { a: 'KIS', b: 'LIS', via: 'HL7' }, { a: 'KIS', b: 'Portal', via: 'FHIR' },
  { a: 'KIS', b: 'Abrechnung', via: 'API' }, { a: 'KIS', b: 'KI-Analyse', via: 'FHIR' }, { a: 'KIS', b: 'Telemedizin', via: 'FHIR' },
  { a: 'RIS', b: 'PACS', via: 'DICOM' }, { a: 'PACS', b: 'KI-Analyse', via: 'DICOM' }, { a: 'Portal', b: 'Telemedizin', via: 'API' },
]
