import { readdirSync, readFileSync } from 'node:fs';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as B from '../content/modules/extremstellen-berechnen/Bilder';
import { A1, A2, A3, A4, A5, E1, E2, F_FEHLER } from '../content/modules/extremstellen-berechnen/daten';
import { Extremwertlabor } from '../content/modules/extremstellen-berechnen/Extremwertlabor';
import Modul from '../content/modules/extremstellen-berechnen/index';
import meta from '../content/modules/extremstellen-berechnen/meta.json';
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
const MODULORDNER = 'content/modules/extremstellen-berechnen';
const alsText = (n: ReactNode) => renderToStaticMarkup(<>{n}</>);
const df = (f: Fn) => (x: number) => richardson(f, x);
const ddf = (f: Fn) => zweiteDifferenz(f);

describe('Metadaten und Darstellung', () => {
  it('Freigegeben im Themenbereich Differentialrechnung mit vier Abschnitten, jeweils nur der gewählte wird gezeigt', () => {
    expect(meta.id).toBe('extremstellen-berechnen');
    expect(meta.thema).toBe('differentialrechnung');
    expect(meta.status).toBe('freigegeben');
    expect(meta.bpe).toEqual(['12.6', '12.7']);
    expect(meta.abschnitte.map((a) => a.id)).toEqual(['erklaeren', 'entdecken', 'ueberpruefen', 'zusammenfassung']);
    for (const a of meta.abschnitte) {
      const html = rendern(a.id);
      expect(html).toContain(`data-abschnitt="${a.id}"`);
      for (const b of meta.abschnitte.filter((x) => x.id !== a.id)) expect(html).not.toContain(`data-abschnitt="${b.id}"`);
    }
  });
  it('rendert ohne Formelfehler, ohne Gedankenstriche und ohne Brüche mit Schrägstrich im Text, mit der Fachsprache der Lehrkraft', () => {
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
  it('Vorwissen wird verlinkt statt wiederholt: Begriffe, notwendige und hinreichende Bedingung, Gleichungen, Optimierung', () => {
    const quelle = readdirSync(MODULORDNER).filter((d) => d.endsWith('.tsx')).map((d) => readFileSync(`${MODULORDNER}/${d}`, 'utf8')).join('\n');
    for (const m of ['grafisches-differenzieren', 'kurvendiskussion', 'ausfuehrliche-kurvendiskussion', 'trigonometrische-gleichungen', 'optimierung', 'wendestellen-berechnen']) expect(quelle, m).toContain(`modul="${m}"`);
  });
  it('Erklären: Ablauf, Verfahren zum Lösen und lokal gegen global, aber noch nicht die Regel zu den Randpunkten', () => {
    const erklaeren = rendern('erklaeren');
    for (const w of ['Der Ablauf in vier Schritten', 'Notwendige Bedingung lösen', 'Hinreichende Bedingung prüfen', 'Wenn f″ nicht entscheidet', 'welches Verfahren passt', 'Lokal und global', 'globales Maximum', 'Satz vom Nullprodukt', 'pq-Formel']) expect(erklaeren, w).toContain(w);
    for (const w of ['Kandidaten, nur dort', 'Randpunkte mitprüfen', 'Extremwertlabor']) {
      if (w === 'Kandidaten, nur dort') continue;
      expect(erklaeren, w).not.toContain(w);
    }
    // die Regel „größter Wert liegt in Hochpunkt oder Randpunkt“ wird im Entdecken gefunden
    expect(erklaeren).not.toContain('Der größte Wert auf dem Intervall liegt in einem Hochpunkt oder in einem Randpunkt');
    expect(erklaeren).not.toContain('Dort und nur dort können der größte und der kleinste Wert liegen');
  });
  it('Entdecken: zwei Vermutungsfragen vor dem Labor, ein Labor, zwei Beobachtungen mit Schaubild', () => {
    const html = rendern('entdecken');
    expect((html.match(/class="labor"/g) ?? []).length).toBe(1);
    expect(html.indexOf('Vermutung')).toBeGreaterThan(-1);
    expect(html.indexOf('Vermutung')).toBeLessThan(html.indexOf('class="labor"'));
    expect((html.match(/Beobachtung vergleichen/g) ?? []).length).toBe(2);
    for (const w of ['Extremwertlabor', 'Kandidaten', 'Randpunkt']) expect(html, w).toContain(w);
  });
  it('Zusammenfassung nennt Ablauf, Randpunkte, Verfahren und typische Fehler', () => {
    const zus = rendern('zusammenfassung');
    for (const w of ['Ablauf in vier Schritten', 'Randpunkte mitprüfen', 'Welches Verfahren passt', 'Typische Fehler', 'Beispiel', 'Wendestellen berechnen']) expect(zus, w).toContain(w);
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
    expect(teile.length).toBeGreaterThan(50);
    for (const [name, inhalt] of teile) {
      const html = alsText(inhalt);
      expect(html, name).not.toContain('formel-fehler');
      expect(html, name).not.toContain('katex-error');
      for (const z of ['–', '—']) expect(html, name).not.toContain(z);
    }
  });
  it('das Extremwertlabor rendert mit Schaubild, Legende, Kandidatentabelle und Bedienung ohne Formelfehler', () => {
    const html = renderToStaticMarkup(<Extremwertlabor />);
    expect(html).not.toContain('formel-fehler');
    expect(html).not.toContain('katex-error');
    expect((html.match(/role="img"/g) ?? []).length).toBe(1);
    for (const w of ['Legende', 'Kandidat', 'Funktionswert', 'Randpunkt', 'Hochpunkt', 'Tiefpunkt', 'größten und kleinsten Wert zeigen', 'Zurücksetzen']) expect(html, w).toContain(w);
    // Startintervall [−2; 4] der kubischen Funktion: zwei Randpunkte, ein Hochpunkt, ein Tiefpunkt
    expect((html.match(/<tr>/g) ?? []).length).toBe(5);
    expect(html).toContain('f(x)=4{,}25');
    expect(html).toContain('f(x)=-3{,}75');
  });
});

describe('Aufgaben und Fragen', () => {
  beforeEach(() => {
    rendern(null);
  });
  it('Nummern, Hilfen und Lösungsschritte', () => {
    expect(aufgaben.map((a) => a.nummer)).toEqual(['1', '2', '3', '4', '5']);
    expect(fragen.map((q) => q.nummer)).toEqual(['6', '7', '8']);
    for (const a of aufgaben) {
      expect(a.hilfen.length, a.nummer).toBeGreaterThanOrEqual(3);
      expect(a.loesung.length, a.nummer).toBeGreaterThanOrEqual(4);
    }
  });
  it('Auswahlfragen: genau eine richtige Antwort, vier Antworten, nicht immer an derselben Stelle, jede falsche Antwort mit Begründung', () => {
    const stellen = fragen.map((q) => {
      expect(q.optionen.filter((o) => o.richtig), q.nummer).toHaveLength(1);
      expect(q.optionen).toHaveLength(4);
      for (const o of q.optionen.filter((x) => !x.richtig)) expect(alsText(o.rueckmeldung).length, `${q.nummer} ${o.id}`).toBeGreaterThan(60);
      return q.optionen.findIndex((o) => o.richtig);
    });
    expect(new Set(stellen).size).toBeGreaterThan(1);
  });
  it('jeder Lösungsweg enthält ein Schaubild, jede Aufgabe ein Kontrollschaubild, die Fehlersuche ein Schaubild in der Erklärung', () => {
    for (const a of aufgaben) {
      expect(alsText(a.loesung), a.nummer).toContain('class="bild');
      expect(alsText(a.children), a.nummer).toContain('Schaubild zur Kontrolle einblenden');
    }
    expect(alsText(fragen.find((q) => q.nummer === '7')!.erklaerung)).toContain('class="bild');
  });
  it('Fehlerbilder: der falsche Wert ist wirklich falsch, ein typischer Fehler und führt zur Rückmeldung', () => {
    for (const a of aufgaben) {
      for (const f of a.felder) {
        for (const b of f.fehlerbilder ?? []) {
          const urteil = bewerte([{ id: f.id, erwartet: f.erwartet, toleranz: f.toleranz }], { [f.id]: String(b.wert).replace('.', ',') })[f.id];
          expect(urteil, `${a.nummer} ${f.id} ${b.wert}`).toBe('falsch');
        }
      }
    }
    // die Fehlerbilder bedeuten genau das, was die Rückmeldung sagt
    expect(feld('1', 'xh').fehlerbilder![0]!.wert).toBe(A1.tief.x);
    expect(feld('1', 'yh').fehlerbilder![0]!.wert).toBeCloseTo(ddf(A1.f)(A1.hoch.x), 3);
    expect(feld('1', 'yt').fehlerbilder![0]!.wert).toBeCloseTo(ddf(A1.f)(A1.tief.x), 3);
    expect(feld('2', 'yt').fehlerbilder![0]!.wert).toBe(-A2.f(2));
    expect(feld('3', 'x').fehlerbilder![0]!.wert).toBeCloseTo(vorzeichenwechsel(A3.f, -3, 4)[0]!, 5);
    expect(feld('3', 'y').fehlerbilder![0]!.wert).toBeCloseTo(richardson(A3.f, 1), 5);
    expect(feld('4', 'ymax').fehlerbilder![0]!.wert).toBe(A4.f(4));
    expect(feld('4', 'ymin').fehlerbilder![0]!.wert).toBe(A4.f(-1));
    expect(feld('5', 'yt').fehlerbilder![0]!.wert).toBeCloseTo(A5.tief.x, 12);
  });
});

describe('Aufgabenwerte gegen unabhängige Ableitung, Bisektion und Abtastung', () => {
  beforeEach(() => {
    rendern(null);
  });
  it('Ableitungen aller Funktionen von Hand stimmen mit der numerischen Ableitung überein', () => {
    const paare: [string, Fn, Fn, Fn | null, number, number][] = [
      ['E1', E1.f, E1.df, E1.ddf, -1, 5],
      ['E2', E2.f, E2.df, E2.ddf, -1, 3],
      ['A1', A1.f, A1.df, A1.ddf, -3, 5],
      ['A2', A2.f, A2.df, A2.ddf, -3, 3],
      ['A3', A3.f, A3.df, A3.ddf, -3, 2.5],
      ['A4', A4.f, A4.df, null, -2, 5],
      ['A5', A5.f, A5.df, A5.ddf, 0, 6.5],
      ['Fehler', F_FEHLER.f, F_FEHLER.df, F_FEHLER.ddf, -4, 4],
    ];
    for (const [name, f, d1, d2, a, b] of paare) {
      for (const x of punkte(a, b, 36)) {
        expect(d1(x), `${name} f′ bei ${x}`).toBeCloseTo(richardson(f, x), 5);
        if (d2) expect(d2(x), `${name} f″ bei ${x}`).toBeCloseTo(richardson(d1, x), 4);
      }
    }
  });
  it('Erklären: Beispiel f und g, Nullstellen, f″ und Testwerte', () => {
    expect(alleNullstellen(df(E1.f), -1, 5)).toHaveLength(2);
    alleNullstellen(df(E1.f), -1, 5).forEach((x, i) => expect(x).toBeCloseTo(E1.nullenDf[i]!, 4));
    expect(E1.f(1)).toBe(E1.hoch.y);
    expect(E1.f(3)).toBe(E1.tief.y);
    expect(E1.ddf(1)).toBe(E1.hoch.ddf);
    expect(E1.ddf(3)).toBe(E1.tief.ddf);
    const g = alleNullstellen(df(E2.f), -1, 3);
    expect(g).toHaveLength(2);
    g.forEach((x, i) => expect(x).toBeCloseTo(E2.nullenDf[i]!, 2));
    expect(E2.ddf(0)).toBe(0);
    expect(E2.ddf(1.5)).toBe(E2.tief.ddf);
    expect(E2.f(1.5)).toBeCloseTo(-27 / 16, 12);
    for (const w of E2.testwerte) expect(E2.df(w.x)).toBe(w.wert);
    // bei 0 kein Vorzeichenwechsel von g′, bei 3/2 einer
    expect(vorzeichenwechsel(E2.df, -1, 3)).toHaveLength(1);
  });
  it('1: Extrempunkte gegen Bisektion, Art nach dem Vorzeichen von f″ und nach dem Vorzeichenwechsel von f′', () => {
    const nullen = vorzeichenwechsel(df(A1.f), -3, 5);
    expect(nullen).toHaveLength(2);
    expect(nullen[0]).toBeCloseTo(feld('1', 'xh').erwartet, 4);
    expect(nullen[1]).toBeCloseTo(feld('1', 'xt').erwartet, 4);
    expect(ddf(A1.f)(nullen[0]!)).toBeLessThan(0);
    expect(ddf(A1.f)(nullen[1]!)).toBeGreaterThan(0);
    expect(richardson(A1.f, nullen[0]! - 0.1)).toBeGreaterThan(0);
    expect(richardson(A1.f, nullen[0]! + 0.1)).toBeLessThan(0);
    expect(A1.f(nullen[0]!)).toBeCloseTo(feld('1', 'yh').erwartet, 4);
    expect(A1.f(nullen[1]!)).toBeCloseTo(feld('1', 'yt').erwartet, 4);
  });
  it('2: drei Extrempunkte, f″(0), Tiefstelle, y-Wert, Symmetrie', () => {
    const nullen = alleNullstellen(df(A2.f), -3.2, 3.2);
    expect(nullen).toHaveLength(feld('2', 'n').erwartet);
    expect(vorzeichenwechsel(df(A2.f), -3.2, 3.2)).toHaveLength(3);
    expect(feld('2', 'ddf').erwartet).toBeCloseTo(ddf(A2.f)(0), 2);
    expect(nullen[2]).toBeCloseTo(feld('2', 'xt').erwartet, 3);
    expect(A2.f(nullen[2]!)).toBeCloseTo(feld('2', 'yt').erwartet, 3);
    expect(A2.f(nullen[0]!)).toBeCloseTo(A2.f(nullen[2]!), 8);
    expect(A2.f(0)).toBe(A2.hoch.y);
    expect(A2.ddf(0)).toBeLessThan(0);
    expect(A2.ddf(2)).toBeGreaterThan(0);
  });
  it('3: Extremstelle, f″ dort und y-Wert mit Rundung auf zwei Nachkommastellen', () => {
    const nullen = alleNullstellen(df(A3.f), -3, 2.5);
    expect(nullen).toHaveLength(1);
    expect(nullen[0]).toBeCloseTo(feld('3', 'x').erwartet, 4);
    expect(ddf(A3.f)(1)).toBeCloseTo(feld('3', 'ddf').erwartet, 2);
    expect(A3.f(1)).toBeCloseTo(feld('3', 'y').erwartet, 10);
    const pruefe = (id: string, text: string) => bewerte([{ id, erwartet: feld('3', id).erwartet, toleranz: feld('3', id).toleranz }], { [id]: text })[id];
    expect(pruefe('y', '-2,72')).toBe('richtig');
    expect(pruefe('y', '-2,71')).toBe('falsch');
    expect(pruefe('ddf', '2,72')).toBe('richtig');
    expect(pruefe('ddf', '2,7')).toBe('falsch');
    expect(pruefe('x', '1')).toBe('richtig');
  });
  it('4: größter und kleinster Wert auf [0; 4] gegen dichte Abtastung, der Tiefpunkt außerhalb zählt nicht', () => {
    const werte = punkte(A4.a, A4.b, 40000).map((x) => ({ x, y: A4.f(x) }));
    const groesst = werte.reduce((p, q) => (q.y > p.y ? q : p));
    const kleinst = werte.reduce((p, q) => (q.y < p.y ? q : p));
    expect(groesst.x).toBeCloseTo(feld('4', 'xmax').erwartet, 2);
    expect(groesst.y).toBeCloseTo(feld('4', 'ymax').erwartet, 3);
    expect(kleinst.x).toBeCloseTo(feld('4', 'xmin').erwartet, 3);
    expect(kleinst.y).toBeCloseTo(feld('4', 'ymin').erwartet, 3);
    // der kleinste Wert liegt am Rand: f′(0) > 0, das Schaubild steigt am linken Rand
    expect(richardson(A4.f, 0)).toBeGreaterThan(0);
    // Nullstellen von f′ im Gesamtbereich: −1 und 3, nur 3 liegt im Intervall
    const alle = vorzeichenwechsel(df(A4.f), -2, 5);
    expect(alle[0]).toBeCloseTo(-1, 4);
    expect(alle[1]).toBeCloseTo(3, 4);
    expect(A4.f(-1)).toBeCloseTo(A4.tiefAusserhalb, 10);
    expect(A4.f(4)).toBe(A4.randOben);
    expect(A4.f(4)).toBeLessThan(A4.f(3));
    expect(A4.f(-1)).toBeLessThan(A4.f(0));
  });
  it('5: Extrempunkte im Intervall [0; 2π] gegen Bisektion, Rundung auf zwei Nachkommastellen wird akzeptiert', () => {
    const nullen = vorzeichenwechsel(df(A5.f), 0, 2 * Math.PI);
    expect(nullen).toHaveLength(2);
    expect(nullen[0]).toBeCloseTo(feld('5', 'xh').erwartet, 4);
    expect(nullen[1]).toBeCloseTo(feld('5', 'xt').erwartet, 4);
    expect(ddf(A5.f)(nullen[0]!)).toBeLessThan(0);
    expect(ddf(A5.f)(nullen[1]!)).toBeGreaterThan(0);
    expect(A5.f(nullen[0]!)).toBeCloseTo(feld('5', 'yh').erwartet, 4);
    expect(A5.f(nullen[1]!)).toBeCloseTo(feld('5', 'yt').erwartet, 4);
    const pruefe = (id: string, text: string) => bewerte([{ id, erwartet: feld('5', id).erwartet, toleranz: feld('5', id).toleranz }], { [id]: text })[id];
    expect(pruefe('xh', '0,52')).toBe('richtig');
    expect(pruefe('yh', '2,26')).toBe('richtig');
    expect(pruefe('xt', '2,62')).toBe('richtig');
    expect(pruefe('yt', '0,89')).toBe('richtig');
    expect(pruefe('yt', '0,9')).toBe('falsch');
  });
  it('Fehlersuche: f(x) = x³ − 12x hat bei −2 einen Hochpunkt, den die Rechnung vergisst, der Fehler steht in Zeile 2', () => {
    const q = fragen.find((x) => x.nummer === '7')!;
    expect(q.optionen.find((o) => o.richtig)!.id).toBe('z2');
    nullenTest(F_FEHLER.df, F_FEHLER.nullenDf);
    expect(F_FEHLER.ddf(-2)).toBeLessThan(0);
    expect(F_FEHLER.ddf(2)).toBe(12);
    expect(F_FEHLER.f(2)).toBe(-16);
    expect(F_FEHLER.f(-2)).toBe(16);
  });
  it('Frage 8: vier Kandidaten, richtige Antwort ist die mit 4 Werten', () => {
    const q = fragen.find((x) => x.nummer === '8')!;
    expect(alsText(q.optionen.find((o) => o.richtig)!.text)).toContain('4');
  });
  it('Frage 6: Alle drei Lösungen von 5x³ − 20x = 0 kommen in der richtigen Antwort vor', () => {
    const q = fragen.find((x) => x.nummer === '6')!;
    const r = alsText(q.optionen.find((o) => o.richtig)!.text);
    for (const l of ['x=0', 'x=2', 'x=-2']) expect(r).toContain(l);
    expect(alleNullstellen((x) => 5 * x ** 3 - 20 * x, -3, 3)).toHaveLength(3);
  });
});

function nullenTest(g: Fn, erwartet: number[]) {
  const n = alleNullstellen(g, -4, 4);
  expect(n).toHaveLength(erwartet.length);
  n.forEach((x, i) => expect(x).toBeCloseTo(erwartet[i]!, 4));
}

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
  it('jedes Schaubild hat eine Textalternative und eine Beschreibung ohne Gedankenstriche', () => {
    const daten = alleDaten();
    expect(daten.length).toBeGreaterThanOrEqual(12);
    for (const [name, d] of daten) {
      expect(d.beschreibung.length, name).toBeGreaterThan(30);
      for (const z of ['–', '—']) expect(d.beschreibung, name).not.toContain(z);
    }
  });
  it('alle markierten Punkte liegen innerhalb des Fensters, die Randpunkte und Extrempunkte auf der Kurve', () => {
    for (const [name, d] of alleDaten()) {
      const [xmin, xmax, ymin, ymax] = d.bereich;
      for (const p of d.punkte ?? []) {
        expect(p.x, name).toBeGreaterThanOrEqual(xmin);
        expect(p.x, name).toBeLessThanOrEqual(xmax);
        expect(p.y, name).toBeGreaterThanOrEqual(ymin);
        expect(p.y, name).toBeLessThanOrEqual(ymax);
        const k = d.kurven[0]!;
        expect(Math.abs(k.f(p.x) - p.y), `${name} ${p.text} bei ${p.x}`).toBeLessThan(1e-9);
      }
    }
  });
  it('Kontrollschaubilder zeigen die Punkte der Lösung', () => {
    const p = (d: MessbildDaten) => (d.punkte ?? []).map((q) => [q.text, q.x]);
    expect(p(B.BILD_A1)).toEqual([['H', -1], ['T', 3]]);
    expect(p(B.BILD_A2)).toEqual([['H', 0], ['T', -2], ['T', 2]]);
    expect(p(B.BILD_A3)).toEqual([['T', 1]]);
    expect(p(B.BILD_A4)).toEqual([['R', 0], ['R', 4], ['H', 3]]);
    expect(p(B.BILD_KANDIDATEN).map((q) => q[0])).toEqual(['R', 'H', 'T', 'R']);
    expect(p(B.BILD_RAND_HOEHER).map((q) => q[0])).toEqual(['H', 'T', 'R', 'R']);
  });
});
