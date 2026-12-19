# Luis & Lillie – Kart-Abenteuer 🏁

Ein eigenes, kinderfreundliches 3D-Kart-Rennspiel für Luis und Lillie. Zielplattform: Android-Smartphones im Querformat, lokaler Zwei-Spieler-Modus mit geteiltem Bildschirm und eigenen Touch-Steuerungen.

## Entwicklungsstand

Die technische Basis ist **Turbo Kart Rally** von bridge-mind (Three.js, MIT-Lizenz). Der lokale Zwei-Spieler-Modus mit getrennten Kameras, Touch-Steuerungen und Pausefunktion ist integriert. Menü, Rennanzeige und zentrale Hinweise sind auf Deutsch angepasst. Die Originaldateien und der Lizenzhinweis bleiben erhalten.

**Noch offen:** vollständiger Gerätetest auf Android, Feinschliff der Fahrphysik und Bedienung, Performance-Prüfung sowie spätere Fahrermodelle anhand bereitgestellter Fotos.

## Geplante Spielfunktionen

- Zwei Spieler gleichzeitig auf einem Android-Smartphone (Split-Screen).
- Eigene Kamera und Touch-Steuerung pro Spieler.
- Luis: rotes Sportkart mit Fußball-/Rennsport-Anmutung.
- Lillie: rosa Einhorn-Kart mit Regenbogen-Details.
- Drei Runden, gemeinsame Startampel, KI-Gegner, Gegenstände und Zieleinlauf.
- Getrennte Live-Anzeigen für Runde, Platzierung, Geschwindigkeit und Rennzeit.
- Später austauschbare Fahrer-Modelle anhand von Fotos, die im Projekt bereitgestellt werden.

## Lokal starten

Die Anwendung nutzt native JavaScript-Module und Three.js über ein Import-Map-CDN. Im Projektordner einen statischen Server starten:

```bash
python3 -m http.server 8080
```

Dann `http://localhost:8080` öffnen. Für Android muss das Gerät die Seite über eine erreichbare lokale Netzwerkadresse öffnen.

## Herkunft und Lizenz

Technische Basis: [bridge-mind/turbo-kart-rally](https://github.com/bridge-mind/turbo-kart-rally), lizenziert unter MIT. Siehe [LICENSE](LICENSE). Alle Anpassungen für Luis & Lillie werden in diesem Repository entwickelt. Das Spiel ist ein eigenständiges Fanprojekt und nicht mit Nintendo verbunden.

## Lokaler Zwei-Spieler-Modus

Die aktuelle Entwicklungsfassung startet ein Rennen mit Luis und Lillie als menschlichen Fahrern und sechs KI-Gegnern. Im Querformat wird die Ansicht links/rechts geteilt. Beide Spieler haben eigene Kameras und Touch-Tasten. Eine gemeinsame Startanzeige zählt 3–2–1–LOS herunter; die Statusleisten zeigen Runde, Platz, Geschwindigkeit und Rennzeit.

**Touch:** Links/Rechts zum Lenken, GAS zum Beschleunigen, ■ zum Bremsen, ↗ zum Driften, ★ für Gegenstände und Ⅱ oben mittig zum Pausieren. Die Tasten unterstützen Mehrfinger-Bedienung.

**Tastatur zum Testen:** Luis: Pfeiltasten oder WASD, Leertaste zum Driften, E für Gegenstand. Lillie: I/J/K/L zum Fahren, U zum Driften, O für Gegenstand.

**Teststatus:** Touch-Steuerung, Split-Screen-Ansicht und Pausenfunktion sind im Code implementiert. Ein echter Android-Gerätetest wurde noch nicht durchgeführt. Bediengefühl, Leistung und Darstellung müssen dort noch geprüft und abgestimmt werden.
