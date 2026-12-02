import { describe, expect, it } from 'vitest';
import { KURVEN_FUNKTIONEN, findeKurve, kandidaten } from '../src/lib/kurve';
import { tangentenlage } from '../src/lib/tangentenlage';
import { punkte, richardson } from './numerik';

const LABOR = ['kubisch', 'sattel', 'fuenf', 'sinus', 'vier'];

describe('Lage von K_f zur Tangente (unabhängig mit Richardson-Steigung und eigenen Abständen)', () => {
  it('an jeder Stelle des Reglers gilt: Die Tangente durchdringt K_f genau dann, wenn f″ links und rechts verschiedene Vorzeichen hat', () => {
    let n = 0;
    for (const id of LABOR) {
      const fn = findeKurve(id);
      for (let x0 = fn.xMin; x0 <= fn.xMax + 1e-9; x0 += fn.xSchritt) {
        const l = tangentenlage(fn, x0);
        const wechsel = l.ddfLinks !== l.ddfRechts && l.ddfLinks !== 'null' && l.ddfRechts !== 'null';
        expect(l.durchdringt, `${id} bei ${x0}`).toBe(wechsel);
        n++;
      }
    }
    expect(n).toBeGreaterThan(40);
  });
  it('die Lage links und rechts stimmt mit einer Rechnung mit der numerischen Steigung überein', () => {
    for (const id of LABOR) {
      const fn = findeKurve(id);
      for (let x0 = fn.xMin; x0 <= fn.xMax + 1e-9; x0 += fn.xSchritt) {
        const m = richardson(fn.f, x0);
        const t = (x: number) => fn.f(x0) + m * (x - x0);
        const l = tangentenlage(fn, x0);
        const erwartet = (x: number) => (Math.abs(fn.f(x) - t(x)) < 1e-7 ? 'auf' : fn.f(x) > t(x) ? 'ueber' : 'unter');
        expect(l.links, `${id} links bei ${x0}`).toBe(erwartet(x0 - fn.abstand));
        expect(l.rechts, `${id} rechts bei ${x0}`).toBe(erwartet(x0 + fn.abstand));
      }
    }
  });
  it('an jeder Wendestelle und Sattelstelle der Laborfunktionen durchdringt die Tangente K_f, an jedem Extrempunkt nicht', () => {
    for (const id of LABOR) {
      const fn = findeKurve(id);
      for (const s of fn.stellen) {
        const l = tangentenlage(fn, s.x);
        if (s.typ === 'wende' || s.typ === 'sattelauf' || s.typ === 'sattelab') expect(l.durchdringt, `${id} ${s.typ} ${s.x}`).toBe(true);
        else expect(l.durchdringt, `${id} ${s.typ} ${s.x}`).toBe(false);
      }
    }
  });
  it('die Stellen der Sprungknöpfe liegen im Bereich des Reglers', () => {
    for (const id of LABOR) {
      const fn = findeKurve(id);
      for (const x of kandidaten(fn)) {
        expect(x).toBeGreaterThanOrEqual(fn.xMin - 1e-9);
        expect(x).toBeLessThanOrEqual(fn.xMax + 1e-9);
      }
    }
    expect(KURVEN_FUNKTIONEN.length).toBeGreaterThan(4);
    expect(punkte(0, 1, 2)).toHaveLength(3);
  });
});
