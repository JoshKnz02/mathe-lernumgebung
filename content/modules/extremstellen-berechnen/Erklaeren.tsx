import { Abschnitt } from '@/components/Abschnitt';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Modulverweis } from '@/components/Modulverweis';
import { Paarbild } from '@/components/Paarbild';
import { t } from '@/lib/modulhilfen';
import { PAAR_E1, PAAR_E2 } from './Bilder';

const KF = <Formel tex="K_f" />;
const KDF = <Formel tex="K_{f'}" />;
const KG = <Formel tex="K_g" />;
const KDG = <Formel tex="K_{g'}" />;

export function Erklaeren() {
  return (
    <Abschnitt id="erklaeren" titel="Erklären">
      <h3>Worum es geht</h3>
      <p>
        Hoch- und Tiefpunkte kennst du schon: Du hast sie im <Modulverweis modul="grafisches-differenzieren">grafischen Differenzieren</Modulverweis> am Schaubild abgelesen, und die notwendige und die hinreichende Bedingung stehen in der <Modulverweis modul="kurvendiskussion" abschnitt="zusammenfassung">Kurvendiskussion</Modulverweis>. Jetzt rechnest du die Punkte <strong>exakt</strong> aus. Ablesen liefert nur Näherungswerte, in Aufgaben mit dem Operator „Bestimmen“ oder „Berechnen“ zählt der genaue Wert.
      </p>
      <p>
        Ein <strong>Extrempunkt</strong> ist ein Hochpunkt <Formel tex={t`H(x_H\,|\,y_H)`} /> oder ein Tiefpunkt <Formel tex={t`T(x_T\,|\,y_T)`} nach="." /> Die <strong>Extremstelle</strong> ist nur der x-Wert, der <strong>Extremwert</strong> ist nur der y-Wert. Fragt eine Aufgabe nach dem Punkt, brauchst du beide Koordinaten.
      </p>
      <Hinweis titel="Lokal und global">
        Ein Hochpunkt ist <strong>lokal</strong>: In seiner Umgebung gibt es keinen höheren Punkt des Schaubilds. Ob es irgendwo anders einen höheren Punkt gibt, sagt das nicht aus. Der <strong>größte Wert auf einem Intervall</strong> <Formel tex="[a;\,b]" /> heißt <strong>globales Maximum</strong> der Funktion auf diesem Intervall, der <strong>kleinste Wert</strong> heißt <strong>globales Minimum</strong>. Die beiden Randpunkte des Intervalls gehören zu den Punkten, die dafür in Frage kommen.
      </Hinweis>

      <h3>Der Ablauf in vier Schritten</h3>
      <p>
        Die Extrempunkte von <Formel tex={t`f(x)=x^3-6x^2+9x-2`} /> werden so bestimmt:
      </p>
      <ol className="liste">
        <li>
          <strong>Ableitungen bilden.</strong> <Formel tex={t`f'(x)=3x^2-12x+9`} /> und <Formel tex={t`f''(x)=6x-12`} nach="." />
        </li>
        <li>
          <strong>Notwendige Bedingung lösen.</strong> Löse <Formel tex="f'(x)=0" nach="." /> Die Lösungen sind die <em>Kandidaten</em>, nur dort kann ein Extrempunkt liegen.
          <Formel anzeige tex={t`\begin{gathered}3x^2-12x+9=0\\x^2-4x+3=0\\(x-1)(x-3)=0\end{gathered}`} />
          Nach dem Satz vom Nullprodukt ist ein Produkt null, wenn einer der Faktoren null ist. Also gilt <Formel tex="x_1=1" /> und <Formel tex="x_2=3" nach="." />
        </li>
        <li>
          <strong>Hinreichende Bedingung prüfen.</strong> Setze die Kandidaten in <Formel tex="f''" /> ein. Ist <Formel tex="f''(x_0)<0" nach="," /> liegt ein Hochpunkt vor, ist <Formel tex="f''(x_0)>0" nach="," /> ein Tiefpunkt.
          <Formel anzeige tex={t`\begin{gathered}f''(1)=-6<0\\f''(3)=6>0\end{gathered}`} />
          Bei <Formel tex="x=1" /> liegt also ein Hochpunkt, bei <Formel tex="x=3" /> ein Tiefpunkt.
        </li>
        <li>
          <strong>y-Koordinaten mit f berechnen.</strong> Setze die Stellen in <Formel tex="f" /> ein, nicht in <Formel tex="f'" /> oder <Formel tex="f''" nach="." />
          <Formel anzeige tex={t`\begin{gathered}f(1)=1-6+9-2\\{}=2\\f(3)=27-54+27-2\\{}=-2\end{gathered}`} />
          Die Extrempunkte sind <Formel tex={t`H(1\,|\,2)`} /> und <Formel tex={t`T(3\,|\,-2)`} nach="." />
        </li>
      </ol>
      <Paarbild
        daten={PAAR_E1}
        unter={
          <>
            Oben {KF} mit <Formel tex="H" /> und <Formel tex="T" nach="," /> darunter {KDF} im selben x-Bereich. Die Nullstellen <Formel tex="x=1" /> und <Formel tex="x=3" /> von <Formel tex="f'" /> sind die Stellen, an denen {KF} eine waagerechte Tangente hat. Bei <Formel tex="x=1" /> wechselt <Formel tex="f'" /> von plus nach minus, bei <Formel tex="x=3" /> von minus nach plus.
          </>
        }
      />

      <h3>Wenn f″ nicht entscheidet</h3>
      <p>
        Ist an einem Kandidaten auch <Formel tex="f''(x_0)=0" nach="," /> sagt die zweite Ableitung nichts aus. Dann prüfst du das Vorzeichen von <Formel tex="f'" /> links und rechts der Stelle mit je einem Testwert. Beispiel mit <Formel tex={t`g(x)=x^4-2x^3`} nach=":" />
      </p>
      <Formel anzeige tex={t`\begin{gathered}g'(x)=4x^3-6x^2\\{}=2x^2(2x-3)\\g''(x)=12x^2-12x\end{gathered}`} />
      <p>
        Aus <Formel tex="g'(x)=0" /> folgt <Formel tex="x=0" /> (der Faktor <Formel tex="x^2" /> liefert die Lösung zweimal) und <Formel tex={t`x=\frac{3}{2}`} nach="." />
      </p>
      <ul className="liste">
        <li>
          Bei <Formel tex={t`x=\frac{3}{2}`} nach=":" /> <Formel tex={t`g''\left(\frac{3}{2}\right)=27-18=9>0`} nach="," /> also ein Tiefpunkt mit <Formel tex={t`g\left(\frac{3}{2}\right)=\frac{81}{16}-\frac{108}{16}=-\frac{27}{16}`} nach="." />
        </li>
        <li>
          Bei <Formel tex="x=0" nach=":" /> <Formel tex="g''(0)=0" nach="." /> Teste <Formel tex="g'" /> links und rechts: <Formel tex="g'(-1)=-10<0" /> und <Formel tex="g'(1)=-2<0" nach="." /> Es gibt keinen Vorzeichenwechsel, also liegt bei <Formel tex="x=0" /> <strong>kein</strong> Extrempunkt. Dort liegt ein Sattelpunkt: Die Tangente ist waagerecht, aber {KG} fällt links und rechts davon weiter.
        </li>
      </ul>
      <Paarbild
        daten={PAAR_E2}
        unter={
          <>
            Oben <Formel tex="K_g" nach="," /> darunter <Formel tex="K_{g'}" nach="." /> Bei <Formel tex="x=0" /> berührt {KDG} die x-Achse von unten, ohne sie zu schneiden: kein Vorzeichenwechsel, kein Extrempunkt. Bei <Formel tex={t`x=\frac{3}{2}`} /> schneidet {KDG} die x-Achse von unten nach oben, dort liegt der Tiefpunkt <Formel tex="T" nach="." />
          </>
        }
      />
      <Hinweis titel="Was f″ ungleich null sagt, und was nicht">
        Ist <Formel tex="f''(x_0)\ne 0" nach="," /> entscheidet das Vorzeichen. Ist <Formel tex="f''(x_0)=0" nach="," /> folgt daraus <strong>nicht</strong>, dass kein Extrempunkt vorliegt: <Formel tex={t`f(x)=x^4`} /> hat bei <Formel tex="x=0" /> einen Tiefpunkt mit <Formel tex="f''(0)=0" nach="." /> Dann hilft nur der Vorzeichenwechsel von <Formel tex="f'" nach="." />
      </Hinweis>

      <h3>f′(x) = 0 lösen: welches Verfahren passt?</h3>
      <p>
        Die meisten Fehler bei Extremstellen passieren nicht bei der Ableitung, sondern beim Lösen von <Formel tex="f'(x)=0" nach="." /> Wähle das Verfahren nach der Form der Gleichung:
      </p>
      <ol className="liste">
        <li>
          <strong>Kein konstantes Glied: x ausklammern.</strong>
          <Formel anzeige tex={t`\begin{gathered}3x^2-12x=0\\3x(x-4)=0\\x=0\ \text{oder}\ x=4\end{gathered}`} />
          Teile nie durch <Formel tex="x" nach="," /> sonst geht die Lösung <Formel tex="x=0" /> verloren.
        </li>
        <li>
          <strong>Nur x² und eine Zahl: nach x² auflösen.</strong>
          <Formel anzeige tex={t`\begin{gathered}3x^2-12=0\\x^2=4\\x=2\ \text{oder}\ x=-2\end{gathered}`} />
          Beide Wurzeln sind Lösungen.
        </li>
        <li>
          <strong>Alle drei Glieder: faktorisieren oder pq-Formel.</strong> Für <Formel tex={t`x^2+px+q=0`} /> gilt
          <Formel anzeige tex={t`\footnotesize x_{1,2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}`} nach="." />
          Beispiel <Formel tex={t`x^2-4x+3=0`} nach=":" />
          <Formel anzeige tex={t`\begin{gathered}x_{1,2}=2\pm\sqrt{4-3}\\x_1=1\ \text{und}\ x_2=3\end{gathered}`} />
          Teile vorher durch den Vorfaktor von <Formel tex="x^2" nach="," /> damit die Gleichung die Form <Formel tex={t`x^2+px+q=0`} /> hat.
        </li>
        <li>
          <strong>Höhere Potenz ohne konstantes Glied: Potenz ausklammern.</strong>
          <Formel anzeige tex={t`\begin{gathered}4x^3-6x^2=0\\2x^2(2x-3)=0\\x=0\ \text{oder}\ x=\frac{3}{2}\end{gathered}`} />
        </li>
        <li>
          <strong>Produkt mit e^x: den Faktor e^x weglassen.</strong> Der Faktor <Formel tex="e^x" /> ist nie null.
          <Formel anzeige tex={t`\begin{gathered}(x-1)\cdot e^x=0\\x-1=0\\x=1\end{gathered}`} />
        </li>
      </ol>
      <p>
        Gleichungen mit Substitution, Logarithmus oder Sinus und Kosinus findest du in der <Modulverweis modul="ausfuehrliche-kurvendiskussion" abschnitt="erklaeren">ausführlichen Kurvendiskussion</Modulverweis> und in den <Modulverweis modul="trigonometrische-gleichungen">trigonometrischen Gleichungen</Modulverweis>.
      </p>
    </Abschnitt>
  );
}
