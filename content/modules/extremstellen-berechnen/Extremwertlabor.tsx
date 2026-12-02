import type { Board } from 'jsxgraph';
import { useState } from 'react';
import { Formel } from '@/components/Formel';
import { BLAU, GRUEN, ORANGE, SCHWARZ } from '@/components/Messbild';
import { Regler } from '@/components/Regler';
import { Zeichenbrett } from '@/components/Zeichenbrett';
import { EXTREM_FUNKTIONEN, findeExtremFunktion, globaleExtrema, kandidaten, type ExtremFunktion, type Kandidat } from '@/lib/extremwerte';
import { zahlText, zahlTex } from '@/lib/zahlen';

const MAX_PUNKTE = 6;
const GRAU = '#94A3B8';
const stil = { highlight: false, fixed: true };

interface Zustand {
  fn: ExtremFunktion;
  a: number;
  b: number;
  kand: Kandidat[];
  groesst: number;
  kleinst: number;
  werte: boolean;
}

const ART_TEXT: Record<Kandidat['art'], string> = { rand: 'Randpunkt', hoch: 'Hochpunkt', tief: 'Tiefpunkt', beruehr: 'f′ = 0 ohne Vorzeichenwechsel' };

/**
 * Labor zu Extremwerten auf einem Intervall [a; b]: K_f ist nur auf dem Intervall kräftig gezeichnet, die Randpunkte (schwarze Quadrate)
 * und die Stellen mit f′ = 0 im Inneren (blaue Punkte) sind die Kandidaten. Die Tabelle nennt ihre Funktionswerte, auf Wunsch zeigen
 * zwei Linien den größten und den kleinsten Wert. Die Ableitungen und Nullstellen sind von Hand bestimmt und im Test geprüft.
 */
export function Extremwertlabor({ start = 'kubisch' }: { start?: string }) {
  const [id, setId] = useState(start);
  const f0 = findeExtremFunktion(start);
  const [a, setA] = useState(f0.aStart);
  const [b, setB] = useState(f0.bStart);
  const [werte, setWerte] = useState(false);
  const fn = findeExtremFunktion(id);
  const aa = Math.min(Math.max(a, fn.xMin), fn.xMax - fn.schritt);
  const bb = Math.max(Math.min(b, fn.xMax), aa + fn.schritt);
  const kand = kandidaten(fn, aa, bb);
  const g = globaleExtrema(fn, aa, bb);
  const z: Zustand = { fn, a: aa, b: bb, kand, groesst: g.groesst, kleinst: g.kleinst, werte };

  const wechsle = (neu: string) => {
    const n = findeExtremFunktion(neu);
    setId(neu);
    setA(n.aStart);
    setB(n.bStart);
  };

  const beschreibung = `Schaubild K f von f(x) gleich ${fn.sprech}, kräftig gezeichnet auf dem Intervall von ${zahlText(aa)} bis ${zahlText(bb)}. Markiert sind ${kand.length} Kandidaten: ${kand
    .map((p) => `${ART_TEXT[p.art]} bei x gleich ${zahlText(p.x)} mit dem Funktionswert ${zahlText(p.y)}`)
    .join(', ')}.${werte ? ` Der größte Wert ist ${zahlText(g.groesst)}, der kleinste Wert ist ${zahlText(g.kleinst)}.` : ''}`;

  const aufbau = (board: Board, lies: () => Zustand) => {
    const bb0 = lies().fn;
    const [ymin, ymax] = bb0.yBereich;
    board.create('curve', [(t: number) => t, (t: number) => lies().fn.f(t), bb0.xMin, bb0.xMax], { ...stil, strokeColor: GRAU, strokeWidth: 1.5 });
    board.create('curve', [(t: number) => t, (t: number) => lies().fn.f(t), () => lies().a, () => lies().b], { ...stil, strokeColor: ORANGE, strokeWidth: 3.5 });
    for (const grenze of ['a', 'b'] as const) {
      board.create('segment', [[() => lies()[grenze], ymin], [() => lies()[grenze], ymax]], { ...stil, strokeColor: SCHWARZ, strokeWidth: 1, dash: 2 });
    }
    const hoehe = (welche: 'groesst' | 'kleinst', farbe: string) =>
      board.create('segment', [[() => lies().a, () => lies()[welche]], [() => lies().b, () => lies()[welche]]], { ...stil, strokeColor: farbe, strokeWidth: 2.5, dash: 3, visible: false });
    const linieMax = hoehe('groesst', GRUEN);
    const linieMin = hoehe('kleinst', SCHWARZ);
    const punkte = Array.from({ length: MAX_PUNKTE }, (_, i) =>
      board.create('point', [() => lies().kand[i]?.x ?? NaN, () => lies().kand[i]?.y ?? NaN], { ...stil, withLabel: false, size: 6, visible: false }),
    );
    return (zz: Zustand) => {
      linieMax.setAttribute({ visible: zz.werte });
      linieMin.setAttribute({ visible: zz.werte });
      punkte.forEach((p, i) => {
        const k = zz.kand[i];
        p.setAttribute(
          k
            ? { visible: true, face: k.art === 'rand' ? '[]' : 'o', strokeColor: k.art === 'rand' ? SCHWARZ : BLAU, fillColor: k.art === 'rand' ? SCHWARZ : BLAU }
            : { visible: false },
        );
      });
    };
  };

  return (
    <div className="labor">
      <Zeichenbrett
        key={fn.id}
        bereich={[fn.xMin, fn.xMax, fn.yBereich[0], fn.yBereich[1]]}
        xTeilung={fn.teilung}
        yTeilung={fn.yTeilung}
        xBeschriftung="zahl"
        className="brett-3zu2"
        beschreibung={beschreibung}
        zustand={z}
        aufbau={aufbau}
      />
      <ul className="legende" aria-label="Legende">
        <li><span className="legende-farbe" style={{ background: ORANGE }} aria-hidden="true" /> <Formel tex="K_f" /> auf dem Intervall</li>
        <li><span className="legende-farbe" style={{ background: BLAU }} aria-hidden="true" /> Stelle mit <Formel tex="f'(x)=0" /></li>
        <li><span className="legende-farbe" style={{ background: SCHWARZ }} aria-hidden="true" /> Randpunkt</li>
        {werte && <li><span className="legende-farbe" style={{ background: GRUEN }} aria-hidden="true" /> größter Wert, schwarz gestrichelt: kleinster Wert</li>}
      </ul>

      <div className="labor-gleichung" aria-live="polite">
        <Formel anzeige tex={`\\small f(x)=${fn.tex}`} />
        <p>
          Intervall <Formel tex={`[${zahlTex(aa)};\\,${zahlTex(bb)}]`} nach="." /> Die Kandidaten und ihre Funktionswerte:
        </p>
        <table className="tabelle tabelle-kompakt">
          <thead>
            <tr>
              <th scope="col">Kandidat</th>
              <th scope="col">Funktionswert</th>
            </tr>
          </thead>
          <tbody>
            {kand.map((p, i) => (
              <tr key={`${p.x}-${i}`}>
                <th scope="row">
                  <Formel tex={`x=${zahlTex(p.x)}`} /> <span className="klein">({ART_TEXT[p.art]})</span>
                </th>
                <td><Formel tex={`f(x)=${zahlTex(p.y)}`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {werte ? (
          <p>
            Der größte Wert von <Formel tex="f" /> auf dem Intervall ist <Formel tex={zahlTex(g.groesst)} nach="," /> er wird bei <Formel tex={g.max.map((p) => `x=${zahlTex(p.x)}`).join('\\text{ und }')} /> angenommen. Der kleinste Wert ist <Formel tex={zahlTex(g.kleinst)} nach="," /> er wird bei <Formel tex={g.min.map((p) => `x=${zahlTex(p.x)}`).join('\\text{ und }')} /> angenommen.
          </p>
        ) : (
          <p className="klein">Schalte unten die Anzeige des größten und kleinsten Werts ein, wenn du deine Vermutung prüfen willst.</p>
        )}
      </div>

      <div className="labor-bedienung">
        <div>
          <fieldset className="schalter-gruppe">
            <legend>Funktion <Formel tex="f" /></legend>
            <div className="schnellwahl">
              {EXTREM_FUNKTIONEN.map((e) => (
                <button key={e.id} type="button" className="chip" aria-pressed={id === e.id} aria-label={e.sprech} onClick={() => wechsle(e.id)}>
                  <Formel tex={e.tex} />
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div>
          <div className="regler-gruppe">
            <Regler name="linke Grenze a" beschriftung={<Formel tex="a" />} wert={aa} min={fn.xMin} max={fn.xMax - fn.schritt} step={fn.schritt} onChange={(v) => setA(Math.min(v, bb - fn.schritt))} anzeige={<Formel tex={zahlTex(aa)} />} />
            <Regler name="rechte Grenze b" beschriftung={<Formel tex="b" />} wert={bb} min={fn.xMin + fn.schritt} max={fn.xMax} step={fn.schritt} onChange={(v) => setB(Math.max(v, aa + fn.schritt))} anzeige={<Formel tex={zahlTex(bb)} />} />
          </div>
          <fieldset className="schalter-gruppe">
            <legend className="nur-lesegeraet">Anzeige</legend>
            <label className="schalter"><input type="checkbox" checked={werte} onChange={(e) => setWerte(e.target.checked)} /> größten und kleinsten Wert zeigen</label>
          </fieldset>
        </div>
      </div>
      <div className="labor-knoepfe">
        <span className="klein">Die Ableitungen sind von Hand bestimmt und im Test gegen die numerische Ableitung geprüft. Kandidaten sind die Randpunkte und die Stellen mit <Formel tex="f'(x)=0" /> im Inneren des Intervalls von <Formel tex="K_f" nach="." /></span>
        <button type="button" className="knopf-zweit" onClick={() => { wechsle(start); setWerte(false); }}>Zurücksetzen</button>
      </div>
    </div>
  );
}
