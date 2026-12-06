# Änderungsbericht Design (DESIGN.md 1.1)

Stand: 06.12.2026, Branch `claude/festive-hypatia-ef59bh`, von der Lehrkraft am 06.12.2026 zur Veröffentlichung freigegeben.

## Umfang

Pilotseite: Modul `wendestellen-berechnen` (alle vier Abschnitte) mit Kursstart, Themenseite und „Wiederholen und Üben“. Weil die Tokens zentral in `src/styles/app.css` stehen, wirkt die Änderung auf alle Seiten und Module. Inhalte, Routen, Modul-IDs, Aufgabenprüfung und Graphfarben sind unverändert.

## Geänderte Dateien

- `src/styles/app.css`: Tokens nach DESIGN.md §2 (Farben, Abstände, Radien, Breiten). Die älteren Namen (`--akzent`, `--linie`, …) verweisen auf die neuen Tokens. Typografie (Fließtext 17/27, H1 32/40, H2 24/32, H3 18/26). Heller Kopf (64 px) und helle Seitenleiste mit aktiver Markierung (heller Primärhintergrund, Text, linker Marker). Inhalt zentriert, höchstens 1040 px, Einleitung höchstens 720 px. Außenabstände 32/24/16 px. Karten weiß mit 1-px-Kontur, ohne Schatten, Radius 12 bzw. 16 px. Primär-, Sekundär- und deaktivierter Knopf nach §5. Kontrollkonturen (Eingabefelder, Antwortkarten, Chips) mit `--color-control-border`. Rückmeldung mit Zeichen (✓, ✕) und Text, nicht nur Farbe. Hinweis in Info-Tönung, Merksatz und Lösungsschritt in Primär-Tönung. Beobachtung als klappbare Fläche mit eigenem Pfeil.
- `src/app/AppInhalt.tsx`: Unter 1200 px ist die Seitenleiste ein modaler Drawer hinter der beschrifteten Schaltfläche „Menü“: Fokus springt hinein, Tab bleibt im Drawer, Escape, „Schließen“ und Klick auf den Hintergrund schließen ihn, der Fokus kehrt zu „Menü“ zurück, die übrige Seite ist solange `inert`.
- `src/app/seiten/seiten.tsx`: In der Abschnittsfolge ist „Zurück“ eine Sekundärschaltfläche, „Weiter“ bleibt Primäraktion.
- `src/components/Aufgabe.tsx`, `src/components/Auswahlfrage.tsx`: Beschriftung „Antwort prüfen“ statt „Prüfen“, Klassen für das Ergebnis (richtig, teilweise, falsch).

## Begründete Abweichungen von den Startwerten

- Seitenleiste 272 statt 248 px: Lange Modultitel („1. Von der mittleren zur momentanen Änderungsrate“) brachen bei 248 px dreizeilig um.
- Graphfarben: Die Tokens `--graph-f`, `--graph-d1`, `--graph-d2` sind nicht übernommen. CLAUDE.md schreibt die Okabe-Ito-Palette und feste Zuordnungen (Sinus rot, Kosinus blau) vor, die Module und Tests darauf aufbauen.
- Inter wird nicht mitgeliefert, sondern genutzt, wenn sie auf dem Gerät installiert ist (sonst Systemschrift). Mitliefern hieße eine neue Abhängigkeit und eine deutlich größere Vorschaudatei.
- Lösungsschritte bleiben in der Primär-Tönung (Baustein `Hinweis` mit `merksatz`), DESIGN.md sieht für Beispiele eine neutrale Fläche vor. Das zu ändern, hieße alle Module anzufassen.
- „Menü“ statt „Kapitel“: Die Leiste enthält auch Kursstart und „Wiederholen und Üben“.

## Konflikt mit CLAUDE.md

CLAUDE.md (Abschnitt Design) beschreibt einen dunklen Navigationsbereich und nennt das Erscheinungsbild vom Oktober 2026 als abgenommen. Diese Überarbeitung ersetzt ihn auf Wunsch der Lehrkraft. Nach einer Freigabe wird der Abschnitt Design in CLAUDE.md und `docs/ENTWICKLUNG.md` angepasst. Die Regeln zur Seitenleiste (Themenbereich größte und fetteste Zeile, Module eingerückt an einer dünnen Linie, aufklappbare Gruppen) sind eingehalten.

## Prüfung

Siehe Übergabe im Chat (Tests, Kontraste, Breiten, Breitenprüfung aller Module vorher und nachher). Geprüft nur in Chromium (Playwright) in simulierten Fenstergrößen, nicht in Safari und nicht auf einem echten iPad.

## Prüfergebnisse

- `npm run check`-Bestandteile: Typprüfung ohne Fehler, 125 Testdateien mit 2631 Tests grün. `npm run build` ohne Fehler.
- Kontraste (WCAG 2.2 AA) für alle verwendeten Farbpaare nachgerechnet, alle bestanden (Kontrollkontur 3,87:1, Weiß auf Primär 6,26:1).
- Pilotseite bei 320, 390, 768, 1024, 1180, 1199, 1200 und 1440 px: keine Überbreite, Seitenleiste ab 1200 px fest, darunter Drawer, keine Bedienelemente unter 44 px Höhe, keine Konsolenfehler.
- Drawer: Fokus beim Öffnen auf „Schließen“, Escape schließt, Fokus kehrt zu „Menü“ zurück.
- Breitenprüfung aller 276 Modulseiten (alle Hilfen, Lösungswege und Beobachtungen aufgeklappt) bei 320 und 360 px, alter gegen neuen Stand: überbreite Formeln 138 → 101 (320 px) und 80 → 52 (360 px), keine Seite mit mehr überbreiten Formeln als vorher. Überbreite Seiten: vorher `aenderungsraten/ueberpruefen` und `uebungsaufgaben-geraden/problemloesen`, nachher nur noch `uebungsaufgaben-geraden/problemloesen` (bekannt). Der Titel von `modellierungsaufgaben` war mit der neuen Überschriftgröße zu breit und wird jetzt silbengerecht getrennt.

## Offen

- Safari auf dem iPad und Textvergrößerung auf 200 % nicht geprüft.
- „Schritt x von y“ als Positionsanzeige nicht ergänzt, die Abschnittsleiste zeigt die Position bereits.
- `grafisches-differenzieren` (Skizzenaufgabe) hat einen eigenen Knopf „Prüfen“ im Modulinhalt, der nicht umbenannt wurde.
