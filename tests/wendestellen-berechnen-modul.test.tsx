import { readdirSync, readFileSync } from 'node:fs';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as B from '../content/modules/wendestellen-berechnen/Bilder';
import { A1, A2, A3, A4, E1, E2, F_FEHLER, V2 } from '../content/modules/wendestellen-berechnen/daten';
import { Tangentenlabor } from '../content/modules/wendestellen-berechnen/Tangentenlabor';
import Modul from '../content/modules/wendestellen-berechnen/index';
import meta from '../content/modules/wendestellen-berechnen/meta.json';
import { AbschnittAnbieter } from '../src/components/Abschnitt';
import type { MessbildDaten } from '../src/components/Messbild';
import type { DreiDaten, PaarDaten } from '../src/components/Paarbild';
import { bewerte } from '../src/lib/eingabe';
import { alleNullstellen, punkte, richardson, vorzeichenwechsel, zweiteDifferenz, type Fn } from './numerik';

vi.setConfig({ testTimeout: 30000 });

interface AufgabeAufruf {
  nummer: string;
  children: ReactNode;
  felder: { id: string; erwartet: number; toleranz?: number; beschriftung: ReactNode; fehlerbilder?: { wert: number; toleranz?: number; rueckmeldung: ReactNode }[] }[];
  hilfen: ReactNode[];
  loesung: ReactNode[];
}
interface FrageAufruf {
  nummer: string;
  children: ReactNode;
  optionen: { id: string; richtig: boolean; text: ReactNode; rueckmeldung: ReactNode }[];
  erklaerung: ReactNode;
}
const aufgaben: AufgabeAufruf[] = [];
const fragen: FrageAufruf[] = [];

vi.mock('../src/components/Aufgabe', () => ({
  Aufgabe: (p: AufgabeAufruf & { nummer: string | number }) => {
    aufgaben.push({ ...p, nummer: String(p.nummer) });
    return <div data-aufgabe={String(p.nummer)} />;
  },
}));
vi.mock('../src/components/Auswahlfrage', () => ({
  Auswahlfrage: (p: FrageAufruf) => {
    fragen.push(p);
    return <div data-frage={p.nummer} />;
  },
}));

function rendern(abschnitt: string | null = null): string {
  aufgaben.length = 0;
  fragen.length = 0;
  return renderToStaticMarkup(
    <AbschnittAnbieter value={abschnitt}>
      <Modul />
    </AbschnittAnbieter>,
  );
}
const feld = (nr: string, id: string) => aufgaben.find((a) => a.nummer === nr)!.felder.find((f) => f.id === id)!;
const MODULORDNER = 'content/modules/wendestellen-berechnen';
const alsText = (n: ReactNode) => renderToStaticMarkup(<>{n}</>);
const df = (f: Fn) => (x: number) => richardson(f, x);
const ddf = (f: Fn) => zweiteDifferenz(f);


describe('Metadaten und Darstellung', () => {
  it('Freigegeben im Themenbereich Differentialrechnung mit vier Abschnitten, jeweils nur der gewählte wird gezeigt', () => {
    expect(meta.id).toBe('wendestellen-berechnen');
    expect(meta.thema).toBe('differentialrechnung');
    expect(meta.status).toBe('freigegeben');
    expect(meta.bpe).toEqual(['12.6']);
    expect(meta.abschnitte.map((a) => a.id)).toEqual(['erklaeren', 'entdecken', 'ueberpruefen', 'zusammenfassung']);
    for (const a of meta.abschnitte) {
      const html = rendern(a.id);
      expect(html).toContain(`data-abschnitt="${a.id}"`);
      for (const b of meta.abschnitte.filter((x) => x.id !== a.id)) expect(html).not.toContain(`data-abschnitt="${b.id}"`);
    }
  });
  it('rendert ohne Formelfehler, ohne Gedankenstriche, mit der Fachsprache der Lehrkraft', () => {
    const html = rendern(null);
    expect(html).not.toContain('formel-fehler');
    expect(html).not.toContain('katex-error');
    for (const z of ['–', '—']) expect(html).not.toContain(z);
    expect(html).not.toMatch(/Graph(?!ik)/);
    expect(html).toContain('Schaubild');
    expect(html).not.toMatch(/Pi\b/);
    for (const d of readdirSync(MODULORDNER)) {
      const q = readFileSync(`${MODULORDNER}/${d}`, 'utf8');
      for (const z of ['–', '—']) expect(q, d).not.toContain(z);
      expect(q, d).not.toMatch(/<code>[^<]*\//);
      expect(q, d).not.toMatch(/\{KD?D?[FG]\}[,.;:?!)]/);
    }
  });
  it('Verweise auf andere Module nennen vorhandene Module und Abschnitte', () => {
    const ids = readdirSync('content/modules');
    for (const d of readdirSync(MODULORDNER).filter((x) => x.endsWith('.tsx'))) {
      const q = readFileSync(`${MODULORDNER}/${d}`, 'utf8');
      for (const m of q.matchAll(/<Modulverweis modul="([^"]+)"(?: abschnitt="([^"]+)")?/g)) {
        expect(ids, `${d}: ${m[1]}`).toContain(m[1]);
        if (m[2]) {
          const abschnitte = (JSON.parse(readFileSync(`content/modules/${m[1]}/meta.json`, 'utf8')) as { abschnitte: { id: string }[] }).abschnitte.map((a) => a.id);
          expect(abschnitte, `${d}: ${m[1]}/${m[2]}`).toContain(m[2]);
        }
      }
    }
  });
  it('Vorwissen wird verlinkt statt wiederholt', () => {
    const quelle = readdirSync(MODULORDNER).filter((d) => d.endsWith('.tsx')).map((d) => readFileSync(`${MODULORDNER}/${d}`, 'utf8')).join('\n');
    for (const m of ['grafisches-differenzieren', 'kurvendiskussion', 'extremstellen-berechnen', 'ausfuehrliche-kurvendiskussion']) expect(quelle, m).toContain(`modul="${m}"`);
  });
  it('Erklären: Ablauf, Sattelpunkt und f‴ gleich null, aber noch nicht die Beobachtungen aus dem Entdecken', () => {
    const erklaeren = rendern('erklaeren');
    for (const w of ['Der Ablauf', 'Notwendige Bedingung lösen', 'Hinreichende Bedingung prüfen', 'Sattelpunkt', 'Wendetangente', 'Wenn f‴ nicht entscheidet']) expect(erklaeren, w).toContain(w);
    expect(erklaeren).not.toContain('Tangentenlabor');
    expect(erklaeren).not.toContain('durchdringt das Schaubild: Auf der einen Seite');
    expect(erklaeren).not.toContain('Beobachtung vergleichen');
  });
  it('Entdecken: zwei Vermutungsfragen vor dem Labor, ein Labor, zwei Beobachtungen mit Schaubild', () => {
    const html = rendern('entdecken');
    expect((html.match(/class="labor"/g) ?? []).length).toBe(1);
    expect(html.indexOf('Vermutung')).toBeLessThan(html.indexOf('class="labor"'));
    expect((html.match(/Beobachtung vergleichen/g) ?? []).length).toBe(2);
    for (const w of ['Tangentenlabor', 'durchdringt', 'Steigung']) expect(html, w).toContain(w);
  });
  it('Zusammenfassung nennt Ablauf, Beispiel, Steigung auf dem Intervall und typische Fehler', () => {
    const zus = rendern('zusammenfassung');
    for (const w of ['Ablauf', 'Größte und kleinste Steigung', 'Typische Fehler', 'Das Beispiel', 'Extremstellen berechnen']) expect(zus, w).toContain(w);
  });
  it('Hilfen, Lösungswege, Beschriftungen, Antworten, Erklärungen und Fehlerbilder rendern ohne Formelfehler und ohne Gedankenstriche', () => {
    rendern(null);
    const teile: [string, ReactNode][] = [];
    for (const a of aufgaben) {
      teile.push([`${a.nummer} Text`, a.children]);
      a.hilfen.forEach((h, i) => teile.push([`${a.nummer} Hilfe ${i + 1}`, h]));
      a.loesung.forEach((s, i) => teile.push([`${a.nummer} Lösungsschritt ${i + 1}`, s]));
      a.felder.forEach((f) => {
        teile.push([`${a.nummer} Feld ${f.id}`, f.beschriftung]);
        f.fehlerbilder?.forEach((b, i) => teile.push([`${a.nummer} Fehlerbild ${f.id} ${i + 1}`, b.rueckmeldung]));
      });
    }
    for (const q of fragen) {
      teile.push([`${q.nummer} Frage`, q.children], [`${q.nummer} Erklärung`, q.erklaerung]);
      q.optionen.forEach((o) => teile.push([`${q.nummer} ${o.id} Text`, o.text], [`${q.nummer} ${o.id} Rückmeldung`, o.rueckmeldung]));
    }
    expect(teile.length).toBeGreaterThan(40);
    for (const [name, inhalt] of teile) {
      const html = alsText(inhalt);
      expect(html, name).not.toContain('formel-fehler');
      expect(html, name).not.toContain('katex-error');
      for (const z of ['–', '—']) expect(html, name).not.toContain(z);
    }
  });
  it('das Tangentenlabor rendert mit Schaubild, Legende, Tabelle und Bedienung ohne Formelfehler', () => {
    const html = renderToStaticMarkup(<Tangentenlabor />);
    expect(html).not.toContain('formel-fehler');
    expect(html).not.toContain('katex-error');
    expect((html.match(/role="img"/g) ?? []).length).toBe(1);
    for (const w of ['Legende', 'Lage von', 'Vorzeichen von', 'Zurücksetzen', 'durchdringt']) expect(html, w).toContain(w);
  });
});

describe('Aufgaben und Fragen', () => {
  beforeEach(() => {
    rendern(null);
  });
  it('Nummern, Hilfen und Lösungsschritte', () => {
    expect(aufgaben.map((a) => a.nummer)).toEqual(['1', '2', '3', '4']);
    expect(fragen.map((q) => q.nummer)).toEqual(['5', '6', '7']);
    for (const a of aufgaben) {
      expect(a.hilfen.length, a.nummer).toBeGreaterThanOrEqual(3);
      expect(a.loesung.length, a.nummer).toBeGreaterThanOrEqual(3);
    }
  });
  it('Auswahlfragen: genau eine richtige Antwort, vier Antworten, nicht immer an derselben Stelle, jede falsche Antwort mit Begründung', () => {
    const stellen = fragen.map((q) => {
      expect(q.optionen.filter((o) => o.richtig), q.nummer).toHaveLength(1);
      expect(q.optionen).toHaveLength(4);
      for (const o of q.optionen.filter((x) => !x.richtig)) expect(alsText(o.rueckmeldung).length, `${q.nummer} ${o.id}`).toBeGreaterThan(40);
      return q.optionen.findIndex((o) => o.richtig);
    });
    expect(new Set(stellen).size).toBeGreaterThan(1);
  });
  it('jeder Lösungsweg enthält ein Schaubild, jede Aufgabe ein Kontrollschaubild, die Fehlersuche ein Schaubild in der Erklärung', () => {
    for (const a of aufgaben) {
      expect(alsText(a.loesung), a.nummer).toContain('class="bild');
      expect(alsText(a.children), a.nummer).toContain('Schaubild zur Kontrolle einblenden');
    }
    expect(alsText(fragen.find((q) => q.nummer === '5')!.erklaerung)).toContain('class="bild');
  });
  it('Fehlerbilder: der falsche Wert ist wirklich falsch und bedeutet genau das, was die Rückmeldung sagt', () => {
    for (const a of aufgaben) {
      for (const f of a.felder) {
        for (const b of f.fehlerbilder ?? []) {
          const urteil = bewerte([{ id: f.id, erwartet: f.erwartet, toleranz: f.toleranz }], { [f.id]: String(b.wert).replace('.', ',') })[f.id];
          expect(urteil, `${a.nummer} ${f.id} ${b.wert}`).toBe('falsch');
        }
      }
    }
    expect(feld('1', 'yw').fehlerbilder![0]!.wert).toBeCloseTo(richardson(A1.f, 2), 4);
    expect(feld('1', 'm').fehlerbilder![0]!.wert).toBeCloseTo(ddf(A1.f)(2), 1);
    // n: y_W bzw. Vorzeichenfehler x + 2 statt x − 2: y = 3(x + 2) − 2 = 3x + 4
    expect(feld('1', 'n').fehlerbilder![0]!.wert).toBe(A1.wende.y);
    expect(feld('1', 'n').fehlerbilder![1]!.wert).toBe(A1.df(2) * 2 + A1.wende.y);
    expect(feld('2', 'm2').fehlerbilder![0]!.wert).toBeCloseTo(ddf(A2.f)(3), 1);
    expect(feld('2', 'm2').fehlerbilder![1]!.wert).toBe(A2.dddf(3));
    expect(feld('3', 'mmin').fehlerbilder![0]!.wert).toBe(A3.df(A3.a));
    expect(feld('3', 'xmax').fehlerbilder![0]!.wert).toBe(A3.lokalesMaximum.x);
    expect(feld('4', 'xw').fehlerbilder![0]!.wert).toBe(0);
    expect(feld('4', 'm').fehlerbilder![0]!.wert).toBeCloseTo(A4.ddf(1), 12);
  });
});

describe('Aufgabenwerte gegen unabhängige Ableitung, Bisektion und Abtastung', () => {
  beforeEach(() => {
    rendern(null);
  });
  it('Ableitungen aller Funktionen von Hand stimmen mit der numerischen Ableitung überein', () => {
    const tripel: [string, Fn, Fn, Fn, Fn, number, number][] = [
      ['E1', E1.f, E1.df, E1.ddf, E1.dddf, -1, 3],
      ['E2', E2.f, E2.df, E2.ddf, E2.dddf, -1, 3],
      ['A1', A1.f, A1.df, A1.ddf, A1.dddf, -1, 5],
      ['A2', A2.f, A2.df, A2.ddf, A2.dddf, -1.5, 5],
      ['A3', A3.f, A3.df, A3.ddf, A3.dddf, -0.5, 4],
      ['A4', A4.f, A4.df, A4.ddf, A4.dddf, -1, 4.5],
      ['V2', V2.f, V2.df, V2.ddf, () => 2, -1, 4],
      ['Fehler', F_FEHLER.f, F_FEHLER.df, F_FEHLER.ddf, () => 2, -1, 4],
    ];
    for (const [name, f, d1, d2, d3, a, b] of tripel) {
      for (const x of punkte(a, b, 36)) {
        expect(d1(x), `${name} f′ bei ${x}`).toBeCloseTo(richardson(f, x), 5);
        expect(d2(x), `${name} f″ bei ${x}`).toBeCloseTo(richardson(d1, x), 4);
        expect(d3(x), `${name} f‴ bei ${x}`).toBeCloseTo(richardson(d2, x), 3);
      }
    }
  });
  it('Erklären: Beispiel, Wendestelle, Wendetangente, Sattelpunkt', () => {
    const w = vorzeichenwechsel(E1.ddf, -1, 3);
    expect(w).toHaveLength(1);
    expect(w[0]).toBeCloseTo(E1.wende.x, 6);
    expect(E1.f(1)).toBe(E1.wende.y);
    expect(E1.df(1)).toBe(E1.wende.m);
    for (const x of punkte(-1, 3, 20)) expect(E1.tangente(x)).toBeCloseTo(E1.wende.m * (x - 1) + E1.wende.y, 10);
    expect(E1.tangente(0)).toBe(E1.wende.n);
    expect(E1.dddf(1)).not.toBe(0);
    // Beobachtung 1: links von W liegt K_f unterhalb der Wendetangente, rechts davon oberhalb
    expect(E1.f(0.5) - E1.tangente(0.5)).toBeLessThan(0);
    expect(E1.f(1.5) - E1.tangente(1.5)).toBeGreaterThan(0);
    // Sattelpunkt: f′ = 0, Wendestelle
    expect(E2.df(1)).toBe(0);
    expect(E2.ddf(1)).toBe(0);
    expect(E2.f(1)).toBe(E2.sattel.y);
    expect(vorzeichenwechsel(E2.ddf, -1, 3)).toHaveLength(1);
    expect(E2.df(0)).toBeGreaterThan(0);
    expect(E2.df(2)).toBeGreaterThan(0);
  });
  it('1: Wendestelle gegen Bisektion, Wendepunkt, Steigung, Achsenabschnitt', () => {
    const nullen = vorzeichenwechsel(ddf(A1.f), -1, 5);
    expect(nullen).toHaveLength(1);
    expect(nullen[0]).toBeCloseTo(feld('1', 'xw').erwartet, 3);
    expect(A1.f(nullen[0]!)).toBeCloseTo(feld('1', 'yw').erwartet, 3);
    expect(richardson(A1.f, nullen[0]!)).toBeCloseTo(feld('1', 'm').erwartet, 3);
    // Tangente y = m x + n geht durch W und hat die Steigung m
    expect(feld('1', 'm').erwartet * 2 + feld('1', 'n').erwartet).toBeCloseTo(feld('1', 'yw').erwartet, 10);
    // K_f liegt links der Wendestelle auf der einen und rechts auf der anderen Seite der Tangente
    const t = (x: number) => 3 * x - 8;
    expect(A1.f(1.5) - t(1.5)).toBeGreaterThan(0);
    expect(A1.f(2.5) - t(2.5)).toBeLessThan(0);
  });
  it('2: Wendestellen mit f‴ ungleich null, ein Sattelpunkt, zweite Wendestelle mit Steigung', () => {
    const nullen = alleNullstellen(ddf(A2.f), -1.5, 5);
    expect(nullen).toHaveLength(feld('2', 'n').erwartet);
    expect(vorzeichenwechsel(ddf(A2.f), -1.5, 5)).toHaveLength(2);
    expect(nullen[0]).toBeCloseTo(0, 2);
    expect(nullen[1]).toBeCloseTo(feld('2', 'x2').erwartet, 2);
    expect(A2.f(nullen[1]!)).toBeCloseTo(feld('2', 'y2').erwartet, 1);
    expect(richardson(A2.f, nullen[1]!)).toBeCloseTo(feld('2', 'm2').erwartet, 2);
    expect(A2.dddf(0)).not.toBe(0);
    expect(A2.dddf(3)).not.toBe(0);
    const sattel = A2.wendeStellen.filter((x) => Math.abs(richardson(A2.f, x)) < 1e-3);
    expect(sattel).toHaveLength(feld('2', 's').erwartet);
    // Sattelpunkt: f′ bleibt links und rechts von 0 negativ
    expect(A2.df(-0.5)).toBeLessThan(0);
    expect(A2.df(0.5)).toBeLessThan(0);
    // y-Wert und Steigung sind verschieden, damit Verwechslungen auffallen
    expect(A2.zweite.y).not.toBe(A2.zweite.m);
    expect(A1.wende.y).not.toBe(A1.wende.m);
  });
  it('3: größte und kleinste Steigung auf [−0,5; 4] gegen dichte Abtastung von f′', () => {
    const w = punkte(A3.a, A3.b, 40000).map((x) => ({ x, m: richardson(A3.f, x) }));
    const g = w.reduce((p, q) => (q.m > p.m ? q : p));
    const k = w.reduce((p, q) => (q.m < p.m ? q : p));
    expect(g.x).toBeCloseTo(feld('3', 'xmax').erwartet, 3);
    expect(g.m).toBeCloseTo(feld('3', 'mmax').erwartet, 2);
    expect(k.x).toBeCloseTo(feld('3', 'xmin').erwartet, 2);
    expect(k.m).toBeCloseTo(feld('3', 'mmin').erwartet, 2);
    // Wendestellen im Inneren: 0 und 2, die größte Steigung liegt am Rand, die kleinste an einer Wendestelle
    expect(vorzeichenwechsel(ddf(A3.f), A3.a, A3.b)).toHaveLength(2);
    expect(A3.df(0)).toBe(0);
    expect(A3.df(4)).toBeGreaterThan(A3.df(0));
  });
  it('4: Wendestelle, y-Wert und Steigung mit Rundung auf zwei Nachkommastellen', () => {
    const nullen = vorzeichenwechsel(ddf(A4.f), -1, 4.5);
    expect(nullen).toHaveLength(1);
    expect(nullen[0]).toBeCloseTo(feld('4', 'xw').erwartet, 3);
    expect(A4.f(1)).toBeCloseTo(feld('4', 'yw').erwartet, 10);
    expect(richardson(A4.f, 1)).toBeCloseTo(feld('4', 'm').erwartet, 5);
    const pruefe = (id: string, text: string) => bewerte([{ id, erwartet: feld('4', id).erwartet, toleranz: feld('4', id).toleranz }], { [id]: text })[id];
    expect(pruefe('yw', '0,74')).toBe('richtig');
    expect(pruefe('yw', '0,73')).toBe('falsch');
    expect(pruefe('m', '-0,37')).toBe('richtig');
    expect(pruefe('m', '-0,36')).toBe('falsch');
    expect(pruefe('xw', '1')).toBe('richtig');
  });
  it('Fehlersuche: f(x) = x³/3 − 2x² + 3x hat die Wendetangente y = −x + 8/3, der Fehler steht in Zeile 4', () => {
    const q = fragen.find((x) => x.nummer === '5')!;
    expect(alsText(q.optionen.find((o) => o.richtig)!.text)).toContain('Zeile 4');
    expect(vorzeichenwechsel(ddf(F_FEHLER.f), -1, 4)[0]).toBeCloseTo(2, 3);
    expect(F_FEHLER.f(2)).toBeCloseTo(F_FEHLER.wende.y, 12);
    expect(richardson(F_FEHLER.f, 2)).toBeCloseTo(F_FEHLER.wende.m, 5);
    expect(F_FEHLER.richtig(2)).toBeCloseTo(F_FEHLER.f(2), 12);
    expect(F_FEHLER.ddf(2)).toBe(0);
    expect(F_FEHLER.falsch(2)).toBeCloseTo(F_FEHLER.f(2), 12);
    expect(F_FEHLER.falsch(0)).not.toBeCloseTo(F_FEHLER.richtig(0), 3);
  });
  it('Frage 6: x³ erfüllt alle drei Bedingungen des Sattelpunkts; Frage 7: x⁴ hat f″ ≥ 0', () => {
    const f = (x: number) => x ** 3;
    expect(richardson(f, 0)).toBeCloseTo(0, 6);
    expect(ddf(f)(0)).toBeCloseTo(0, 4);
    expect(richardson(ddf(f), 0)).toBeCloseTo(6, 1);
    const v = (x: number) => x ** 4;
    for (const x of punkte(-2, 2, 40)) expect(ddf(v)(x)).toBeGreaterThanOrEqual(-1e-6);
    expect(vorzeichenwechsel(ddf(v), -2, 2)).toHaveLength(0);
    // f‴(0) = 0 und doch Wendepunkt bei x⁵
    const w = (x: number) => x ** 5;
    expect(vorzeichenwechsel(ddf(w), -2, 2)).toHaveLength(1);
  });
  it('Entdecken, Vermutung 2: größte Steigung am Rand, kleinste an der Wendestelle', () => {
    const w = punkte(V2.a, V2.b, 20000).map((x) => ({ x, m: richardson(V2.f, x) }));
    const g = w.reduce((p, q) => (q.m > p.m ? q : p));
    const k = w.reduce((p, q) => (q.m < p.m ? q : p));
    expect(g.x).toBeCloseTo(V2.groesst.x, 3);
    expect(g.m).toBeCloseTo(V2.groesst.m, 3);
    expect(k.x).toBeCloseTo(V2.kleinst.x, 2);
    expect(k.m).toBeCloseTo(V2.kleinst.m, 3);
    expect(V2.df(V2.a)).toBe(V2.randLinks.m);
  });
});

describe('Schaubilder', () => {
  const alleDaten = (): [string, MessbildDaten][] => {
    const r: [string, MessbildDaten][] = [];
    for (const [name, wert] of Object.entries(B)) {
      if (wert && typeof wert === 'object' && 'kurven' in wert) r.push([name, wert as MessbildDaten]);
      else if (wert && typeof wert === 'object' && 'oben' in wert && 'unten' in wert) {
        const p = wert as PaarDaten | DreiDaten;
        r.push([`${name} oben`, p.oben], [`${name} unten`, p.unten]);
        if ('mitte' in p) r.push([`${name} mitte`, p.mitte]);
      }
    }
    return r;
  };
  it('jedes Schaubild hat eine Beschreibung ohne Gedankenstriche', () => {
    const daten = alleDaten();
    expect(daten.length).toBeGreaterThanOrEqual(14);
    for (const [name, d] of daten) {
      expect(d.beschreibung.length, name).toBeGreaterThan(30);
      for (const z of ['–', '—']) expect(d.beschreibung, name).not.toContain(z);
    }
  });
  it('alle markierten Punkte liegen innerhalb des Fensters und auf der Kurve', () => {
    for (const [name, d] of alleDaten()) {
      const [xmin, xmax, ymin, ymax] = d.bereich;
      for (const p of d.punkte ?? []) {
        expect(p.x, name).toBeGreaterThanOrEqual(xmin);
        expect(p.x, name).toBeLessThanOrEqual(xmax);
        expect(p.y, name).toBeGreaterThanOrEqual(ymin);
        expect(p.y, name).toBeLessThanOrEqual(ymax);
        expect(Math.abs(d.kurven[0]!.f(p.x) - p.y), `${name} ${p.text} bei ${p.x}`).toBeLessThan(1e-9);
      }
    }
  });
  it('Kontrollschaubilder zeigen die Punkte der Lösung', () => {
    const p = (d: MessbildDaten) => (d.punkte ?? []).map((q) => [q.text, q.x]);
    expect(p(B.BILD_A1)).toEqual([['W', 2]]);
    expect(p(B.BILD_A2)).toEqual([['S', 0], ['W', 3]]);
    expect(p(B.BILD_A3).map((q) => q[0])).toEqual(['R', 'H', 'T', 'R']);
    expect(p(B.BILD_A4)).toEqual([['W', 1]]);
    expect(p(B.BILD_E1_TANGENTE).map((q) => q[0])).toEqual(['W', 'H', 'T']);
    expect(p(B.BILD_V2).map((q) => q[0])).toEqual(['R', 'T', 'R']);
  });
  it('Tangenten in den Bildern gehen durch den Wendepunkt und haben die berechnete Steigung', () => {
    const g = (d: MessbildDaten) => d.kurven[1]!.f;
    expect(g(B.BILD_E1_TANGENTE)(1)).toBeCloseTo(E1.wende.y, 10);
    expect(g(B.BILD_A1)(2)).toBeCloseTo(A1.wende.y, 10);
    expect(g(B.BILD_A1)(3) - g(B.BILD_A1)(2)).toBeCloseTo(A1.wende.m, 10);
    expect(g(B.BILD_A4)(1)).toBeCloseTo(A4.wende.y, 10);
    expect(g(B.BILD_A4)(2) - g(B.BILD_A4)(1)).toBeCloseTo(A4.wende.m, 10);
    expect(g(B.BILD_FEHLER)(0)).toBeCloseTo(8 / 3, 10);
  });
});
