# FrommCo: Nuxt-4-Prototyp

Lokaler Vergleich zur heutigen Wix-Seite. Enthalten sind Startseite, Patientenboard und ein Blogartikel.
Alle anderen Links führen zu www.frommco.com. Der Prototyp ist auf `noindex` gesetzt.

## Starten

Node.js 24 wird benötigt.

    npm install
    npm run dev        # Entwicklung, http://localhost:3000
    npm test           # Logik des Patientenboards
    npm run typecheck
    npm run generate   # statische Seiten nach .output/public
    npm run preview    # diese Seiten ansehen, http://localhost:3100

## Wo was liegt

| Was | Datei |
|---|---|
| Texte der Startseite, Menü, Demo-Links | `app/data/site.ts` |
| Blogartikel (Markdown) | `content/blog/` |
| Logik und Demodaten des Patientenboards | `app/utils/board.ts` |
| Oberfläche des Patientenboards | `app/components/PatientBoard.vue`, `Board*.vue` |
| Farben, hell und dunkel | `app/assets/css/main.css` |

Neuer Blogartikel: Markdown-Datei in `content/blog/` anlegen, der Dateiname wird zur Adresse `/post/<dateiname>`.
Ist der Artikel nirgends verlinkt, die Adresse in `nuxt.config.ts` unter `prerender.routes` ergänzen.

## Bewusst nicht enthalten

Kontaktformular, KI-Check, Chat, Terminbuchung, Sprachumschaltung, Cookie-Banner, übrige Seiten und Demos.
Vor einem Livegang: `noindex` in `nuxt.config.ts` entfernen und Weiterleitungen einrichten.

## Testseite

https://anfromm-ux.github.io/frommco-nuxt-prototyp/

Jede Änderung auf `main` baut und veröffentlicht die Seite automatisch (`.github/workflows/pages.yml`).
Text ändern: Datei in `content/blog/` auf GitHub öffnen, Stift-Symbol, speichern mit «Commit changes».
