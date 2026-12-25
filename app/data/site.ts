/** Seiten, die es im Prototyp gibt. Alles andere führt zur heutigen Wix-Seite. */
const LOCAL = ['/', '/patientenboard', '/post/kis-ris-pacs-lis-spital']
export const LIVE = 'https://www.frommco.com'
export const href = (path: string) => (LOCAL.includes(path) ? path : LIVE + path)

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
  { path: '/patientenboard', name: 'Patientenboard', kind: 'Station 3B', text: 'Betten, Aufgaben und Hinweise der ganzen Station auf einen Blick.' },
  { path: '/labor', name: 'Labor (LIS)', kind: 'Laborinformationssystem', text: 'Proben verfolgen, Befunde freigeben, kritische Werte sofort erkennen.' },
  { path: '/schnittstellenmonitor', name: 'Schnittstellen', kind: 'Monitoring', text: 'HL7-, FHIR- und DICOM-Verbindungen live überwachen.' },
  { path: '/telemedizin', name: 'Telemedizin', kind: 'Videosprechstunde', text: 'Virtuelles Wartezimmer mit Messwerten und Gespräch per Video.' },
  { path: '/radiologie', name: 'Radiologie mit KI', kind: 'Bildbefundung', text: 'Die KI markiert Auffälligkeiten, die Radiologie entscheidet.' },
  { path: '/abrechnung', name: 'Abrechnung', kind: 'Patientenadministration', text: 'Fälle prüfen, Rechnungen senden, Rückweisungen klären.' },
]

export const STEPS = [
  { name: 'Analyse & Potenzialerkennung', text: 'Wir beginnen mit einer detaillierten Analyse der aktuellen Prozesse direkt bei Ihnen vor Ort. Indem wir die Abläufe aktiv begleiten, beobachten und dokumentieren, erfassen wir die Ist-Situation präzise. Aus diesen Einblicken leiten wir konkrete Themenfelder ab, in denen ungenutztes Verbesserungspotenzial liegt.' },
  { name: 'Zielbild & Lösungsdesign', text: 'Basierend auf den Analyseergebnissen entwerfen wir gemeinsam mit Ihrem Projektteam ein klares Soll-Konzept. Dieses Zielbild definiert, wie die optimierten Prozesse zukünftig aussehen sollen. In dieser Phase stellen wir sicher, dass die entwickelten Lösungen sowohl ambitioniert als auch realistisch umsetzbar sind.' },
  { name: 'Implementierung & Praxisbezug', text: 'In der Umsetzungsphase werden die identifizierten Bereiche gezielt optimiert. Wir entwickeln massgeschneiderte Lösungen in enger Zusammenarbeit mit einem interdisziplinären Team aus Ihren Mitarbeitenden. Dieser praxisnahe Austausch stellt sicher, dass die neuen Prozesse von allen Berufsgruppen mitgetragen und erfolgreich im Klinikalltag verankert werden.' },
  { name: 'Wirksamkeitsprüfung & Nachhaltigkeit', text: 'Auch nach der offiziellen Einführung der neuen Lösungen überprüfen wir deren Wirksamkeit regelmässig. Mit unseren bewährten Nachhaltigkeitskonzepten stellen wir sicher, dass die erzielten Verbesserungen dauerhaft bestehen bleiben und einen langfristigen positiven Effekt auf Ihre Klinikorganisation haben.' },
]

export const FAQ = [
  { q: 'Für wen arbeitet FrommCo?', a: 'Für Spitäler, Kliniken, Arztpraxen und Spitex in der Deutschschweiz sowie für öffentliche Verwaltungen. Geleitet wird FrommCo von André Fromm, Dipl. Informatiker, mit langjähriger Erfahrung als CIO und Senior Projektleiter im Gesundheitswesen.', link: 'Mehr über FrommCo', to: href('/warum-wir') },
  { q: 'Wie läuft ein Projekt ab?', a: 'In 29 Schritten und fünf Phasen: Commitment, Organisation, Pilot, Roll-out und Verankerung. Am Anfang stehen die ICT-Strategie, die Potenzialanalyse vor Ort und die Aufnahme von Systemen, Schnittstellen und Prozessen.', link: 'Ihr Weg mit FrommCo', to: href('/warum-wir') },
  { q: 'Was kostet der Einstieg?', a: 'Die erste Analyse Ihrer digitalen Infrastruktur und Potenziale ist kostenlos. Danach wissen Sie, wo sich ein Projekt lohnt.', link: 'Kostenlose Analyse anfragen', to: 'mailto:andre@frommco.com?subject=Kostenlose%20Analyse' },
  { q: 'Welche Systeme und Schnittstellen?', a: 'KIS, RIS, PACS, LIS, Abrechnung, Patientenportal und Telemedizin, verbunden über HL7, FHIR, DICOM und API.', link: 'Schnittstellenmonitor testen', to: href('/schnittstellenmonitor') },
  { q: 'Ist FrommCo an Hersteller gebunden?', a: 'Nein. FrommCo arbeitet als unabhängiger Dienstleister und erstellt Digitalisierungskonzepte, die zu Ihren Abläufen passen.', link: 'Warum FrommCo', to: href('/warum-wir') },
  { q: 'Wo hilft KI im Spital?', a: 'Zum Beispiel bei der Bildanalyse in der Radiologie, bei Notizen zur Videosprechstunde und beim Prüfen von Rechnungen.', link: 'Zum KI-Readiness-Check', to: href('/ki-check') },
]

type XY = [number, number]
export const NODES: Record<string, { at: XY, info: string, path?: string }> = {
  KIS: { at: [450, 190], path: '/patientenboard', info: 'Das KIS ist die Drehscheibe: alle Daten laufen hier zusammen.' },
  RIS: { at: [190, 69], path: '/radiologie', info: 'Das RIS steuert die Radiologie und liefert Aufträge an das PACS.' },
  PACS: { at: [142, 190], path: '/radiologie', info: 'Das PACS speichert Bilder (DICOM) und teilt sie mit KIS und KI.' },
  LIS: { at: [450, 47], path: '/labor', info: 'Das LIS meldet Laborwerte direkt in die Patientenakte.' },
  Portal: { at: [725, 69], info: 'Das Portal gibt Patientinnen und Patienten sicheren Zugang.' },
  'KI-Analyse': { at: [207, 322], path: '/radiologie', info: 'KI-Analyse liest Bilder aus dem PACS und liefert Hinweise zurück.' },
  Telemedizin: { at: [515, 333], path: '/telemedizin', info: 'Telemedizin bindet Konsultationen an Portal und Akte an.' },
  Abrechnung: { at: [757, 201], path: '/abrechnung', info: 'Die Abrechnung übernimmt Leistungen automatisch aus dem KIS.' },
}
export const EDGES: { a: string, b: string, via: string, f?: number }[] = [
  { a: 'KIS', b: 'RIS', via: 'HL7' }, { a: 'KIS', b: 'LIS', via: 'HL7' }, { a: 'KIS', b: 'Portal', via: 'FHIR' },
  { a: 'KIS', b: 'Abrechnung', via: 'API', f: 0.42 }, { a: 'KIS', b: 'KI-Analyse', via: 'FHIR' }, { a: 'KIS', b: 'Telemedizin', via: 'FHIR' },
  { a: 'RIS', b: 'PACS', via: 'DICOM' }, { a: 'PACS', b: 'KI-Analyse', via: 'DICOM' }, { a: 'Portal', b: 'Telemedizin', via: 'API', f: 0.3 },
]
