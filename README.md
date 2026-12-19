# Luis & Lilli – Kart-Abenteuer 🏁

Ein eigenes, kinderfreundliches 3D-Kart-Rennspiel für Luis und Lilli. Zielplattform: Android-Smartphones im Querformat, lokaler Zwei-Spieler-Modus mit geteiltem Bildschirm und eigenen Touch-Steuerungen.

## Entwicklungsstand

Dies ist der Projektstart. Als technische Basis dient **Turbo Kart Rally** von bridge-mind (Three.js, MIT-Lizenz). Die Basis wird schrittweise zu einem lokalen Zwei-Spieler-Spiel umgebaut. Die Originaldateien und der Lizenzhinweis bleiben erhalten.

## Geplante Spielfunktionen

- Zwei Spieler gleichzeitig auf einem Android-Smartphone (Split-Screen).
- Eigene Kamera und Touch-Steuerung pro Spieler.
- Luis: rotes Sportkart mit Fußball-/Rennsport-Anmutung.
- Lilli: rosa Einhorn-Kart mit Regenbogen-Details.
- Drei Runden, Startampel, KI-Gegner, Gegenstände und Zieleinlauf.
- Später austauschbare Fahrer-Modelle anhand von Fotos, die im Projekt bereitgestellt werden.

## Lokal starten

Die Anwendung nutzt native JavaScript-Module und Three.js über ein Import-Map-CDN. Im Projektordner einen statischen Server starten:

```bash
python3 -m http.server 8080
```

Dann `http://localhost:8080` öffnen. Für Android muss das Gerät die Seite über eine erreichbare lokale Netzwerkadresse öffnen.

## Herkunft und Lizenz

Technische Basis: [bridge-mind/turbo-kart-rally](https://github.com/bridge-mind/turbo-kart-rally), lizenziert unter MIT. Siehe [LICENSE](LICENSE). Alle Anpassungen für Luis & Lilli werden in diesem Repository entwickelt. Das Spiel ist ein eigenständiges Fanprojekt und nicht mit Nintendo verbunden.

## Lokaler Zwei-Spieler-Modus (in Entwicklung)

Die aktuelle Entwicklungsfassung startet ein Rennen mit Luis und Lilli als menschlichen Fahrern und sechs KI-Gegnern. Im Querformat wird die Ansicht links/rechts geteilt. Beide Spieler haben eigene Kameras und Touch-Tasten.

**Touch:** Links/Rechts zum Lenken, GAS zum Beschleunigen, ■ zum Bremsen, ↗ zum Driften, ★ für Gegenstände und Ⅱ oben mittig zum Pausieren. Die Tasten unterstützen Mehrfinger-Bedienung.

**Tastatur zum Testen:** Luis: Pfeiltasten oder WASD, Leertaste zum Driften, E für Gegenstand. Lilli: I/J/K/L zum Fahren, U zum Driften, O für Gegenstand.

Hinweis: Die Touch-Steuerung, Split-Screen-Ansicht und Pausenfunktion sind implementiert, aber noch nicht auf echten Android-Geräten getestet. Bediengefühl, Leistung und Darstellung müssen dort noch geprüft und abgestimmt werden.
