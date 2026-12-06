# Lern-Trainer

Startseite mit drei Kacheln:

- `einmaleins/` – 1×1 üben (Mal, Geteilt, Beides; Reihen 1–11)
- `verben/` – Unregelmässige Verben als Karteikarten (Präteritum, Perfekt, du-Form)
- `lernuebersicht/` – zeigt über alle Module, wie viel heute (und in den letzten 7 Tagen) geübt wurde
- `shared/lernlog.js` – gemeinsames Lernprotokoll (localStorage); jedes Modul meldet Antworten und Runden dorthin

Reine statische Seiten, kein Build nötig. Mit GitHub Pages (Branch `main`, Ordner `/`) direkt nutzbar.

Sicherung: In der Lernübersicht kann der gesamte Lernstand als Text gesichert und wieder eingespielt werden (`LernLog.exportAll` / `importAll`). Neue Module, die in localStorage speichern, brauchen dafür einen Schlüssel-Präfix in `shared/lernlog.js` (`PREFIXES`).
