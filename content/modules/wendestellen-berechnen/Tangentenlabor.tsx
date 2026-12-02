import type { Board } from 'jsxgraph';
import { useState } from 'react';
import { Formel } from '@/components/Formel';
import { BLAU, ORANGE, SCHWARZ } from '@/components/Messbild';
import { Regler } from '@/components/Regler';
import { Zeichenbrett } from '@/components/Zeichenbrett';
import { findeKurve, kandidaten, vorzeichen, type KurvenFunktion, type Vorzeichen } from '@/lib/kurve';
import { tangentenlage, type Lage } from '@/lib/tangentenlage';
import { piText, piTex, zahlText, zahlTex } from '@/lib/zahlen';

const stil = { highlight: false, fixed: true };
const IDS = ['kubisch', 'sattel', 'fuenf', 'sinus'] as const;
const LAGE_WORT: Record<Lage, string> = { ueber: 'oberhalb der Tangente', unter: 'unterhalb der Tangente', auf: 'auf der Tangente' };
const VZ: Record<Vorzeichen, string> = { plus: '+', minus: '−', null: '0' };

interface Zustand {
  fn: KurvenFunktion;
  x0: number;
}

/**
 * Labor zur Lage von K_f zur Tangente: Die Tangente in x₀ ist blau, die schwarzen Strecken im Abstand d links und rechts von x₀ zeigen,
 * ob K_f darüber oder darunter liegt. Die Tabelle nennt die Lage und das Vorzeichen von f″ links und rechts. Die Ableitungen sind von Hand
 * bestimmt und im Test geprüft.
 */
export function Tangentenlabor({ start = 'kubisch' }: { start?: string }) {
  const [id, setId] = useState(start);
  const [x0, setX0] = useState(findeKurve(start).xStart);
  const fn = findeKurve(id);
  const x = Math.min(Math.max(x0, fn.xMin), fn.xMax);
  const lage = tangentenlage(fn, x);
  const z: Zustand = { fn, x0: x };
  const xTex = (v: number) => (fn.pi ? piTex(v) : zahlTex(v));
  const xText = (v: number) => (fn.pi ? piText(v) : zahlText(v));
  const m = fn.df(x);
  const wechsle = (neu: string) => {
    setId(neu);
    setX0(findeKurve(neu).xStart);
  };

  const beschreibung = `Schaubild K f von f(x) gleich ${fn.sprech} mit der Tangente bei x gleich ${xText(x)}, Steigung ${zahlText(m)}. Links der Stelle liegt K f ${LAGE_WORT[lage.links]}, rechts der Stelle ${LAGE_WORT[lage.rechts]}. ${lage.durchdringt ? 'Die Tangente durchdringt das Schaubild.' : 'Die Tangente durchdringt das Schaubild nicht.'}`;

  const aufbau = (b: Board, lies: () => Zustand) => {
    const g = (t: number) => lies().fn.f(t);
    b.create('functiongraph', [g], { ...stil, strokeColor: ORANGE, strokeWidth: 3.5 });
    const tang = (t: number) => g(lies().x0) + lies().fn.df(lies().x0) * (t - lies().x0);
    b.create('functiongraph', [tang], { ...stil, strokeColor: BLAU, strokeWidth: 2.5 });
    for (const vz of [-1, 1]) {
      const sx = () => lies().x0 + vz * lies().fn.abstand;
      b.create('segment', [[sx, () => g(sx())], [sx, () => tang(sx())]], { ...stil, strokeColor: SCHWARZ, strokeWidth: 2, dash: 2 });
      b.create('point', [sx, () => g(sx())], { ...stil, withLabel: false, size: 4, strokeColor: '#fff', fillColor: SCHWARZ });
    }
    b.create('point', [() => lies().x0, () => g(lies().x0)], { ...stil, withLabel: false, face: 'o', size: 6, strokeColor: '#fff', fillColor: BLAU });
    return () => {};
  };

  return (
    <div className="labor">
      <Zeichenbrett
        key={fn.id}
        bereich={[fn.x[0], fn.x[1], fn.yF[0], fn.yF[1]]}
        xTeilung={fn.teilung}
        yTeilung={fn.yTeilungF}
        xBeschriftung={fn.pi ? 'pi' : 'zahl'}
        className="brett-3zu2"
        beschreibung={beschreibung}
        zustand={z}
        aufbau={aufbau}
      />
      <ul className="legende" aria-label="Legende">
        <li><span className="legende-farbe" style={{ background: ORANGE }} aria-hidden="true" /> <Formel tex="K_f" /></li>
        <li><span className="legende-farbe" style={{ background: BLAU }} aria-hidden="true" /> Tangente bei <Formel tex="x_0" /></li>
        <li><span className="legende-farbe" style={{ background: SCHWARZ }} aria-hidden="true" /> Punkte von <Formel tex="K_f" /> im Abstand <Formel tex="d" /> von <Formel tex="x_0" /></li>
      </ul>

      <div className="labor-gleichung" aria-live="polite">
        <Formel anzeige tex={`f(x)=${fn.tex}`} />
        <p>
          Stelle <Formel tex={`x_0=${xTex(x)}`} nach="." /> Die Tangente hat die Steigung <Formel tex={`f'(x_0)=${zahlTex(m)}`} nach="." /> Der Abstand ist <Formel tex={`d=${xTex(lage.abstand)}`} nach="." />
        </p>
        <table className="tabelle tabelle-kompakt">
          <caption>Lage links und rechts von <Formel tex="x_0" /></caption>
          <thead>
            <tr>
              <th scope="col"><span className="nur-lesegeraet">Größe</span></th>
              <th scope="col">links</th>
              <th scope="col">rechts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Lage von <Formel tex="K_f" /></th>
              <td>{lage.links === 'ueber' ? 'oberhalb' : lage.links === 'unter' ? 'unterhalb' : 'auf der Tangente'}</td>
              <td>{lage.rechts === 'ueber' ? 'oberhalb' : lage.rechts === 'unter' ? 'unterhalb' : 'auf der Tangente'}</td>
            </tr>
            <tr>
              <th scope="row">Vorzeichen von <Formel tex="f''" /></th>
              <td>{VZ[lage.ddfLinks]}</td>
              <td>{VZ[lage.ddfRechts]}</td>
            </tr>
          </tbody>
        </table>
        <p>
          {lage.durchdringt ? <>Die Tangente <strong>durchdringt</strong> das Schaubild: Links liegt <Formel tex="K_f" /> auf der einen Seite, rechts auf der anderen.</> : <>Die Tangente durchdringt das Schaubild <strong>nicht</strong>: <Formel tex="K_f" /> liegt links und rechts auf derselben Seite.</>}
        </p>
        <p className="klein">Wert von <Formel tex="f''" /> an der Stelle: <Formel tex={zahlTex(fn.ddf(x))} nach="," /> Vorzeichen von <Formel tex="f''" /> dort: {VZ[vorzeichen(fn.ddf(x))]}.</p>
      </div>

      <div className="labor-bedienung">
        <div>
          <fieldset className="schalter-gruppe">
            <legend>Funktion <Formel tex="f" /></legend>
            <div className="schnellwahl">
              {IDS.map((k) => {
                const a = findeKurve(k);
                return (
                  <button key={a.id} type="button" className="chip" aria-pressed={id === a.id} aria-label={a.sprech} onClick={() => wechsle(a.id)}>
                    <Formel tex={a.tex} />
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset className="schalter-gruppe">
            <legend>Zu einer Stelle springen, an der <Formel tex="f'" /> oder <Formel tex="f''" /> null ist</legend>
            <div className="schnellwahl">
              {kandidaten(fn).map((kx) => (
                <button key={kx} type="button" className="chip" aria-pressed={Math.abs(kx - x) < 1e-9} aria-label={`Stelle ${xText(kx)}`} onClick={() => setX0(kx)}>
                  <Formel tex={`x_0=${xTex(kx)}`} />
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div>
          <div className="regler-gruppe">
            <Regler name="Stelle x0" beschriftung={<Formel tex="x_0" />} wert={x} min={fn.xMin} max={fn.xMax} step={fn.xSchritt} onChange={setX0} anzeige={<Formel tex={xTex(x)} />} />
          </div>
        </div>
      </div>
      <div className="labor-knoepfe">
        <span className="klein">Die Ableitungen sind von Hand bestimmt und im Test gegen die numerische Ableitung geprüft. Der Abstand <Formel tex="d" /> ist so klein, dass zwischen <Formel tex="x_0" /> und den beiden schwarzen Punkten keine weitere Nullstelle von <Formel tex="f''" /> liegt.</span>
        <button type="button" className="knopf-zweit" onClick={() => wechsle(start)}>Zurücksetzen</button>
      </div>
    </div>
  );
}
