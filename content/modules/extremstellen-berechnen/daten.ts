import type { PaarQuelle } from '@/lib/grafisch';

/**
 * Funktionen und erwartete Werte des Moduls. Alle Beispiele und Zahlen sind eigen.
 * Ableitungen, Nullstellen und Extrempunkte sind von Hand bestimmt, die Tests prüfen sie unabhängig numerisch
 * (Richardson-Ableitung, zweite Differenz, Raster mit Bisektion, Abtastung der Funktionswerte).
 */

type Fn = (x: number) => number;
const PI = Math.PI;

/** Erklären, Ablauf: f(x) = x³ − 6x² + 9x − 2, f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3), f″(x) = 6x − 12. H(1 | 2), T(3 | −2). */
export const E1 = {
  f: ((x) => x ** 3 - 6 * x * x + 9 * x - 2) as Fn,
  df: ((x) => 3 * x * x - 12 * x + 9) as Fn,
  ddf: ((x) => 6 * x - 12) as Fn,
  nullenDf: [1, 3],
  hoch: { x: 1, y: 2, ddf: -6 },
  tief: { x: 3, y: -2, ddf: 6 },
};
export const QUELLE_E1: PaarQuelle = {
  sprech: 'x hoch 3 minus 6 x hoch 2 plus 9 x minus 2',
  f: E1.f,
  df: E1.df,
  stellen: [
    { typ: 'hoch', x: 1 },
    { typ: 'tief', x: 3 },
  ],
  x: [-0.5, 4.5],
  yF: [-9, 9],
  yDf: [-4, 16],
  teilung: 1,
  yTeilungF: 3,
  yTeilungDf: 4,
};

/**
 * Erklären, wenn f″ nicht entscheidet: g(x) = x⁴ − 2x³, g′(x) = 4x³ − 6x² = 2x²(2x − 3), g″(x) = 12x² − 12x.
 * Bei x = 0 ist g′ = 0 und g″ = 0, g′ bleibt negativ (kein Extrempunkt). Bei x = 3/2 liegt der Tiefpunkt (3/2 | −27/16).
 */
export const E2 = {
  f: ((x) => x ** 4 - 2 * x ** 3) as Fn,
  df: ((x) => 4 * x ** 3 - 6 * x * x) as Fn,
  ddf: ((x) => 12 * x * x - 12 * x) as Fn,
  nullenDf: [0, 1.5],
  tief: { x: 1.5, y: -27 / 16, ddf: 9 },
  /** Testwerte von g′ links und rechts von 0. */
  testwerte: [
    { x: -1, wert: -10 },
    { x: 1, wert: -2 },
  ],
};
export const QUELLE_E2: PaarQuelle = {
  sprech: 'x hoch 4 minus 2 x hoch 3',
  f: E2.f,
  df: E2.df,
  stellen: [
    { typ: 'sattelab', x: 0 },
    { typ: 'tief', x: 1.5 },
  ],
  x: [-1, 2.2],
  yF: [-3, 4],
  yDf: [-11, 9],
  teilung: 1,
  yTeilungF: 1,
  yTeilungDf: 5,
};

/** Aufgabe 1: f(x) = x³ − 3x² − 9x + 5, f′ = 3(x + 1)(x − 3), f″ = 6x − 6. H(−1 | 10), T(3 | −22). */
export const A1 = {
  f: ((x) => x ** 3 - 3 * x * x - 9 * x + 5) as Fn,
  df: ((x) => 3 * x * x - 6 * x - 9) as Fn,
  ddf: ((x) => 6 * x - 6) as Fn,
  nullenDf: [-1, 3],
  hoch: { x: -1, y: 10 },
  tief: { x: 3, y: -22 },
  bereich: [-3, 5, -26, 14] as [number, number, number, number],
};

/** Aufgabe 2: f(x) = x⁴ − 8x², f′ = 4x(x − 2)(x + 2), f″ = 12x² − 16. H(0 | 0), T(−2 | −16), T(2 | −16). */
export const A2 = {
  f: ((x) => x ** 4 - 8 * x * x) as Fn,
  df: ((x) => 4 * x ** 3 - 16 * x) as Fn,
  ddf: ((x) => 12 * x * x - 16) as Fn,
  nullenDf: [-2, 0, 2],
  hoch: { x: 0, y: 0 },
  tief: { x: 2, y: -16 },
  anzahl: 3,
  bereich: [-3.2, 3.2, -20, 24] as [number, number, number, number],
};

/** Aufgabe 3: f(x) = (x − 2)·e^x, f′ = (x − 1)·e^x, f″ = x·e^x. T(1 | −e). */
export const A3 = {
  f: ((x) => (x - 2) * Math.exp(x)) as Fn,
  df: ((x) => (x - 1) * Math.exp(x)) as Fn,
  ddf: ((x) => x * Math.exp(x)) as Fn,
  nullenDf: [1],
  tief: { x: 1, y: -Math.E },
  ddfBei1: Math.E,
  bereich: [-3, 2.5, -4, 7] as [number, number, number, number],
};

/** Aufgabe 4: f(x) = −x³ + 3x² + 9x auf [0; 4], f′ = −3(x + 1)(x − 3). Größter Wert 27 bei x = 3, kleinster Wert 0 bei x = 0 (Rand). Der Tiefpunkt (−1 | −5) liegt außerhalb. */
export const A4 = {
  f: ((x) => -(x ** 3) + 3 * x * x + 9 * x) as Fn,
  df: ((x) => -3 * x * x + 6 * x + 9) as Fn,
  nullenDf: [-1, 3],
  a: 0,
  b: 4,
  groesst: { x: 3, y: 27 },
  kleinst: { x: 0, y: 0 },
  randOben: 20,
  tiefAusserhalb: -5,
  bereich: [-2, 5, -8, 30] as [number, number, number, number],
};

/** Aufgabe 5: f(x) = x + 2·cos x auf [0; 2π], f′ = 1 − 2 sin x, f″ = −2 cos x. H(π/6 | π/6 + √3), T(5π/6 | 5π/6 − √3). */
export const A5 = {
  f: ((x) => x + 2 * Math.cos(x)) as Fn,
  df: ((x) => 1 - 2 * Math.sin(x)) as Fn,
  ddf: ((x) => -2 * Math.cos(x)) as Fn,
  nullenDf: [PI / 6, (5 * PI) / 6],
  hoch: { x: PI / 6, y: PI / 6 + Math.sqrt(3) },
  tief: { x: (5 * PI) / 6, y: (5 * PI) / 6 - Math.sqrt(3) },
  bereich: [-0.6, 2 * PI + 0.4, -1, 9] as [number, number, number, number],
};

/** Fragen: Fehler finden in der Rechnung zu f(x) = x³ − 12x, f′ = 3x² − 12, f″ = 6x. H(−2 | 16), T(2 | −16). */
export const F_FEHLER = {
  f: ((x) => x ** 3 - 12 * x) as Fn,
  df: ((x) => 3 * x * x - 12) as Fn,
  ddf: ((x) => 6 * x) as Fn,
  nullenDf: [-2, 2],
};

/** Frage: Wie viele Werte werden verglichen. Zwei Stellen mit f′ = 0 im Inneren plus zwei Randpunkte. */
export const ANZAHL_VERGLEICH = 4;
