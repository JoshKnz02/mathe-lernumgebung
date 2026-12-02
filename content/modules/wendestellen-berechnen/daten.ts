import type { DreiQuelle } from '@/components/Paarbild';

/**
 * Funktionen und erwartete Werte des Moduls. Alle Beispiele und Zahlen sind eigen.
 * Ableitungen, Nullstellen und Wendepunkte sind von Hand bestimmt, die Tests prüfen sie unabhängig numerisch
 * (Richardson-Ableitung, zweite Differenz, Raster mit Bisektion, Abtastung).
 */

type Fn = (x: number) => number;

/**
 * Erklären, Ablauf: f(x) = x³ − 3x² + 4, f′(x) = 3x² − 6x = 3x(x − 2), f″(x) = 6x − 6, f‴(x) = 6.
 * Wendepunkt W(1 | 2), Steigung f′(1) = −3, Wendetangente t(x) = −3x + 5. Hochpunkt (0 | 4), Tiefpunkt (2 | 0).
 */
export const E1 = {
  f: ((x) => x ** 3 - 3 * x * x + 4) as Fn,
  df: ((x) => 3 * x * x - 6 * x) as Fn,
  ddf: ((x) => 6 * x - 6) as Fn,
  dddf: (() => 6) as Fn,
  wende: { x: 1, y: 2, m: -3, n: 5 },
  tangente: ((x) => -3 * x + 5) as Fn,
};
export const QUELLE_E1: DreiQuelle = {
  sprech: 'x hoch 3 minus 3 x hoch 2 plus 4',
  f: E1.f,
  df: E1.df,
  ddf: E1.ddf,
  stellen: [
    { typ: 'hoch', x: 0 },
    { typ: 'wende', x: 1 },
    { typ: 'tief', x: 2 },
  ],
  nullenDf: [0, 2],
  nullenDdf: [1],
  x: [-1, 3],
  yF: [-1, 6],
  yDf: [-4, 10],
  yDdf: [-12, 12],
  teilung: 1,
  yTeilungF: 1,
  yTeilungDf: 2,
  yTeilungDdf: 6,
};

/** Erklären, Sattelpunkt: s(x) = (x − 1)³ + 2, s′(x) = 3(x − 1)², s″(x) = 6(x − 1), s‴(x) = 6. Sattelpunkt S(1 | 2). */
export const E2 = {
  f: ((x) => (x - 1) ** 3 + 2) as Fn,
  df: ((x) => 3 * (x - 1) ** 2) as Fn,
  ddf: ((x) => 6 * (x - 1)) as Fn,
  dddf: (() => 6) as Fn,
  sattel: { x: 1, y: 2 },
};

/** Aufgabe 1: f(x) = −x³ + 6x² − 9x, f′ = −3x² + 12x − 9, f″ = −6x + 12, f‴ = −6. W(2 | −2), m = f′(2) = 3, t(x) = 3x − 8. */
export const A1 = {
  f: ((x) => -(x ** 3) + 6 * x * x - 9 * x) as Fn,
  df: ((x) => -3 * x * x + 12 * x - 9) as Fn,
  ddf: ((x) => -6 * x + 12) as Fn,
  dddf: (() => -6) as Fn,
  wende: { x: 2, y: -2, m: 3, n: -8 },
  bereich: [-0.5, 4.5, -11, 7] as [number, number, number, number],
};

/**
 * Aufgabe 2: f(x) = x⁴/3 − 2x³, f′ = 4x³/3 − 6x² = (2/3)x²(2x − 9), f″ = 4x² − 12x = 4x(x − 3), f‴ = 8x − 12.
 * Wendepunkte (0 | 0) mit f′(0) = 0 (Sattelpunkt) und (3 | −27) mit f′(3) = −18, Wendetangente t(x) = −18x + 27.
 */
export const A2 = {
  f: ((x) => x ** 4 / 3 - 2 * x ** 3) as Fn,
  df: ((x) => (4 * x ** 3) / 3 - 6 * x * x) as Fn,
  ddf: ((x) => 4 * x * x - 12 * x) as Fn,
  dddf: ((x) => 8 * x - 12) as Fn,
  wendeStellen: [0, 3],
  zweite: { x: 3, y: -27, m: -18 },
  anzahl: 2,
  anzahlSattel: 1,
  bereich: [-1.5, 5, -50, 15] as [number, number, number, number],
};

/**
 * Aufgabe 3: f(x) = x⁴/4 − x³ auf [−0,5; 4], f′ = x³ − 3x², f″ = 3x² − 6x, f‴ = 6x − 6.
 * f′ hat bei x = 0 ein lokales Maximum (0) und bei x = 2 ein lokales Minimum (−4). Randwerte: f′(−0,5) = −0,875 und f′(4) = 16.
 * Größte Steigung 16 bei x = 4 (Rand), kleinste Steigung −4 bei x = 2 (Wendestelle).
 */
export const A3 = {
  f: ((x) => x ** 4 / 4 - x ** 3) as Fn,
  df: ((x) => x ** 3 - 3 * x * x) as Fn,
  ddf: ((x) => 3 * x * x - 6 * x) as Fn,
  dddf: ((x) => 6 * x - 6) as Fn,
  a: -0.5,
  b: 4,
  groesst: { x: 4, m: 16 },
  kleinst: { x: 2, m: -4 },
  lokalesMaximum: { x: 0, m: 0 },
  bereichDf: [-1, 5, -6, 18] as [number, number, number, number],
};

/** Aufgabe 4: f(x) = (x + 1)·e^(−x), f′ = −x·e^(−x), f″ = (x − 1)·e^(−x), f‴ = (2 − x)·e^(−x). W(1 | 2/e), f′(1) = −1/e. */
export const A4 = {
  f: ((x) => (x + 1) * Math.exp(-x)) as Fn,
  df: ((x) => -x * Math.exp(-x)) as Fn,
  ddf: ((x) => (x - 1) * Math.exp(-x)) as Fn,
  dddf: ((x) => (2 - x) * Math.exp(-x)) as Fn,
  wende: { x: 1, y: 2 / Math.E, m: -1 / Math.E },
  bereich: [-1, 4.5, -0.5, 1.5] as [number, number, number, number],
};

/** Frage 5, Fehler finden: f(x) = x³/3 − 2x² + 3x, f′ = x² − 4x + 3, f″ = 2x − 4. W(2 | 2/3), Steigung f′(2) = −1, Wendetangente t(x) = −x + 8/3. Die Rechnung nimmt f″(2) = 0 als Steigung. */
export const F_FEHLER = {
  f: ((x) => x ** 3 / 3 - 2 * x * x + 3 * x) as Fn,
  df: ((x) => x * x - 4 * x + 3) as Fn,
  ddf: ((x) => 2 * x - 4) as Fn,
  wende: { x: 2, y: 2 / 3, m: -1 },
  richtig: ((x) => -x + 8 / 3) as Fn,
  falsch: (() => 2 / 3) as Fn,
  bereich: [-0.5, 4.5, -3, 5] as [number, number, number, number],
};

/** Entdecken, Vermutung 2: f(x) = x³/3 − x² − 3x, f′(x) = x² − 2x − 3, f″(x) = 2x − 2, Intervall [−1; 4]. Kleinste Steigung −4 bei x = 1, größte Steigung 5 am Rand x = 4. */
export const V2 = {
  f: ((x) => x ** 3 / 3 - x * x - 3 * x) as Fn,
  df: ((x) => x * x - 2 * x - 3) as Fn,
  ddf: ((x) => 2 * x - 2) as Fn,
  a: -1,
  b: 4,
  kleinst: { x: 1, m: -4 },
  groesst: { x: 4, m: 5 },
  randLinks: { x: -1, m: 0 },
  bereichDf: [-2, 5, -6, 7] as [number, number, number, number],
};
