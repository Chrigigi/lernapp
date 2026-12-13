# Lern-Trainer

Startseite mit Kacheln (je nach gewählter Klasse):

- `einmaleins/` – 1×1 üben (Mal, Geteilt, Beides; Reihen 1–11)
- `verben/` – Unregelmässige Verben als Karteikarten (Präteritum, Perfekt, du-Form)
- `deutsch/` – Gruppenkachel «Deutsch» mit den Verb-Kacheln (Gruppen: `GROUPS` und `group` in `shared/tiles.js`)
- `verben-markieren/` – Verben in kurzen Texten markieren und Präsens/Präteritum bestimmen (10 Texte pro Runde, bereits gesehene Texte kommen erst wieder, wenn alle durch sind; Texte stehen als `wort@p` / `wort@t` im Code)
- `konjugation/` – Verben konjugieren (Präsens/Präteritum, alle Verbarten): eine Form ist vorgegeben, die anderen 6 werden geschrieben (4 Verben pro Runde, max. 6 Punkte pro Verb, ½ Punkt bei kleinem Schreibfehler)
- `formen-koerper/` – Geometrie: Formen und Körper, Ecken/Kanten/Flächen, richtig/falsch, Schreibmodus mit halben Punkten, Note nach der Runde
- `einstellungen/` – Kacheln pro Klasse (1–9) ein-/ausblenden
- `shared/tiles.js` – Kachel-Register und Klassen-Konfiguration (`lern_cfg_v1`). Neues Modul = ein Eintrag in `TILES` mit Vorschlag `klassen`; die Einstellungen speichern pro Kachel die eingeschalteten Klassen (`sel`)
- `lernuebersicht/` – zeigt über alle Module, wie viel heute (und in den letzten 7 Tagen) geübt wurde
- `shared/lernlog.js` – gemeinsames Lernprotokoll (localStorage); jedes Modul meldet Antworten und Runden dorthin

Reine statische Seiten, kein Build nötig. Mit GitHub Pages (Branch `main`, Ordner `/`) direkt nutzbar.

Sicherung: In der Lernübersicht kann der gesamte Lernstand als Text gesichert und wieder eingespielt werden (`LernLog.exportAll` / `importAll`). Neue Module, die in localStorage speichern, brauchen dafür einen Schlüssel-Präfix in `shared/lernlog.js` (`PREFIXES`).
