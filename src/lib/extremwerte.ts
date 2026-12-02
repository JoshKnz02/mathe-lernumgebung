/**
 * Funktionen und Rechenhilfen für das Modul „Extremstellen berechnen“ (Extremwertlabor).
 * Die Ableitungen und alle Nullstellen von f′ sind von Hand bestimmt und werden im Test unabhängig numerisch geprüft
 * (Richardson-Ableitung, Raster mit Bisektion, Abtastung der Funktionswerte).
 */

type Fn = (x: number) => number;

/** Funktion des Extremwertlabors mit Ableitung, allen Nullstellen von f′ und den Ausschnitten für das Schaubild. */
export interface ExtremFunktion {
  id: string;
  /** Funktionsterm in TeX (rechte Seite von f(x) = …). */
  tex: string;
  sprech: string;
  f: Fn;
  df: Fn;
  /** Alle Nullstellen von f′ im Bereich [xMin; xMax], auch ohne Vorzeichenwechsel. */
  nullenDf: number[];
  /** Sichtbarer Bereich des Schaubilds und Grenzen der Regler. */
  xMin: number;
  xMax: number;
  yBereich: [number, number];
  teilung: number;
  yTeilung: number;
  /** Startwerte der Intervallgrenzen und Schrittweite der Regler. */
  aStart: number;
  bStart: number;
  schritt: number;
}

export const EXTREM_FUNKTIONEN: readonly ExtremFunktion[] = [
  {
    // f′ = 3(x + 1)(x − 3)/4: Hochpunkt (−1 | 17/4), Tiefpunkt (3 | −15/4)
    id: 'kubisch',
    tex: String.raw`\frac{1}{4}x^3-\frac{3}{4}x^2-\frac{9}{4}x+3`,
    sprech: 'ein Viertel x hoch 3 minus drei Viertel x hoch 2 minus neun Viertel x plus 3',
    f: (x) => x ** 3 / 4 - (3 * x * x) / 4 - (9 * x) / 4 + 3,
    df: (x) => (3 * x * x) / 4 - (3 * x) / 2 - 9 / 4,
    nullenDf: [-1, 3],
    xMin: -3,
    xMax: 6,
    yBereich: [-6, 18],
    teilung: 1,
    yTeilung: 2,
    aStart: -2,
    bStart: 4,
    schritt: 0.5,
  },
  {
    // f′ = x(x² − 4)/2: Tiefpunkte (−2 | −1) und (2 | −1), Hochpunkt (0 | 1)
    id: 'w-form',
    tex: String.raw`\frac{1}{8}x^4-x^2+1`,
    sprech: 'ein Achtel x hoch 4 minus x hoch 2 plus 1',
    f: (x) => x ** 4 / 8 - x * x + 1,
    df: (x) => x ** 3 / 2 - 2 * x,
    nullenDf: [-2, 0, 2],
    xMin: -3,
    xMax: 3,
    yBereich: [-2, 3],
    teilung: 1,
    yTeilung: 1,
    aStart: -1,
    bStart: 3,
    schritt: 0.5,
  },
  {
    // f′ = (x² + 1)/2 > 0: keine Nullstelle, streng monoton steigend
    id: 'steigend',
    tex: String.raw`\frac{1}{6}x^3+\frac{1}{2}x`,
    sprech: 'ein Sechstel x hoch 3 plus ein halb x',
    f: (x) => x ** 3 / 6 + x / 2,
    df: (x) => (x * x) / 2 + 1 / 2,
    nullenDf: [],
    xMin: -3,
    xMax: 3,
    yBereich: [-7, 7],
    teilung: 1,
    yTeilung: 2,
    aStart: -2,
    bStart: 2,
    schritt: 0.5,
  },
  {
    // f′ = (1 − x)e^(−x): Hochpunkt (1 | 1/e)
    id: 'exponential',
    tex: String.raw`x\cdot e^{-x}`,
    sprech: 'x mal e hoch minus x',
    f: (x) => x * Math.exp(-x),
    df: (x) => (1 - x) * Math.exp(-x),
    nullenDf: [1],
    xMin: -1,
    xMax: 5,
    yBereich: [-3, 1],
    teilung: 1,
    yTeilung: 1,
    aStart: -1,
    bStart: 4,
    schritt: 0.5,
  },
];

export const findeExtremFunktion = (id: string): ExtremFunktion => {
  const a = EXTREM_FUNKTIONEN.find((x) => x.id === id);
  if (!a) throw new Error(`Unbekannte Funktion: ${id}`);
  return a;
};

export type KandidatArt = 'rand' | 'hoch' | 'tief' | 'beruehr';

export interface Kandidat {
  x: number;
  y: number;
  art: KandidatArt;
}

/** Art einer Nullstelle von f′: Vorzeichenwechsel von plus nach minus (Hochpunkt), von minus nach plus (Tiefpunkt) oder keiner (Berührstelle). */
export function artDerStelle(df: Fn, x: number, d = 1e-3): Exclude<KandidatArt, 'rand'> {
  const l = df(x - d);
  const r = df(x + d);
  if (l > 0 && r < 0) return 'hoch';
  if (l < 0 && r > 0) return 'tief';
  return 'beruehr';
}

/** Alle Kandidaten für Extremwerte auf [a; b]: die beiden Randpunkte und die Stellen mit f′ = 0 im Inneren, sortiert nach x. */
export function kandidaten(fn: Pick<ExtremFunktion, 'f' | 'df' | 'nullenDf'>, a: number, b: number): Kandidat[] {
  const innen = fn.nullenDf.filter((x) => x > a + 1e-9 && x < b - 1e-9).map((x): Kandidat => ({ x, y: fn.f(x), art: artDerStelle(fn.df, x) }));
  const rand = (x: number): Kandidat => ({ x, y: fn.f(x), art: 'rand' });
  return [rand(a), ...innen, rand(b)].sort((p, q) => p.x - q.x);
}

/** Größter und kleinster Funktionswert auf [a; b] mit allen Stellen, an denen er angenommen wird. */
export function globaleExtrema(fn: Pick<ExtremFunktion, 'f' | 'df' | 'nullenDf'>, a: number, b: number): { max: Kandidat[]; min: Kandidat[]; groesst: number; kleinst: number } {
  const k = kandidaten(fn, a, b);
  const groesst = Math.max(...k.map((p) => p.y));
  const kleinst = Math.min(...k.map((p) => p.y));
  return {
    max: k.filter((p) => Math.abs(p.y - groesst) < 1e-9),
    min: k.filter((p) => Math.abs(p.y - kleinst) < 1e-9),
    groesst,
    kleinst,
  };
}
