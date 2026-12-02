import { GRUEN, SCHWARZ, type MessbildDaten } from '@/components/Messbild';
import { dreiBild, lageFuer } from '@/components/Paarbild';
import { findeKurve } from '@/lib/kurve';
import { kurvenBild } from '@/lib/kurvenbild';
import { A1, A2, A3, A4, E1, E2, F_FEHLER, QUELLE_E1, V2 } from './daten';

/**
 * Schaubilder des Moduls als Daten. Farben: K_f orange, K_f′ grün, K_f″ rosa, Tangenten blau gestrichelt, Hilfsstrecken schwarz gestrichelt.
 * Beschriftungen der Punkte (H, T, W, S, R) setzt `beschriftungsLage` auf eine freie Seite des Punkts.
 */

/** Erklären, Ablauf: K_f, K_f′ und K_f″ übereinander, Krümmungsbereiche auf der x-Achse gefärbt. */
export const DREI_E1 = dreiBild(QUELLE_E1, { kruemmung: true });

/** Erklären, Ablauf: Wendepunkt mit Wendetangente. */
export const BILD_E1_TANGENTE: MessbildDaten = kurvenBild({
  sprech: 'x hoch 3 minus 3 x hoch 2 plus 4',
  f: E1.f,
  bereich: [-1.5, 3.5, -2, 7],
  teilung: 1,
  yTeilung: 1,
  punkte: [
    { x: 1, y: E1.wende.y, text: 'W' },
    { x: 0, y: E1.f(0), text: 'H' },
    { x: 2, y: E1.f(2), text: 'T' },
  ],
  geraden: [{ f: E1.tangente, sprech: 'Wendetangente y gleich minus 3 x plus 5' }],
  zusatz: 'Die Wendetangente schneidet das Schaubild im Wendepunkt und liegt links davon darunter, rechts davon darüber.',
});

/** Erklären, Sattelpunkt: s(x) = (x − 1)³ + 2 mit Sattelpunkt S(1 | 2). */
export const BILD_SATTEL: MessbildDaten = kurvenBild({
  sprech: 'x minus 1 in Klammern hoch 3 plus 2',
  f: E2.f,
  bereich: [-1, 3, -6, 10],
  teilung: 1,
  yTeilung: 2,
  punkte: [{ x: 1, y: 2, text: 'S' }],
  geraden: [{ f: () => 2, sprech: 'waagerechte Tangente y gleich 2' }],
  zusatz: 'S ist ein Sattelpunkt: Die Tangente ist waagerecht und durchdringt das Schaubild.',
});

/** Erklären, f‴ = 0: f(x) = x⁴/12 hat bei 0 keinen Wendepunkt. */
const vier = findeKurve('vier');
export const DREI_VIER = dreiBild(
  {
    sprech: vier.sprech,
    f: vier.f,
    df: vier.df,
    ddf: vier.ddf,
    stellen: [{ typ: 'tief', x: 0 }],
    nullenDf: vier.nullenDf,
    nullenDdf: vier.nullenDdf,
    x: vier.x,
    yF: vier.yF,
    yDf: vier.yDf,
    yDdf: vier.yDdf,
    teilung: vier.teilung,
    yTeilungF: vier.yTeilungF,
    yTeilungDf: vier.yTeilungDf,
    yTeilungDdf: vier.yTeilungDdf,
  },
  { kruemmung: true },
);

/** Entdecken, Beobachtung 2: K_f′ von f(x) = x³/3 − x² − 3x auf [−1; 4]: kleinster Wert im Tiefpunkt, größter Wert am Rand. */
const bereichV2 = [-2, 5, -6, 7] as [number, number, number, number];
export const BILD_V2: MessbildDaten = {
  kurven: [{ f: V2.df, farbe: GRUEN, von: V2.a, bis: V2.b }],
  punkte: [
    { x: V2.a, y: V2.df(V2.a), farbe: GRUEN, text: 'R', lage: lageFuer(V2.df, V2.a, V2.df(V2.a), bereichV2) },
    { x: V2.kleinst.x, y: V2.kleinst.m, farbe: GRUEN, text: 'T', lage: lageFuer(V2.df, V2.kleinst.x, V2.kleinst.m, bereichV2) },
    { x: V2.b, y: V2.groesst.m, farbe: GRUEN, text: 'R', lage: lageFuer(V2.df, V2.b, V2.groesst.m, bereichV2) },
  ],
  strecken: [
    { von: [V2.a, V2.groesst.m], bis: [V2.b, V2.groesst.m], farbe: SCHWARZ, gestrichelt: true },
    { von: [V2.a, V2.kleinst.m], bis: [V2.b, V2.kleinst.m], farbe: SCHWARZ, gestrichelt: true },
  ],
  bereich: bereichV2,
  teilung: 1,
  yTeilung: 2,
  beschreibung:
    'Schaubild K f Strich der Ableitungsfunktion, nur auf dem Intervall von minus 1 bis 4 gezeichnet. Markiert sind der linke Randpunkt R bei x gleich minus 1 in der Höhe 0, der Tiefpunkt T bei x gleich 1 in der Höhe minus 4 und der rechte Randpunkt R bei x gleich 4 in der Höhe 5. Die obere gestrichelte Strecke zeigt die größte Steigung 5, die untere die kleinste Steigung minus 4.',
};

/** Überprüfen, Kontrollschaubilder. */
export const BILD_A1 = kurvenBild({
  sprech: 'minus x hoch 3 plus 6 x hoch 2 minus 9 x',
  f: A1.f,
  bereich: A1.bereich,
  teilung: 1,
  yTeilung: 2,
  punkte: [{ x: A1.wende.x, y: A1.wende.y, text: 'W' }],
  geraden: [{ f: (x) => 3 * x - 8, sprech: 'Wendetangente y gleich 3 x minus 8' }],
});
export const BILD_A2 = kurvenBild({
  sprech: 'ein Drittel x hoch 4 minus 2 x hoch 3',
  f: A2.f,
  bereich: A2.bereich,
  teilung: 1,
  yTeilung: 10,
  punkte: [
    { x: 0, y: 0, text: 'S' },
    { x: A2.zweite.x, y: A2.zweite.y, text: 'W' },
  ],
  zusatz: 'S ist ein Sattelpunkt im Ursprung, W ein Wendepunkt.',
});
export const BILD_A3: MessbildDaten = {
  kurven: [{ f: A3.df, farbe: GRUEN, von: A3.a, bis: A3.b }],
  punkte: [
    { x: A3.a, y: A3.df(A3.a), farbe: GRUEN, text: 'R', lage: lageFuer(A3.df, A3.a, A3.df(A3.a), A3.bereichDf) },
    { x: 0, y: 0, farbe: GRUEN, text: 'H', lage: lageFuer(A3.df, 0, 0, A3.bereichDf) },
    { x: A3.kleinst.x, y: A3.kleinst.m, farbe: GRUEN, text: 'T', lage: lageFuer(A3.df, A3.kleinst.x, A3.kleinst.m, A3.bereichDf) },
    { x: A3.b, y: A3.groesst.m, farbe: GRUEN, text: 'R', lage: lageFuer(A3.df, A3.b, A3.groesst.m, A3.bereichDf) },
  ],
  strecken: [
    { von: [A3.a, A3.groesst.m], bis: [A3.b, A3.groesst.m], farbe: SCHWARZ, gestrichelt: true },
    { von: [A3.a, A3.kleinst.m], bis: [A3.b, A3.kleinst.m], farbe: SCHWARZ, gestrichelt: true },
  ],
  bereich: A3.bereichDf,
  teilung: 1,
  yTeilung: 4,
  beschreibung:
    'Schaubild K f Strich der Ableitungsfunktion auf dem Intervall von minus 0,5 bis 4. Markiert sind die Randpunkte R bei x gleich minus 0,5 und bei x gleich 4 in der Höhe 16, der Hochpunkt H im Ursprung und der Tiefpunkt T bei x gleich 2 in der Höhe minus 4. Die gestrichelten Strecken zeigen die größte Steigung 16 und die kleinste Steigung minus 4.',
};
export const BILD_A4 = kurvenBild({
  sprech: 'x plus 1 mal e hoch minus x',
  f: A4.f,
  bereich: A4.bereich,
  teilung: 1,
  yTeilung: 0.5,
  punkte: [{ x: 1, y: A4.wende.y, text: 'W' }],
  geraden: [{ f: (x) => A4.wende.y + A4.wende.m * (x - 1), sprech: 'Wendetangente' }],
});

/** Fehlersuche: richtige und falsche Wendetangente zu f(x) = x³/3 − 2x² + 3x. */
export const BILD_FEHLER = kurvenBild({
  sprech: 'ein Drittel x hoch 3 minus 2 x hoch 2 plus 3 x',
  f: F_FEHLER.f,
  bereich: F_FEHLER.bereich,
  teilung: 1,
  yTeilung: 1,
  punkte: [{ x: 2, y: F_FEHLER.wende.y, text: 'W' }],
  geraden: [
    { f: F_FEHLER.richtig, sprech: 'richtige Wendetangente mit Steigung minus 1' },
    { f: F_FEHLER.falsch, sprech: 'falsche waagerechte Gerade durch W' },
  ],
});
