import { describe, expect, it } from 'vitest';
import { EXTREM_FUNKTIONEN, artDerStelle, findeExtremFunktion, globaleExtrema, kandidaten } from '../src/lib/extremwerte';
import { alleNullstellen, punkte, richardson } from './numerik';

describe('Funktionen des Extremwertlabors gegen unabhängige Numerik', () => {
  it('f′ von Hand stimmt mit der Richardson-Ableitung überein', () => {
    for (const fn of EXTREM_FUNKTIONEN) for (const x of punkte(fn.xMin, fn.xMax, 60)) expect(fn.df(x), `${fn.id} bei ${x}`).toBeCloseTo(richardson(fn.f, x), 5);
  });
  it('die Nullstellen von f′ im Bereich sind genau die angegebenen (Raster mit Bisektion, auch ohne Vorzeichenwechsel)', () => {
    for (const fn of EXTREM_FUNKTIONEN) {
      const gefunden = alleNullstellen((x) => richardson(fn.f, x), fn.xMin, fn.xMax);
      expect(gefunden, fn.id).toHaveLength(fn.nullenDf.length);
      gefunden.forEach((x, i) => expect(x, fn.id).toBeCloseTo(fn.nullenDf[i]!, 3));
      for (const x of fn.nullenDf) expect(Math.abs(fn.df(x)), fn.id).toBeLessThan(1e-9);
    }
  });
  it('die Funktionswerte liegen im gezeigten y-Bereich, auch an den Rändern des Bereichs', () => {
    for (const fn of EXTREM_FUNKTIONEN) for (const x of punkte(fn.xMin, fn.xMax, 200)) {
      expect(fn.f(x), `${fn.id} bei ${x}`).toBeGreaterThanOrEqual(fn.yBereich[0]);
      expect(fn.f(x), `${fn.id} bei ${x}`).toBeLessThanOrEqual(fn.yBereich[1]);
    }
  });
  it('Start- und Intervallgrenzen liegen im Bereich, die Schrittweite trifft die Grenzen', () => {
    for (const fn of EXTREM_FUNKTIONEN) {
      expect(fn.aStart).toBeGreaterThanOrEqual(fn.xMin);
      expect(fn.bStart).toBeLessThanOrEqual(fn.xMax);
      expect(fn.aStart).toBeLessThan(fn.bStart);
      for (const v of [fn.xMin, fn.xMax, fn.aStart, fn.bStart]) expect(Math.abs(v / fn.schritt - Math.round(v / fn.schritt))).toBeLessThan(1e-9);
    }
  });
  it('Art der Stellen: Hochpunkt, Tiefpunkt', () => {
    const k = findeExtremFunktion('kubisch');
    expect(artDerStelle(k.df, -1)).toBe('hoch');
    expect(artDerStelle(k.df, 3)).toBe('tief');
    const e = findeExtremFunktion('exponential');
    expect(artDerStelle(e.df, 1)).toBe('hoch');
    expect(artDerStelle((x) => x * x, 0)).toBe('beruehr');
  });
});

describe('Kandidaten und globale Extrema gegen Abtastung', () => {
  it('der größte und der kleinste Wert auf [a; b] stimmt mit der dichten Abtastung überein, für alle Funktionen und viele Intervalle', () => {
    let geprueft = 0;
    for (const fn of EXTREM_FUNKTIONEN) {
      for (let a = fn.xMin; a < fn.xMax; a += fn.schritt) {
        for (let b = a + fn.schritt; b <= fn.xMax + 1e-9; b += fn.schritt) {
          const g = globaleExtrema(fn, a, b);
          const werte = punkte(a, b, 4000).map(fn.f);
          expect(g.groesst, `${fn.id} [${a}; ${b}]`).toBeGreaterThanOrEqual(Math.max(...werte) - 1e-12);
          expect(g.groesst, `${fn.id} [${a}; ${b}]`).toBeLessThan(Math.max(...werte) + 1e-3);
          expect(g.kleinst, `${fn.id} [${a}; ${b}]`).toBeLessThanOrEqual(Math.min(...werte) + 1e-12);
          expect(g.kleinst, `${fn.id} [${a}; ${b}]`).toBeGreaterThan(Math.min(...werte) - 1e-3);
          geprueft++;
        }
      }
    }
    expect(geprueft).toBeGreaterThan(100);
  });
  it('Kandidaten: zwei Randpunkte und die inneren Nullstellen von f′, sortiert; eine Nullstelle am Rand zählt als Randpunkt', () => {
    const k = findeExtremFunktion('kubisch');
    expect(kandidaten(k, -2, 4).map((p) => [p.x, p.art])).toEqual([[-2, 'rand'], [-1, 'hoch'], [3, 'tief'], [4, 'rand']]);
    expect(kandidaten(k, -1, 3).map((p) => [p.x, p.art])).toEqual([[-1, 'rand'], [3, 'rand']]);
    expect(kandidaten(findeExtremFunktion('steigend'), -2, 2).map((p) => p.art)).toEqual(['rand', 'rand']);
  });
  it('die steigende Funktion hat beide Extremwerte am Rand, der Hochpunkt kann hinter dem Randpunkt zurückbleiben', () => {
    const s = findeExtremFunktion('steigend');
    const g = globaleExtrema(s, -2, 2);
    expect(g.max[0]!.art).toBe('rand');
    expect(g.min[0]!.art).toBe('rand');
    const k = findeExtremFunktion('kubisch');
    expect(globaleExtrema(k, -2, 4).max[0]!.art).toBe('hoch');
    expect(globaleExtrema(k, -2, 6).max[0]!.art).toBe('rand');
    expect(k.f(5)).toBeCloseTo(k.f(-1), 12);
  });
  it('bei der W-Form sind die beiden Tiefpunkte gleich tief, beide werden genannt', () => {
    const w = findeExtremFunktion('w-form');
    const g = globaleExtrema(w, -3, 3);
    expect(g.min.map((p) => p.x)).toEqual([-2, 2]);
    expect(g.kleinst).toBeCloseTo(-1, 12);
  });
});
