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
