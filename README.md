# Hang & Pull – Dead Hang, Deep Squat, Reiterstand, Bear Plank & Klimmzüge (PWA)

Offline-Web-App für Android (getestet ausgelegt auf Pixel 7a / Chrome). Keine APK, kein Konto, keine Cloud.

## Funktionen
- **Halten (Dead Hang, Deep Squat, Shaolin-Reiterstand, Bear Plank):** Übung oben wählen. Countdown, Stoppuhr (Zehntelsekunden), optionales Ziel mit Ton + Vibration, Piep alle 10 s, Bestzeit je Übung und Variante, Stopp per Sprachbefehl („Stopp“). Bildschirm bleibt während des Timers an.
- **Klimmzüge:** großer +/− Zähler, Varianten (Ober-/Untergriff, neutral, negativ, Band, Zusatzgewicht + kg), Satz speichern, automatische Pausen-Uhr mit Signal.
- **Trainingsplan (adaptiv):** Trainingstage, Tempo (vorsichtig/normal/ehrgeizig), je Übung an/aus, Variante, Sätze, Startziel. Ziele steigen nach geschafften Einheiten (schneller bei regelmäßigem Training), Steigerung pausiert bei nachlassendem Training, Ziele sinken nach Pausen (ab 7/14/28 Tagen −10/20/30 %) und nach 2× deutlichem Verfehlen (−10 %). „Los“ springt direkt zur Übung mit Planziel.
- **Verlauf:** Diagramme (beste Zeit je Halteübung / Klimmzüge pro Tag), Wochenübersicht, alle Einträge mit Löschen.
- **Daten:** IndexedDB auf dem Handy (übersteht Updates), Export JSON/CSV, Import JSON.

## Installation
1. `icon-192.png` und `icon-512.png` über **Add file → Upload files** in dieses Repository hochladen (falls noch nicht vorhanden).
2. **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → **Save**.
3. Nach 1–2 Minuten in Chrome auf dem Handy öffnen: https://meisenreich.github.io/fitness/
4. Menü ⋮ → **App installieren**, dann einmal vom Startbildschirm starten – ab dann offline.

## Updates
Neue Dateien committen und in `sw.js` die Cache-Version (`hangpull-vN`) erhöhen. App auf dem Handy zweimal öffnen/schließen. Daten bleiben erhalten.

## Prüfliste
- Chrome bietet „App installieren“ an (alternativ am PC: DevTools → Lighthouse/Application → Manifest ohne Fehler).
- Flugmodus an → App öffnen → funktioniert.
- Hang starten → Bildschirm geht nicht aus; Ziel 5 s eingeben → Ton + Vibration kommen.
- Satz speichern → Pausen-Uhr läuft, Signal am Ende.
- Update-Test: ein paar Einträge anlegen → Cache-Version erhöhen, hochladen → App neu öffnen → Einträge noch da.
- Export JSON einmal ausprobieren und die Datei z. B. in Google Drive ablegen.

## Hinweise
- **Ton:** Medienlautstärke muss an sein (nicht nur Klingelton).
- **Daten nicht löschen:** „Websitedaten löschen“ für die github.io-Adresse oder App deinstallieren entfernt die Einträge → vorher exportieren.
- Der Pausen-Timer piept nur, solange die App im Vordergrund ist (Bildschirm bleibt dafür an).
