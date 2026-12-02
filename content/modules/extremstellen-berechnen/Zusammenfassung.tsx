import { Abschnitt } from '@/components/Abschnitt';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Bild } from '@/components/Messbild';
import { Modulverweis } from '@/components/Modulverweis';
import { Paarbild } from '@/components/Paarbild';
import { t } from '@/lib/modulhilfen';
import { BILD_KANDIDATEN, PAAR_E1 } from './Bilder';

const KF = <Formel tex="K_f" />;

export function Zusammenfassung() {
  return (
    <Abschnitt id="zusammenfassung" titel="Zusammenfassung">
      <h3>Extrempunkte berechnen</h3>
      <Hinweis art="merksatz" titel="Ablauf in vier Schritten">
        <ol className="liste">
          <li><strong>Ableitungen bilden:</strong> <Formel tex="f'" /> und <Formel tex="f''" nach="." /></li>
          <li><strong>Notwendige Bedingung:</strong> <Formel tex="f'(x)=0" /> lösen. Die Lösungen sind die Kandidaten.</li>
          <li><strong>Hinreichende Bedingung:</strong> Jeden Kandidaten <Formel tex="x_0" /> prüfen. Ist <Formel tex="f''(x_0)<0" nach="," /> liegt ein Hochpunkt vor, ist <Formel tex="f''(x_0)>0" nach="," /> ein Tiefpunkt. Ist <Formel tex="f''(x_0)=0" nach="," /> prüfe das Vorzeichen von <Formel tex="f'" /> links und rechts der Stelle: Wechselt es von plus nach minus, liegt ein Hochpunkt vor, von minus nach plus ein Tiefpunkt, ohne Wechsel kein Extrempunkt.</li>
          <li><strong>y-Koordinate:</strong> mit <Formel tex="f" /> berechnen, nicht mit <Formel tex="f'" /> oder <Formel tex="f''" nach="." /> Den Punkt angeben, zum Beispiel <Formel tex={t`H(x\,|\,y)`} nach="." /></li>
        </ol>
      </Hinweis>
      <p>
        Das Beispiel <Formel tex={t`f(x)=x^3-6x^2+9x-2`} nach=":" /> Aus <Formel tex={t`f'(x)=3x^2-12x+9=3(x-1)(x-3)`} /> folgt <Formel tex="x=1" /> oder <Formel tex="x=3" nach="." /> Wegen <Formel tex="f''(1)=-6<0" /> ist <Formel tex={t`H(1\,|\,2)`} nach="," /> wegen <Formel tex="f''(3)=6>0" /> ist <Formel tex={t`T(3\,|\,-2)`} nach="." /> Die Werte kommen so zustande: <Formel tex="f(1)=1-6+9-2=2" /> und <Formel tex="f(3)=27-54+27-2=-2" nach="." />
      </p>
      <Paarbild
        daten={PAAR_E1}
        unter={<>Oben {KF} mit <Formel tex="H" /> und <Formel tex="T" nach="," /> darunter <Formel tex="K_{f'}" nach="." /> Die Extremstellen sind die Nullstellen von <Formel tex="f'" nach="," /> an denen <Formel tex="f'" /> das Vorzeichen wechselt.</>}
      />
      <p>
        Die Bedingungen und ihre Begründung stehen ausführlich in der <Modulverweis modul="kurvendiskussion" abschnitt="zusammenfassung">Kurvendiskussion</Modulverweis>. Wendepunkte berechnest du ebenso, eine Ableitung höher, im Modul <Modulverweis modul="wendestellen-berechnen">Wendestellen berechnen</Modulverweis>.
      </p>

      <h3>Größter und kleinster Wert auf einem Intervall</h3>
      <Hinweis art="merksatz" titel="Randpunkte mitprüfen">
        <ol className="liste">
          <li>Alle Stellen mit <Formel tex="f'(x)=0" /> bestimmen und die auswählen, die im Inneren des Intervalls <Formel tex="[a;\,b]" /> liegen.</li>
          <li>Die Funktionswerte dieser Stellen und der beiden Randpunkte <Formel tex="f(a)" /> und <Formel tex="f(b)" /> berechnen.</li>
          <li>Vergleichen: Der größte Funktionswert ist der größte Wert von <Formel tex="f" /> auf dem Intervall, der kleinste Funktionswert ist der kleinste Wert.</li>
        </ol>
        Ein Hochpunkt ist nur lokal der höchste Punkt. Der größte Wert auf dem Intervall liegt in einem Hochpunkt oder in einem Randpunkt. Der kleinste Wert liegt in einem Tiefpunkt oder in einem Randpunkt.
      </Hinweis>
      <p>
        Das Beispiel <Formel tex={t`f(x)=\frac{1}{8}x^4-x^2+1`} /> auf <Formel tex="[-1;\,3]" nach=":" /> Aus <Formel tex={t`f'(x)=\frac{1}{2}x^3-2x=\frac{1}{2}x(x-2)(x+2)`} /> folgen die Stellen <Formel tex="x=0" nach="," /> <Formel tex="x=2" /> und <Formel tex="x=-2" nach="." /> Die Stelle <Formel tex="x=-2" /> liegt nicht im Intervall. Die Kandidaten sind also <Formel tex="x=-1" nach="," /> <Formel tex="x=0" nach="," /> <Formel tex="x=2" /> und <Formel tex="x=3" nach=":" />
      </p>
      <Formel anzeige tex={t`\begin{gathered}f(-1)=\frac{1}{8}-1+1=\frac{1}{8}\\f(0)=1\\f(2)=2-4+1=-1\\f(3)=\frac{81}{8}-9+1=\frac{17}{8}\end{gathered}`} />
      <p>
        Der größte Wert ist <Formel tex={t`\frac{17}{8}`} /> im Randpunkt bei <Formel tex="x=3" nach="," /> der kleinste Wert ist <Formel tex="-1" /> im Tiefpunkt bei <Formel tex="x=2" nach="." />
      </p>
      <Bild
        daten={BILD_KANDIDATEN}
        unter={<>Das Schaubild auf <Formel tex="[-1;\,3]" nach="." /> Die gestrichelten Strecken zeigen den größten und den kleinsten Wert. Der größte wird in einem Randpunkt <Formel tex="R" /> angenommen, der kleinste im Tiefpunkt <Formel tex="T" nach="." /></>}
      />
      <p>
        Hat <Formel tex="f'(x)=0" /> im Intervall keine Lösung, liegen beide Extremwerte in den Randpunkten. Bei einem offenen Intervall gehört der Rand nicht dazu, dann kommt es auf das Verhalten am Rand an, siehe <Modulverweis modul="optimierung">Optimierung</Modulverweis>.
      </p>

      <h3>f′(x) = 0 lösen</h3>
      <Hinweis titel="Welches Verfahren passt?">
        <ul className="liste">
          <li>Kein konstantes Glied: die kleinste Potenz von <Formel tex="x" /> ausklammern, nie durch <Formel tex="x" /> teilen.</li>
          <li>Nur <Formel tex="x^2" /> und eine Zahl: nach <Formel tex="x^2" /> auflösen und beide Wurzeln angeben.</li>
          <li>Alle drei Glieder einer quadratischen Gleichung: durch den Vorfaktor von <Formel tex="x^2" /> teilen, dann faktorisieren oder die pq-Formel nutzen.</li>
          <li>Produkt mit <Formel tex="e^x" nach=":" /> Der Faktor <Formel tex="e^x" /> ist nie null, es bleibt der andere Faktor.</li>
          <li>Sinus und Kosinus, Substitution, Logarithmus: siehe <Modulverweis modul="ausfuehrliche-kurvendiskussion" abschnitt="erklaeren">ausführliche Kurvendiskussion</Modulverweis>.</li>
        </ul>
      </Hinweis>

      <h3>Typische Fehler</h3>
      <ul className="liste">
        <li>Durch <Formel tex="x" /> geteilt und dabei die Lösung <Formel tex="x=0" /> verloren.</li>
        <li>Bei <Formel tex="x^2=4" /> nur <Formel tex="x=2" /> notiert und <Formel tex="x=-2" /> vergessen.</li>
        <li>Die y-Koordinate mit <Formel tex="f'" /> oder <Formel tex="f''" /> statt mit <Formel tex="f" /> berechnet.</li>
        <li>Hoch- und Tiefpunkt vertauscht: <Formel tex="f''<0" /> bedeutet Hochpunkt, <Formel tex="f''>0" /> Tiefpunkt.</li>
        <li>Bei <Formel tex="f''(x_0)=0" /> geschlossen, es gebe keinen Extrempunkt, statt das Vorzeichen von <Formel tex="f'" /> zu prüfen.</li>
        <li>Auf einem Intervall die Randpunkte vergessen oder Kandidaten außerhalb des Intervalls mitgerechnet.</li>
      </ul>
    </Abschnitt>
  );
}
