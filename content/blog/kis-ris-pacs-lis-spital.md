---
title: "KIS, RIS, PACS und LIS: Die Systeme im Spital einfach erklärt"
seoTitle: "KIS, RIS, PACS, LIS: Systeme im Spital erklärt"
description: "Was machen KIS, RIS, PACS und LIS, und wie tauschen sie Daten aus? HL7, FHIR und DICOM verständlich erklärt, mit Demos zum Ausprobieren."
author: André Fromm
published: "2025-10-08T07:32:34.621Z"
updated: "2026-12-22T10:51:03.694Z"
---

Wer neu in einem Spital anfängt, hört in der ersten Woche mehr Abkürzungen als Namen. KIS, RIS, PACS und LIS gehören zu den wichtigsten. Dahinter stecken vier Systeme, die zusammenarbeiten müssen, damit ein Befund zur richtigen Zeit bei der richtigen Person ankommt. Hier erfahren Sie, wer wofür zuständig ist und wie die Daten fliessen.

## Das Wichtigste in Kürze

- **KIS:** die zentrale Krankengeschichte und Verwaltung der Fälle
- **RIS:** Planung und Befunde der Radiologie
- **PACS:** Archiv und Anzeige der Bilder
- **LIS:** Proben, Messwerte und Freigaben im Labor
- **HL7, FHIR und DICOM:** die Sprachen, in denen diese Systeme miteinander reden

## Was ist ein KIS?

Beim Klinikinformationssystem läuft alles zusammen: Patientendaten, Aufenthalte, Verordnungen, Berichte. Wer eine Blutprobe oder ein Röntgenbild braucht, gibt den Auftrag hier auf, und das Ergebnis kommt auch hierher zurück. Wie das auf der Station aussehen kann, zeigt unser [Patientenboard](/patientenboard).

## Was ist der Unterschied zwischen RIS und PACS?

Das RIS organisiert die Arbeit in der Radiologie, also Termine, Untersuchungen, Befunde und Leistungen. Das PACS kümmert sich um die Bilder: Es speichert sie und zeigt sie an. Das eine geht nicht ohne das andere. Ein Befund ohne Bild ist unvollständig, und ein Bild, das niemand der richtigen Person zuordnen kann, ist sogar gefährlich. Den Weg vom Bild zum Befund können Sie im [Radiologie-Viewer](https://www.frommco.com/radiologie) selbst ausprobieren.

## Was macht ein LIS?

Das Laborinformationssystem begleitet eine Probe vom Eingang bis zur Freigabe. Es übernimmt die Messwerte der Geräte, hebt kritische Werte hervor und schickt den Befund an das KIS. Die einzelnen Stationen zeigt die [Labor-Demo](https://www.frommco.com/labor).

## HL7, FHIR und DICOM: Wer spricht was?

- **HL7 v2** ist der verbreitete Standard für Meldungen zwischen Systemen, zum Beispiel Eintritte, Aufträge und Laborwerte.
- **FHIR** ist der neuere HL7-Standard. Er nutzt Webtechnik und eignet sich gut für Apps, Portale und einzelne Abfragen.
- **DICOM** ist der Standard für medizinische Bilder und ihre Übertragung.

Wird FHIR das alte HL7 v2 ersetzen? Nicht von heute auf morgen. In den meisten Spitälern laufen beide nebeneinander, und das wird noch eine Weile so bleiben.

## Ein Beispiel: Röntgen auf der Notfallstation

Eine Patientin ist gestürzt, das Handgelenk schmerzt. Was passiert im Hintergrund?

1. Die Notfallstation verordnet im KIS ein Röntgenbild.
2. Der Auftrag geht per HL7 an das RIS.
3. Das Röntgengerät holt sich die Patientendaten aus der Arbeitsliste. Niemand muss sie abtippen.
4. Die Bilder gehen per DICOM an das PACS.
5. Die Radiologie schreibt den Befund im RIS.
6. Der Befund kommt per HL7 zurück ins KIS, mit Verweis auf die Bilder.

Fällt eine dieser Verbindungen aus, merkt man es oft erst, wenn jemand auf den Befund wartet. Deshalb gehören Schnittstellen überwacht. Wie das geht, sehen Sie im [Schnittstellenmonitor](https://www.frommco.com/schnittstellenmonitor).

## Worauf Spitäler bei neuen Systemen achten sollten

- Prüfen Sie die Schnittstellen vor dem Kauf und halten Sie sie im Vertrag fest.
- Verlangen Sie offene Standards statt Einzellösungen.
- Klären Sie, welches System bei welchen Daten das letzte Wort hat.
- Legen Sie fest, wer eine Störung bemerkt und wer sie behebt.
- Regeln Sie den Datenexport, lange bevor ein Wechsel ansteht.

Wie daraus ein Plan wird, lesen Sie im [Leitfaden zur ICT-Strategie im Spital](https://www.frommco.com/post/spital-ict-strategie-planen-leitfaden-f%C3%BCr-eine-zukunftssichere-digitalisierung).

## Häufige Fragen

### Braucht jedes Spital alle vier Systeme?

Nein. Kleinere Häuser beziehen Labor oder Radiologie oft von Partnern. Die Schnittstellen brauchen sie trotzdem.

### Ist FHIR besser als HL7 v2?

Für neue Anbindungen ist FHIR oft einfacher. Läuft eine HL7-Verbindung seit Jahren zuverlässig, gibt es wenig Grund, sie vorschnell zu ersetzen.

### Was ist ein Kommunikationsserver?

Eine Vermittlungsstelle zwischen den Systemen. Er nimmt Meldungen an, übersetzt sie und leitet sie weiter. Ein bekanntes Beispiel ist Mirth Connect. Falls Sie es einsetzen: Seit der Version 4.6 vom Frühling 2025 ist es [nicht mehr Open Source](https://www.nextgen.com/blog/industry-news/a-new-era-for-mirth-connect-by-nextgen-healthcare), sondern braucht eine kommerzielle Lizenz. Wer noch eine ältere, freie Version betreibt, sollte klären, wie es damit weitergeht.

## So unterstützt Sie FrommCo

Wir nehmen Ihre Systeme und Schnittstellen auf, zeigen Ihnen die Lücken und begleiten Auswahl und Einführung, ohne an einen Hersteller gebunden zu sein. Die erste Analyse ist kostenlos: [Schreiben Sie uns](mailto:andre@frommco.com).
