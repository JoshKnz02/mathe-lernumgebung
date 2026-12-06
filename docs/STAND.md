# Stand und offene Punkte

Zu Sitzungsbeginn lesen. Wird bei jeder Freigabe aktualisiert (Datum, Modulzahl, nächster Schritt, offene Punkte).

## Stand (14.11.2026)

- Kurs `abitur-2027` (Basiskurs) hat 65 Module, `abitur-2028` sechs. Letzter Lauf „Veröffentlichen“: 92 (Modul `flaechen-volumen`), grün. Danach freigegeben: `uebungsaufgaben-ebenen` (14.11.2026, Lauf noch abzufragen).
- Vektorgeometrie: Unterbereich Vektoren 8, Geraden 7, Ebenen 10 Module freigegeben (zuletzt `problemloesen-vektorgeometrie`, 15.11.2026, Lauf noch abzufragen) (zuletzt `flaechen-volumen`, Lauf 92, und `uebungsaufgaben-ebenen`). Plan und Zuschnitt: `docs/themen/vektorgeometrie.md`, `geraden.md`, `ebenen.md`.
- Dokumentation seit 14.11.2026 gegliedert: `CLAUDE.md` (allgemeine Regeln, wird immer geladen), `docs/FACHREGELN.md` (Regeln je Themenbereich), `docs/ARBEITSWEISE.md` (Prüfung, Skripte), `docs/ENTWICKLUNG.md` (Technik, Tests, Daten), `docs/themen/*.md` (Modulhistorie), `docs/archiv.md` (überholt).
- Hinweis zu „Live-Prüfung steht aus“: Es gilt für alle zuletzt freigegebenen Module, bis die Lehrkraft sie bestätigt (früher in jeder Überschrift vermerkt).

- Design-Politur (15.11.2026, `entwurf/design-politur`, auf Wunsch der Lehrkraft freigegeben): Seitenleiste am Desktop fest, kompaktes Vorschau-Band am Handy, seitwärts scrollende Abschnitts-Tabs, Ladeplatzhalter mit Höhe, Druckfeedback und weiche Übergänge, `text-wrap`, Tabellenziffern, `theme-color`. Veröffentlicht mit Commit 8d0ea94, Lauf „Veröffentlichen“ Nr. 97 (https://github.com/JoshKnz02/mathe-lernumgebung/actions/runs/43728073674): bauen und veroeffentlichen completed und success. Live-Prüfung der Lehrkraft steht aus.

- Analyse gegen den Bildungsplan (16.11.2026): `docs/ANALYSE-BILDUNGSPLAN.md` mit Befunden V1 bis V13, Umsetzbarkeit (Abschnitt 9) und Stand der Umsetzung (Abschnitt 10). Wirtschaftsgymnasium, Matrizeneinheit ist BPE 19. Stochastik und Matrizen folgen nach dem Unterricht.
- V1 Fehlerbilder (freigegeben 16.11.2026, Lauf noch abzufragen): Baustein `Aufgabe` mit optionalen Fehlerbildern (`fehlerbilder` am Feld, Kurzform `fb` in `modulhilfen.ts`, Suche in `eingabe.ts`), Pilot in `tangenten` (22 Fehlerbilder) und `flaeche-kurve-x-achse` (12). Test `tests/fehlerbilder.test.tsx`. Live-Prüfung der Lehrkraft steht aus. Weitere Schritte: Abschnitt 10 in `docs/ANALYSE-BILDUNGSPLAN.md`.

- `entwurf/kurs-abschnitte` (25.11.2026, von der Lehrkraft zur Veröffentlichung freigegeben): Kurse können je Modul Abschnitte auswählen (Feld `abschnitte`) und „Wiederholen und Üben“ ausblenden (Feld `ohneWiederholen`). Neuer Kurs `umkehrfunktion-j1` zeigt vom Modul `umkehrfunktion` nur Überprüfen und Zusammenfassung. Lauf noch abzufragen; Browserprüfung nur bei 375 und 1100 px (die zweite Änderung nur am Desktop).

- Entwürfe `extremstellen-berechnen` und `wendestellen-berechnen` (02.12.2026, freigegeben, im Basiskurs nach `kurvendiskussion`, Lauf noch abzufragen): Details und offene Punkte in `docs/themen/differentialrechnung.md`. `npm run check` grün (125 Dateien, 2630 Tests), Browserprüfung bei 320, 360, 390, 768 und 1100 px, Vorschau als ZIP an die Lehrkraft.

- `entwurf/kurs-wendestellen-j1` (02.12.2026, freigegeben, Lauf noch abzufragen): Neuer Kurs `wendestellen-j1` nur mit dem Modul `wendestellen-berechnen` (alle vier Abschnitte, ohne „Wiederholen und Üben“), für das Arbeitsblatt Wendepunkte der Vertretungsstunde J1. Tests in `tests/build.test.ts` und `tests/veroeffentlichung.test.tsx`. `npm run check` grün (125 Dateien, 2631 Tests), `npm run build` ohne Fehler, Browserprüfung der Kursseiten (Kursstart, Themenseite, Modul und alle vier Abschnitte) bei 320 und 1100 px: Seite nicht breiter als das Fenster, keine Formel- oder Konsolenfehler, kein Link in einen anderen Kurs, kein „Wiederholen und Üben“. Nur 320 und 1100 px geprüft (auf Wunsch der Lehrkraft), nicht 360, 390 und 768 px. Vorschau als ZIP an die Lehrkraft.
- Design nach DESIGN.md 1.1 (06.12.2026, Branch `claude/festive-hypatia-ef59bh`, freigegeben): Tokens, helle Seitenleiste, Drawer unter 1200 px, Rückmeldung mit Zeichen und Text, „Antwort prüfen“. Bericht und Prüfergebnisse in `docs/DESIGN-BERICHT.md`. Veröffentlicht mit Commit f859613, Lauf „Veröffentlichen“ Nr. 104 (https://github.com/JoshKnz02/mathe-lernumgebung/actions/runs/47700288531): bauen und veroeffentlichen completed und success. Live-Prüfung der Lehrkraft (auch Safari auf dem iPad) steht aus.

## Nächste Schritte


1. **Gemeinsame Ich-Kann-Liste Vektorgeometrie** (freigegeben 15.11.2026, Lauf noch abzufragen; Details in `docs/themen/vektorgeometrie.md`) (immer zuletzt, ohne Unterbereich, Abschnitte nach den drei Unterbereichen). Nach dem Bildungsplan ergänzte Aussagen kennzeichnen: Orthogonalität von Gerade und Ebene, Angeben von Geraden und Ebenen mit gegebener Lage, Achsenabschnittsform, Spurpunkte und Spurgeraden einer Ebene, Spiegelung an einer Ebene, Abstand paralleler Ebenen, Flächeninhalt über das Kreuzprodukt und Spatprodukt (Vertiefung).

## Offen bei der Lehrkraft

- Live-Prüfung der Läufe 89 bis 92 und des Moduls `uebungsaufgaben-ebenen` (Link zur Seite mathe-aufgaben.com, Vektorzeilen bei 320 px), besonders der Link zur Musterprüfungsseite des Landes (nur über die Suche gefunden), die Vektorzeilen der Lösungsschritte bei 320 px und das Pyramidenlabor. Außerdem der älteren Module (LGS, Vektoren, Geraden, Ebenen).
- Entwurfsbranches in GitHub löschen: alle `entwurf/…` der freigegebenen Module (zuletzt `entwurf/uebungsaufgaben-ebenen`, `entwurf/flaechen-volumen`, `entwurf/abstaende-ebenen`, `entwurf/regeln-alle-module`, `entwurf/bildtexte-oben`, `entwurf/gerade-und-ebene`, `entwurf/zwei-ebenen`). Der alte Entwurf Extremwertaufgaben auf `entwicklung/grundgeruest` (`89c983f`, nicht in `main`): kann er weg?
- Entscheidung: eigenes Modul zu Aussage 2 der LGS-Liste (nichtlineare Systeme)?
- Entscheidung: Raumbilder der älteren Module in der räumlichen Ansicht auf überlappende Beschriftungen nachsehen (in `abstaende-ebenen` überlappen vereinzelt Beschriftungen und Linien, nicht automatisch geprüft).
- Befunde der Übungsmodule im Abiturstil bei 320 px (7 Befunde, schon vor dem 13.11.2026 auf `main`), Zeitpunkt für die Browserprüfung am echten Handy.
- Ältere Entscheidungen (Stand 25.10.2026, `docs/themen/funktionen.md`): Ergänzungen Nr. 14 bis 17 der Ich-Kann-Liste Trigonometrie behalten oder streichen, Kurs `abitur-2028` weiter öffentlich oder `"nurVorschau": true`, Nutzungsrechte der GeoGebra-Links (`uzuzct74`, `q4tb33k6`), kurzer Abschnitt zur Symmetrie allgemeiner Schaubilder (Nr. 8) in Modul 3, nicht nachgebaut aus Arbeitsblatt 6: Aufgabe 5 und die Abbildungen der Abituraufgaben.

## Offen von Claude

- Ungenutzter Code `ersterTreffer` in `src/lib/projektion.ts`; `src/lib/ebenenbild.ts` wird von `einfuehrung-ebenen` noch nicht genutzt (eigene Kopien in dessen `Bilder.tsx`).
- Nicht nachgerechnet: Dreiecksmatrizen und Tabelle der Blätter 13 und 14, Abituraufgabe 2005/06 (nur Bild). In `gerade-und-ebene` und `zwei-ebenen` sind die Aufgaben nicht mit Werten im Browser bedient, die räumliche Ansicht der Ebenenmodule ist nicht angesehen.
- Pyramidenlabor in `flaechen-volumen`: Die Spitze liegt bei manchen Reglerstellungen außerhalb von −4 bis 4 und wird dann nicht gezeichnet (mit Hinweis).
