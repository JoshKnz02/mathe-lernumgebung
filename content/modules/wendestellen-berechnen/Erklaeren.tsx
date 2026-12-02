import { Abschnitt } from '@/components/Abschnitt';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Bild } from '@/components/Messbild';
import { Modulverweis } from '@/components/Modulverweis';
import { Dreierbild } from '@/components/Paarbild';
import { t } from '@/lib/modulhilfen';
import { BILD_E1_TANGENTE, BILD_SATTEL, DREI_E1, DREI_VIER } from './Bilder';

const KF = <Formel tex="K_f" />;

export function Erklaeren() {
  return (
    <Abschnitt id="erklaeren" titel="Erklären">
      <h3>Worum es geht</h3>
      <p>
        Wendepunkte kennst du schon: Du hast sie im <Modulverweis modul="grafisches-differenzieren">grafischen Differenzieren</Modulverweis> am Schaubild erkannt, und die Bedingungen stehen in der <Modulverweis modul="kurvendiskussion" abschnitt="zusammenfassung">Kurvendiskussion</Modulverweis>. Jetzt rechnest du Wendepunkte, Sattelpunkte und Wendetangenten <strong>exakt</strong> aus. Wie bei den <Modulverweis modul="extremstellen-berechnen">Extremstellen</Modulverweis> zählt in Aufgaben mit „Bestimmen“ oder „Berechnen“ der genaue Wert, nicht der abgelesene.
      </p>
      <Hinweis titel="Begriffe">
        <ul className="liste">
          <li>Ein <strong>Wendepunkt</strong> <Formel tex={t`W(x_W\,|\,y_W)`} /> ist ein Punkt von <Formel tex="K_f" nach="," /> an dem sich die Krümmung ändert: von Linkskurve zu Rechtskurve oder umgekehrt. Die <strong>Wendestelle</strong> ist nur sein x-Wert.</li>
          <li>Die <strong>Wendetangente</strong> ist die Tangente an {KF} im Wendepunkt.</li>
          <li>Ein <strong>Sattelpunkt</strong> ist ein Wendepunkt mit waagerechter Wendetangente, also mit <Formel tex={t`f'(x_W)=0`} nach="." /></li>
        </ul>
      </Hinweis>

      <h3>Der Ablauf</h3>
      <p>
        Die Wendepunkte von <Formel tex={t`f(x)=x^3-3x^2+4`} /> werden so bestimmt:
      </p>
      <ol className="liste">
        <li>
          <strong>Ableitungen bilden,</strong> diesmal bis zur dritten:
          <Formel anzeige tex={t`\begin{gathered}f'(x)=3x^2-6x\\f''(x)=6x-6\\f'''(x)=6\end{gathered}`} />
        </li>
        <li>
          <strong>Notwendige Bedingung lösen.</strong> Löse <Formel tex="f''(x)=0" nach="." /> Die Lösungen sind die Kandidaten.
          <Formel anzeige tex={t`\begin{gathered}6x-6=0\\x=1\end{gathered}`} />
        </li>
        <li>
          <strong>Hinreichende Bedingung prüfen.</strong> Ist <Formel tex={t`f'''(x_0)\ne 0`} nach="," /> liegt bei <Formel tex="x_0" /> eine Wendestelle vor. Hier ist <Formel tex="f'''(1)=6\ne 0" nach="." /> Bei <Formel tex="f'''(x_0)=0" /> hilft der Vorzeichenwechsel von <Formel tex="f''" nach="," /> siehe unten.
        </li>
        <li>
          <strong>y-Koordinate mit f berechnen.</strong>
          <Formel anzeige tex={t`f(1)=1-3+4=2`} />
          Der Wendepunkt ist <Formel tex={t`W(1\,|\,2)`} nach="." />
        </li>
        <li>
          <strong>Steigung der Wendetangente mit f′ berechnen.</strong> Die Steigung an der Wendestelle ist <Formel tex={t`m=f'(x_W)`} nach="," /> nicht <Formel tex={t`f''(x_W)`} nach="." />
          <Formel anzeige tex={t`m=f'(1)=3-6=-3`} />
        </li>
        <li>
          <strong>Gleichung der Wendetangente.</strong> Eine Gerade durch <Formel tex={t`W(x_W\,|\,y_W)`} /> mit der Steigung <Formel tex="m" /> hat die Gleichung <Formel tex={t`y=m\cdot(x-x_W)+y_W`} nach="." />
          <Formel anzeige tex={t`\begin{gathered}y=-3\cdot(x-1)+2\\y=-3x+5\end{gathered}`} />
        </li>
      </ol>
      <Dreierbild
        daten={DREI_E1}
        unter={
          <>
            Oben <Formel tex="K_f" nach="," /> in der Mitte <Formel tex="K_{f'}" nach="," /> unten <Formel tex="K_{f''}" nach="." /> Bei <Formel tex="x=1" /> schneidet <Formel tex="K_{f''}" /> die x-Achse von unten nach oben: <Formel tex="f''" /> wechselt das Vorzeichen, und <Formel tex="K_f" /> wechselt von einer Rechtskurve (schwarz) in eine Linkskurve (blau). Dort hat <Formel tex="K_{f'}" /> seinen Tiefpunkt.
          </>
        }
      />
      <Bild
        daten={BILD_E1_TANGENTE}
        unter={
          <>
            {KF} mit dem Wendepunkt <Formel tex="W" /> und der Wendetangente <Formel tex={t`y=-3x+5`} /> (blau gestrichelt). Zur Orientierung sind der Hochpunkt <Formel tex="H" /> und der Tiefpunkt <Formel tex="T" /> markiert.
          </>
        }
      />

      <h3>Sattelpunkt</h3>
      <p>
        Ist an einer Wendestelle auch <Formel tex={t`f'(x_W)=0`} nach="," /> ist die Wendetangente waagerecht. Das Beispiel <Formel tex={t`s(x)=(x-1)^3+2`} nach=":" />
      </p>
      <Formel anzeige tex={t`\begin{gathered}s'(x)=3(x-1)^2\\s''(x)=6(x-1)\\s'''(x)=6\end{gathered}`} />
      <p>
        Aus <Formel tex="s''(x)=0" /> folgt <Formel tex="x=1" nach="," /> wegen <Formel tex="s'''(1)=6\ne 0" /> ist es eine Wendestelle. Es ist <Formel tex="s(1)=2" /> und <Formel tex="s'(1)=0" nach="." /> Der Punkt <Formel tex={t`S(1\,|\,2)`} /> ist also ein <strong>Sattelpunkt</strong>.
      </p>
      <Bild
        daten={BILD_SATTEL}
        unter={
          <>
            Das Schaubild von <Formel tex="s" /> mit dem Sattelpunkt <Formel tex="S" nach="." /> Die waagerechte Tangente (blau gestrichelt) liegt links von <Formel tex="S" /> über dem Schaubild und rechts darunter. Ein Sattelpunkt ist kein Extrempunkt: Das Schaubild steigt auf beiden Seiten.
          </>
        }
      />

      <h3>Wenn f‴ nicht entscheidet</h3>
      <p>
        Ist an einer Kandidatenstelle auch <Formel tex={t`f'''(x_0)=0`} nach="," /> sagt die dritte Ableitung nichts aus. Dann prüfst du, ob <Formel tex="f''" /> an der Stelle das Vorzeichen wechselt, mit je einem Testwert links und rechts. Beispiel <Formel tex={t`f(x)=\frac{1}{12}x^4`} nach=":" />
      </p>
      <Formel anzeige tex={t`\begin{gathered}f''(x)=x^2\\f'''(x)=2x\end{gathered}`} />
      <p>
        Aus <Formel tex="f''(x)=0" /> folgt <Formel tex="x=0" nach="." /> Wegen <Formel tex="f'''(0)=0" /> ist das noch nicht entschieden. Es ist <Formel tex="f''(-1)=1>0" /> und <Formel tex="f''(1)=1>0" nach="." /> Es gibt keinen Vorzeichenwechsel, also liegt bei <Formel tex="x=0" /> <strong>kein</strong> Wendepunkt.
      </p>
      <Dreierbild
        daten={DREI_VIER}
        unter={
          <>
            <Formel tex="K_{f''}" /> berührt die x-Achse bei <Formel tex="x=0" /> nur von oben und bleibt sonst positiv, also ist <Formel tex="K_f" /> überall linksgekrümmt. Der Punkt bei <Formel tex="x=0" /> ist der Tiefpunkt <Formel tex="T" nach="." />
          </>
        }
      />
      <Hinweis titel="f‴ gleich null heißt nicht: kein Wendepunkt">
        Bei <Formel tex={t`f(x)=\frac{1}{20}x^5`} /> ist <Formel tex={t`f''(x)=x^3`} /> und <Formel tex={t`f'''(0)=0`} nach="," /> trotzdem wechselt <Formel tex="f''" /> bei <Formel tex="x=0" /> das Vorzeichen. Dort liegt ein Sattelpunkt. Entscheidend ist immer der Vorzeichenwechsel von <Formel tex="f''" nach="." />
      </Hinweis>
      <p>
        Die Gleichung <Formel tex="f''(x)=0" /> löst du mit denselben Verfahren wie <Formel tex="f'(x)=0" nach="," /> siehe <Modulverweis modul="extremstellen-berechnen" abschnitt="erklaeren">Extremstellen berechnen</Modulverweis>. Gleichungen mit Substitution, Logarithmus oder Sinus und Kosinus stehen in der <Modulverweis modul="ausfuehrliche-kurvendiskussion" abschnitt="erklaeren">ausführlichen Kurvendiskussion</Modulverweis>.
      </p>
    </Abschnitt>
  );
}
