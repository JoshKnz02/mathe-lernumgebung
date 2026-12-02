import { Abschnitt } from '@/components/Abschnitt';
import { Beobachtung } from '@/components/Beobachtung';
import { Formel } from '@/components/Formel';
import { Bild } from '@/components/Messbild';
import { t } from '@/lib/modulhilfen';
import { BILD_E1_TANGENTE, BILD_V2 } from './Bilder';
import { Tangentenlabor } from './Tangentenlabor';

const KF = <Formel tex="K_f" />;

export function Entdecken() {
  return (
    <Abschnitt id="entdecken" titel="Entdecken">
      <h3>Vermutung</h3>
      <p>Überlege zuerst, bevor du weiterliest. Notiere deine Vermutungen.</p>
      <ol className="auftraege">
        <li>
          <p>
            Du legst in einem Punkt von {KF} die Tangente an. Bei einem Hochpunkt liegt {KF} links und rechts unterhalb der waagerechten Tangente. Wie liegt {KF} zur Tangente, wenn der Punkt ein <strong>Wendepunkt</strong> ist? Und wie, wenn die Tangente in einem Punkt mit <Formel tex="f''(x)\ne 0" /> liegt?
          </p>
          <Beobachtung
            bild={
              <Bild
                daten={BILD_E1_TANGENTE}
                unter={
                  <>
                    {KF} mit der Wendetangente im Wendepunkt <Formel tex="W" nach="." /> Links von <Formel tex="W" /> liegt {KF} unterhalb der Tangente, rechts davon oberhalb. Das Schaubild geht an <Formel tex="W" /> durch die Tangente hindurch.
                  </>
                }
              />
            }
          >
            Im Wendepunkt <strong>durchdringt</strong> die Tangente das Schaubild: Auf der einen Seite liegt {KF} oberhalb, auf der anderen unterhalb der Tangente. Das liegt daran, dass sich die Krümmung ändert. In einer Linkskurve liegt {KF} in der Nähe des Berührpunkts oberhalb der Tangente, in einer Rechtskurve unterhalb. Ist <Formel tex="f''(x_0)\ne 0" nach="," /> liegt {KF} auf beiden Seiten von <Formel tex="x_0" /> auf derselben Seite der Tangente. Im Labor kannst du das für verschiedene Funktionen prüfen.
          </Beobachtung>
        </li>
        <li>
          <p>
            Du betrachtest <Formel tex="K_f" /> nur auf einem Intervall <Formel tex="[a;\,b]" nach="." /> An welcher Stelle ist <Formel tex="K_f" /> am steilsten? Ist das immer eine Wendestelle? Wie würdest du die größte Steigung auf dem Intervall sicher finden?
          </p>
          <Beobachtung
            bild={
              <Bild
                daten={BILD_V2}
                unter={
                  <>
                    Das Schaubild von <Formel tex="f'" /> auf <Formel tex="[-1;\,4]" /> für <Formel tex={t`f(x)=\frac{1}{3}x^3-x^2-3x`} nach="." /> An der Wendestelle <Formel tex="x=1" /> hat <Formel tex="f'" /> den Tiefpunkt <Formel tex="T" /> mit dem Wert <Formel tex="-4" nach="." /> Der größte Wert <Formel tex="5" /> von <Formel tex="f'" /> liegt am rechten Rand <Formel tex="R" nach="." />
                  </>
                }
              />
            }
          >
            Die Steigung von {KF} ist der Funktionswert von <Formel tex="f'" nach="." /> Die größte Steigung auf dem Intervall ist deshalb der größte Funktionswert von <Formel tex="f'" nach="." /> Er liegt in einem Hochpunkt von <Formel tex="K_{f'}" /> im Inneren oder in einem Randpunkt. Eine Wendestelle von <Formel tex="f" /> ist eine Extremstelle von <Formel tex="f'" nach="," /> aber nicht immer ist ihr Wert auf dem Intervall der größte oder der kleinste. Du vergleichst <Formel tex="f'" /> an den Wendestellen im Inneren und an den beiden Rändern.
          </Beobachtung>
        </li>
      </ol>

      <h3>Tangentenlabor</h3>
      <p>
        Im Labor legst du eine Tangente an <Formel tex="K_f" /> und verschiebst die Stelle <Formel tex="x_0" /> mit dem Regler. Die beiden schwarzen Punkte liegen links und rechts von <Formel tex="x_0" /> auf <Formel tex="K_f" nach="." /> Die Strecken zeigen, ob <Formel tex="K_f" /> dort oberhalb oder unterhalb der Tangente liegt. Die Tabelle nennt dazu das Vorzeichen von <Formel tex="f''" nach="." />
      </p>
      <ol className="auftraege">
        <li>Lass die erste Funktion eingestellt und springe nacheinander mit den Knöpfen zu den beiden Stellen. Wie liegt <Formel tex="K_f" /> jeweils zur Tangente? Was ändert sich zwischen Hochpunkt, Wendepunkt und Tiefpunkt?</li>
        <li>Verschiebe <Formel tex="x_0" /> langsam über die Wendestelle. Bei welchem Wert von <Formel tex="x_0" /> ändert sich die Lage links von der Tangente? Welches Vorzeichen hat <Formel tex="f''" /> auf beiden Seiten?</li>
        <li>Wähle die zweite Funktion. Sie hat zwei Stellen mit <Formel tex="f''(x)=0" nach="." /> An welcher Stelle durchdringt die Tangente das Schaubild, an welcher nicht?</li>
        <li>Wähle die dritte Funktion. Bei <Formel tex="x_0=0" /> gilt <Formel tex="f'''(0)=0" nach="." /> Liegt ein Wendepunkt vor? Woran siehst du das?</li>
        <li>Wähle die vierte Funktion mit dem Sinus. Welche Tangenten durchdringen das Schaubild, welche nicht? Welche Steigung hat die Wendetangente?</li>
      </ol>
      <Tangentenlabor />
      <p className="klein">
        Die Lage zur Tangente und das Vorzeichen von <Formel tex="f''" /> gehören zusammen: Ändert <Formel tex="f''" /> das Vorzeichen, wechselt die Krümmung, und die Tangente durchdringt das Schaubild. Bei einem Sattelpunkt ist die Tangente waagerecht und durchdringt das Schaubild ebenfalls.
      </p>
    </Abschnitt>
  );
}
