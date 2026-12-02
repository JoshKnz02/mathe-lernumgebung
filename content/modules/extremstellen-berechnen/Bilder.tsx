import type { MessbildDaten } from '@/components/Messbild';
import { paarBild } from '@/components/Paarbild';
import { findeExtremFunktion, kandidaten, globaleExtrema } from '@/lib/extremwerte';
import { hilfsstrecke, kurvenBild, marken } from '@/lib/kurvenbild';
import { A1, A2, A3, A4, A5, QUELLE_E1, QUELLE_E2 } from './daten';

/**
 * Schaubilder des Moduls als Daten. Farben: K_f orange, K_f′ grün, Hilfsstrecken schwarz gestrichelt.
 * Beschriftungen der Punkte (H, T, R) setzt `beschriftungsLage` auf eine freie Seite des Punkts.
 */

/** Erklären: Ablauf, K_f und K_f′ mit Hochpunkt und Tiefpunkt. */
export const PAAR_E1 = paarBild(QUELLE_E1);
/** Erklären: g(x) = x⁴ − 2x³ mit der Stelle 0 (kein Extrempunkt) und dem Tiefpunkt. */
export const PAAR_E2 = paarBild(QUELLE_E2);

/** Entdecken, Beobachtung 1: Der Hochpunkt ist nicht der höchste Punkt auf [−2; 6], der Randpunkt liegt höher. */
const kub = findeExtremFunktion('kubisch');
export const BILD_RAND_HOEHER: MessbildDaten = kurvenBild({
  sprech: kub.sprech,
  f: kub.f,
  von: -2,
  bis: 6,
  bereich: [-3, 7, -6, 18],
  teilung: 1,
  yTeilung: 2,
  punkte: [
    { x: -1, y: kub.f(-1), text: 'H' },
    { x: 3, y: kub.f(3), text: 'T' },
    { x: -2, y: kub.f(-2), text: 'R' },
    { x: 6, y: kub.f(6), text: 'R' },
  ],
  strecken: [hilfsstrecke([-1, kub.f(-1)], [6, kub.f(-1)])],
  zusatz: 'Die gestrichelte waagerechte Strecke zeigt die Höhe des Hochpunkts. Der rechte Randpunkt liegt deutlich höher.',
});

/** Entdecken, Beobachtung 2: Kandidaten auf [−1; 3] bei der W-Form, größter Wert am Rand, kleinster Wert im Tiefpunkt. */
const wf = findeExtremFunktion('w-form');
const kWf = kandidaten(wf, -1, 3);
const gWf = globaleExtrema(wf, -1, 3);
export const BILD_KANDIDATEN: MessbildDaten = kurvenBild({
  sprech: wf.sprech,
  f: wf.f,
  von: -1,
  bis: 3,
  bereich: [-2, 4, -2, 3],
  teilung: 1,
  yTeilung: 1,
  punkte: kWf.map((p) => ({ x: p.x, y: p.y, text: p.art === 'rand' ? 'R' : p.art === 'hoch' ? 'H' : 'T' })),
  strecken: [hilfsstrecke([-1, gWf.groesst], [3, gWf.groesst]), hilfsstrecke([-1, gWf.kleinst], [3, gWf.kleinst])],
  zusatz: 'Die obere gestrichelte Strecke zeigt den größten Wert auf dem Intervall, er wird im rechten Randpunkt angenommen. Die untere zeigt den kleinsten Wert im Tiefpunkt.',
});

/** Überprüfen, Kontrollschaubilder. */
export const BILD_A1 = kurvenBild({
  sprech: 'x hoch 3 minus 3 x hoch 2 minus 9 x plus 5',
  f: A1.f,
  bereich: A1.bereich,
  teilung: 1,
  yTeilung: 4,
  punkte: [
    { x: A1.hoch.x, y: A1.hoch.y, text: 'H' },
    { x: A1.tief.x, y: A1.tief.y, text: 'T' },
  ],
});
export const BILD_A2 = kurvenBild({
  sprech: 'x hoch 4 minus 8 x hoch 2',
  f: A2.f,
  bereich: A2.bereich,
  teilung: 1,
  yTeilung: 4,
  punkte: [
    { x: 0, y: 0, text: 'H' },
    { x: -2, y: A2.f(-2), text: 'T' },
    { x: 2, y: A2.f(2), text: 'T' },
  ],
});
export const BILD_A3 = kurvenBild({
  sprech: 'x minus 2 mal e hoch x',
  f: A3.f,
  bereich: A3.bereich,
  teilung: 1,
  yTeilung: 1,
  punkte: [{ x: 1, y: A3.tief.y, text: 'T' }],
});
export const BILD_A4 = kurvenBild({
  sprech: 'minus x hoch 3 plus 3 x hoch 2 plus 9 x',
  titel: 'Schaubild K f von f(x) gleich minus x hoch 3 plus 3 x hoch 2 plus 9 x auf dem Intervall von 0 bis 4, der Rest ist nicht gezeichnet',
  f: A4.f,
  von: 0,
  bis: 4,
  bereich: A4.bereich,
  teilung: 1,
  yTeilung: 5,
  punkte: [
    ...marken('R', A4.f, [0, 4]),
    { x: 3, y: 27, text: 'H' },
  ],
});
export const BILD_A5 = kurvenBild({
  sprech: 'x plus 2 mal Kosinus x',
  f: A5.f,
  von: 0,
  bis: 2 * Math.PI,
  bereich: A5.bereich,
  teilung: Math.PI / 2,
  yTeilung: 1,
  pi: true,
  punkte: [
    { x: A5.hoch.x, y: A5.hoch.y, text: 'H' },
    { x: A5.tief.x, y: A5.tief.y, text: 'T' },
  ],
});

/** Fehlersuche: Schaubild zu x³ − 12x mit H(−2 | 16) und T(2 | −16). */
export const BILD_FEHLER = kurvenBild({
  sprech: 'x hoch 3 minus 12 x',
  f: (x) => x ** 3 - 12 * x,
  bereich: [-4, 4, -20, 20],
  teilung: 1,
  yTeilung: 5,
  punkte: [
    { x: -2, y: 16, text: 'H' },
    { x: 2, y: -16, text: 'T' },
  ],
});
