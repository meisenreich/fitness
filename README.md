# Hang & Pull – Trainings-Tracker (PWA)

Offline-Web-App für Android (ausgelegt auf Pixel 7a / Chrome) für Dead Hang, Deep Squat, Shaolin-Reiterstand, Bear Plank, Schulterbrücke und Klimmzüge. Keine APK, kein Konto, keine Cloud – alle Daten bleiben auf dem Handy.

**App:** https://meisenreich.github.io/fitness/ · aktuelle Version: **v18**

## Funktionen

### Halten (Dead Hang, Deep Squat, Reiterstand, Bear Plank, Schulterbrücke)
- Übung oben wählen (Hang | Squat | Reiter | Bear | Brücke), Variante je Übung.
- Countdown, Stoppuhr mit Zehntelsekunden, optionales Ziel.
- **Zwischensignale** als Ansage („zwanzig“), Zähltöne (lang = 1 Min., kurz = 10 s, tief = 5 s; auch als Vibration), einfacher Piep oder aus. Abstand 5–30 s, gehaltene Zeit oder Restzeit. Die Ansage kommt aus Aufnahmen in `ansage-2.ogg` und läuft offline und zusammen mit dem Sprach-Stopp.
- **Zielsignal:** eigene Dreitonfolge + Vibration, einmal oder alle 5 s; die Zeit wird grün. Danach zählen die Signale die Zeit über dem Ziel („Ziel plus zehn“).
- Alles unter Einst. → Signale beim Halten, mit „Probe hören“.
- **Stopp per Sprachbefehl** („Stopp“, „Halt“, „Fertig“, „Ende“, „Schluss“; im Countdown auch „Abbrechen“). Gespeichert wird der Moment, in dem du zu sprechen beginnst. Unter der Zeit steht, ob das Mikrofon zuhört oder warum nicht. Braucht Internet.
- **Pause zwischen Sätzen:** automatisch 2× Haltezeit (60–180 s) oder fester Wert; 0 = aus. Signal am Ende, Antippen überspringt. Es läuft immer nur eine Pause: Beginnt bei einer anderen Übung ein neuer Satz, endet die alte.
- Bestzeit je Übung und Variante. Bildschirm bleibt während Timer und Pause an.

### Klimmzüge
- Großer +/− Zähler, Varianten (Ober-/Untergriff, neutral, negativ, Band, Zusatzgewicht + kg).
- Satz speichern, automatische Pausen-Uhr mit Signal.

### Trainingsplan (adaptiv)
- Einstellbar: Trainingstage, Tempo (vorsichtig/normal/ehrgeizig), je Übung an/aus, Variante, Sätze, Startziel. Ziele jederzeit manuell änderbar.
- **Steigerung:** nach 3/2/1 geschafften Einheiten (je nach Tempo). Halten +10 % (mind. +5 s), Klimmzüge +1 Wdh. in einem Satz (3×3 → 4+3+3 → 4+4+3 → 3×4; nach 12 Wdh. in allen Sätzen ein Satz mehr, zurück auf 8). Klar übertroffen (+15 % bzw. +2 Wdh. je Satz) zählt doppelt. Nicht geschafft: Ziel bleibt.
- **Regelmäßig** (≥ 80 % der Plantage in 14 Tagen): Klimmzüge steigen eine Einheit früher, Halteübungen nicht.
- **Nachlassend** (< 50 %): Steigerung pausiert.
- **Pausen:** ab 7/14/28 Tagen Ziel −10/20/30 %. Zweimal deutlich verfehlt (< 80 %): −10 % (Klimmzüge mind. eine Wdh. weniger).
- **Schulterbrücke:** kommt beim Update auf v15 automatisch mit 2×30 s in einen laufenden Plan (abschaltbar). Ab 60 s schlägt der Plan die einbeinige Variante vor.
- Satzanzeige: ● Ziel erreicht · ◐ Satz gemacht, Ziel verfehlt · ○ offen.
- „Los“ springt direkt zur Übung mit Planziel. Status (Regelmäßigkeit, letztes Training) und Liste der letzten Anpassungen mit Grund.

### Aufwärmen
- Karte oben im Reiter „Plan“: vier Schritte zum Abhaken (4–5 Min.), einmal für das ganze Training. Klappt zu, wenn alles erledigt ist; am nächsten Tag beginnt sie neu.
- Zählt nicht als Trainingssatz. Ohne Klimmzüge im Plan entfallen die Schulterblatt-Klimmzüge.
- Klimmzüge stehen im Plan vor dem Dead Hang, damit der Griff frisch ist.

### Trainingserinnerungen
- Benachrichtigung an Plantagen ohne Training und nach X Tagen ohne Training (einstellbar, Standard 3).
- Höchstens eine pro Tag, keine zwischen 21 und 8 Uhr, nicht wenn heute schon trainiert.
- Chrome weckt die App selbst (höchstens etwa zweimal täglich, abhängig von der Nutzung) – die Uhrzeit ist nicht planbar. Nur in der installierten App. „Jetzt prüfen & testen“ zeigt sofort, ob es funktioniert.

### Verlauf
- Diagramm je Halteübung (beste Zeit pro Tag) und Klimmzüge (gesamt pro Tag), Wochenübersicht, alle Einträge mit Löschen.

### Daten & Sicherung
- Speicherung in IndexedDB auf dem Handy (übersteht App-Updates).
- **Automatische Sicherung:** nach jeder Änderung wird `hangpull-sicherung.json` (Einträge, Plan, Einstellungen) in einen freigegebenen Ordner geschrieben. Bei leerer App wird die Wiederherstellung angeboten. Eine leere App überschreibt nie eine gefüllte Sicherung.
- Manuell: Export JSON/CSV, Import JSON.

## Installation
1. **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → **Save** (Repository muss öffentlich sein).
2. Nach 1–2 Minuten in Chrome auf dem Handy öffnen: https://meisenreich.github.io/fitness/
3. Menü ⋮ → **App installieren**, dann vom Startbildschirm starten – ab dann offline.
4. **Sicherung einrichten:** Einst. → Automatische Sicherung → **Sicherungsordner wählen** → in „Downloads“ einen Ordner `HangPull` anlegen und wählen (den Download-Ordner selbst lässt Android nicht zu).
5. Optional: Einst. → Trainingserinnerungen einschalten; in den Android-Akkueinstellungen Chrome auf „Nicht eingeschränkt“ setzen.

## Daten wiederherstellen
App öffnen → Hinweis „Keine Trainingsdaten auf diesem Gerät“ → **Aus Sicherung laden** → Ordner `HangPull` wählen. Alternativ: Einst. → **Aus Sicherung laden** oder Import JSON.

Fragt die App nach einem Neustart nach „Sicherung freigeben“: einmal tippen – bis dahin wird nicht gesichert.

## Updates
Neue Dateien committen und dieselbe neue Nummer an drei Stellen eintragen: `CACHE` in `sw.js` (`hangpull-vN`), `APP_VERSION` in `index.html` und oben in dieser Datei. App auf dem Handy zweimal öffnen/schließen. Daten bleiben erhalten.

## Dateien
| Datei | Inhalt |
|---|---|
| `index.html` | gesamte App (Oberfläche, Logik, Speicherung) |
| `sw.js` | Service Worker: Offline-Cache, Trainingserinnerungen |
| `ansage-2.ogg` | gesprochene Ansagen, erzeugt mit [Supertonic 3](https://github.com/supertone-inc/supertonic) (Modell unter OpenRAIL-M); Schnittmarken in `index.html` (`CLIPS`) |
| `manifest.webmanifest` | App-Name, Symbole, Darstellung |
| `icon.svg`, `icon-192.png`, `icon-512.png` | App-Symbole |

## Prüfliste
- Chrome bietet „App installieren“ an.
- Flugmodus an → App öffnen → funktioniert (außer Sprach-Stopp).
- Hang starten → Bildschirm geht nicht aus; Ziel 5 s → Dreitonfolge + Vibration, Ansage „Ziel erreicht“, Zeit wird grün.
- Flugmodus an → Einst. → „Probe hören“ → Ansage.
- Sprach-Stopp an, Hang starten → nach einer Ansage „Stopp“ sagen → Zeit wird gespeichert.
- Satz speichern → Pause läuft, Signal am Ende; Satzpunkte im Plan aktualisiert.
- Einst. → „Letzte Sicherung“ zeigt die aktuelle Uhrzeit; Datei liegt in `Downloads/HangPull`.
- Erinnerungen: „Jetzt prüfen & testen“ → Benachrichtigung erscheint.

## Hinweise
- **Ton:** Medienlautstärke muss an sein (nicht nur Klingelton).
- **Websitedaten löschen / App deinstallieren** entfernt die Daten auf dem Handy – die Sicherungsdatei bleibt erhalten.
- Die Daten gehören zur Adresse `meisenreich.github.io`. Unter einer anderen Adresse (z. B. localhost) startet die App leer.
- Timer- und Pausensignale kommen nur, solange die App im Vordergrund ist.
