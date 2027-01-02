# Pilz-App

Web-App zum Sammeln, Abhaken und Festhalten von Pilzfunden. Erster Entwurf mit 100 Arten.

**Wichtig:** Die App dient nicht der Bestimmung von Pilzen und gibt nichts zum Essen frei. Lass Pilze vor dem Essen von Pilzsachverständigen prüfen.

- `index.html`: Oberfläche und Logik
- `pilze.js`: Artenliste mit Merkmalen, Saison, Doppelgängern und Zeichnungen
- `leaflet/`: Kartenbibliothek Leaflet 1.9.4 (BSD-Lizenz)
- `sw.js`: Nutzung ohne Empfang. `VERSION` bei jeder Änderung erhöhen.

Funde, Fotos und Standorte bleiben im Speicher des Geräts und werden nicht übertragen. Die Fundkarte lädt Kartenbilder von OpenStreetMap, dabei sieht der Kartendienst den angezeigten Ausschnitt.

Zum lokalen Testen: `python3 -m http.server` und `http://localhost:8000` öffnen.

Die Angaben zu den Arten stammen überwiegend aus der deutschsprachigen Wikipedia und sind nicht fachlich geprüft. Schriften: Figtree und Young Serif, Lizenzen in `fonts/`.
