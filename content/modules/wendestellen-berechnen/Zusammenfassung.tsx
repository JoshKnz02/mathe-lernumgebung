import { Abschnitt } from '@/components/Abschnitt';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Bild } from '@/components/Messbild';
import { Modulverweis } from '@/components/Modulverweis';
import { t } from '@/lib/modulhilfen';
import { BILD_E1_TANGENTE, BILD_V2 } from './Bilder';

export function Zusammenfassung() {
  return (
    <Abschnitt id="zusammenfassung" titel="Zusammenfassung">
      <h3>Wendepunkte, Sattelpunkte und Wendetangenten berechnen</h3>
      <Hinweis art="merksatz" titel="Ablauf">
        <ol className="liste">
          <li><strong>Ableitungen bilden:</strong> <Formel tex="f'" nach="," /> <Formel tex="f''" /> und <Formel tex="f'''" nach="." /></li>
          <li><strong>Notwendige Bedingung:</strong> <Formel tex="f''(x)=0" /> lösen. Die Lösungen sind die Kandidaten.</li>
          <li><strong>Hinreichende Bedingung:</strong> Ist <Formel tex={t`f'''(x_0)\ne 0`} nach="," /> liegt eine Wendestelle vor. Ist <Formel tex={t`f'''(x_0)=0`} nach="," /> prüfe, ob <Formel tex="f''" /> links und rechts das Vorzeichen wechselt.</li>
          <li><strong>y-Koordinate:</strong> mit <Formel tex="f" /> berechnen.</li>
          <li><strong>Steigung:</strong> <Formel tex={t`m=f'(x_W)`} nach="." /> Ist <Formel tex="m=0" nach="," /> liegt ein Sattelpunkt vor.</li>
          <li><strong>Wendetangente:</strong> <Formel tex={t`y=m\cdot(x-x_W)+y_W`} nach="." /></li>
        </ol>
      </Hinweis>
      <p>
        Das Beispiel <Formel tex={t`f(x)=x^3-3x^2+4`} nach=":" /> Aus <Formel tex={t`f''(x)=6x-6=0`} /> folgt <Formel tex="x=1" nach="," /> wegen <Formel tex="f'''(1)=6\ne 0" /> ist das eine Wendestelle. Es ist <Formel tex={t`f(1)=1-3+4=2`} /> und <Formel tex={t`m=f'(1)=3-6=-3`} nach="." /> Der Wendepunkt ist <Formel tex={t`W(1\,|\,2)`} nach="," /> die Wendetangente ist <Formel tex={t`y=-3\cdot(x-1)+2=-3x+5`} nach="." />
      </p>
      <Bild daten={BILD_E1_TANGENTE} unter={<>Das Beispiel mit Wendepunkt <Formel tex="W" /> und Wendetangente (blau gestrichelt).</>} />
      <p>
        Die Wendetangente <strong>durchdringt</strong> das Schaubild: Links des Wendepunkts liegt <Formel tex="K_f" /> auf der einen Seite der Tangente, rechts auf der anderen. Das gilt für jeden Wendepunkt, auch für einen Sattelpunkt mit waagerechter Tangente. Bei einem Extrempunkt liegt das Schaubild dagegen auf beiden Seiten auf derselben Seite der Tangente.
      </p>

      <h3>Größte und kleinste Steigung auf einem Intervall</h3>
      <Hinweis art="merksatz" titel="Die Steigung ist der Funktionswert von f′">
        Die Steigung von <Formel tex="K_f" /> an der Stelle <Formel tex="x" /> ist <Formel tex="f'(x)" nach="." /> Die größte und die kleinste Steigung auf <Formel tex="[a;\,b]" /> sind also der größte und der kleinste Funktionswert von <Formel tex="f'" nach="." /> Du suchst sie wie Extremwerte, nur eine Ableitung höher:
        <ol className="liste">
          <li>Löse <Formel tex="f''(x)=0" /> und wähle die Lösungen im Inneren des Intervalls.</li>
          <li>Berechne <Formel tex="f'" /> an diesen Stellen und an den beiden Rändern <Formel tex="a" /> und <Formel tex="b" nach="." /></li>
          <li>Der größte dieser Werte ist die größte Steigung, der kleinste die kleinste Steigung.</li>
        </ol>
        An einer Wendestelle hat <Formel tex="f'" /> einen Extremwert. Ob er auf dem Intervall der größte oder der kleinste Wert ist, zeigt erst der Vergleich mit den Rändern.
      </Hinweis>
      <p>
        Das Beispiel <Formel tex={t`f(x)=\frac{1}{3}x^3-x^2-3x`} /> auf <Formel tex="[-1;\,4]" nach=":" /> Es ist <Formel tex={t`f'(x)=x^2-2x-3`} /> und <Formel tex="f''(x)=2x-2" nach="." /> Aus <Formel tex="f''(x)=0" /> folgt <Formel tex="x=1" nach="." /> Die Kandidaten für <Formel tex="f'" /> sind <Formel tex="x=-1" nach="," /> <Formel tex="x=1" /> und <Formel tex="x=4" nach=":" />
      </p>
      <Formel anzeige tex={t`\begin{gathered}f'(-1)=1+2-3=0\\f'(1)=1-2-3=-4\\f'(4)=16-8-3=5\end{gathered}`} />
      <p>
        Die größte Steigung ist <Formel tex="5" /> am rechten Rand bei <Formel tex="x=4" nach="," /> die kleinste Steigung ist <Formel tex="-4" /> an der Wendestelle <Formel tex="x=1" nach="." />
      </p>
      <Bild daten={BILD_V2} unter={<>Das Schaubild von <Formel tex="f'" /> auf <Formel tex="[-1;\,4]" nach="." /> Die gestrichelten Strecken zeigen die größte Steigung <Formel tex="5" /> und die kleinste Steigung <Formel tex="-4" nach="." /> Die Wendestelle von <Formel tex="f" /> ist die Extremstelle von <Formel tex="f'" nach="." /></>} />

      <h3>Typische Fehler</h3>
      <ul className="liste">
        <li>Die Steigung der Wendetangente mit <Formel tex="f''" /> statt mit <Formel tex="f'" /> berechnet. <Formel tex="f''(x_W)" /> ist null.</li>
        <li>Die y-Koordinate mit <Formel tex="f'" /> oder <Formel tex="f''" /> statt mit <Formel tex="f" /> berechnet.</li>
        <li>Aus <Formel tex={t`f'''(x_0)=0`} /> geschlossen, es gebe keinen Wendepunkt, statt das Vorzeichen von <Formel tex="f''" /> zu prüfen.</li>
        <li>Aus <Formel tex="f''(x_0)=0" /> allein einen Wendepunkt gefolgert, ohne die hinreichende Bedingung zu prüfen.</li>
        <li>Bei der Wendetangente <Formel tex="y=m\cdot x+y_W" /> statt <Formel tex={t`y=m\cdot(x-x_W)+y_W`} /> geschrieben.</li>
        <li>Bei der größten Steigung auf einem Intervall die Ränder vergessen.</li>
      </ul>
      <p>
        Die Extrempunkte berechnest du im Modul <Modulverweis modul="extremstellen-berechnen">Extremstellen berechnen</Modulverweis>, ausführliche Aufgaben mit mehreren Schritten folgen in der <Modulverweis modul="ausfuehrliche-kurvendiskussion">ausführlichen Kurvendiskussion</Modulverweis>.
      </p>
    </Abschnitt>
  );
}
