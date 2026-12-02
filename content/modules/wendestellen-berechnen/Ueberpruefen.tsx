import { Abschnitt } from '@/components/Abschnitt';
import { Aufgabe } from '@/components/Aufgabe';
import { Auswahlfrage } from '@/components/Auswahlfrage';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Bild, Kontrollschaubild } from '@/components/Messbild';
import { fb, opt, platziere, t } from '@/lib/modulhilfen';
import { BILD_A1, BILD_A2, BILD_A3, BILD_A4, BILD_FEHLER } from './Bilder';
import { A1, A2, A3, A4, F_FEHLER } from './daten';

const KF = <Formel tex="K_f" />;

function Eingabehinweis() {
  return (
    <Hinweis titel="Eingabe">
      Gib Zahlen als ganze Zahl oder als Dezimalzahl mit Komma ein, zum Beispiel <code>2</code> oder <code>-1,5</code>, ohne Einheit. Negative Zahlen schreibst du mit Minuszeichen. Wo die Aufgabe es verlangt, rundest du auf zwei Nachkommastellen. Bei den Auswahlfragen wählst du genau eine Antwort aus.
    </Hinweis>
  );
}

/** Aufgabe 1: Wendepunkt und Wendetangente einer Funktion dritten Grades. */
function Aufgabe1() {
  return (
    <Aufgabe
      nummer="1"
      titel="Wendepunkt und Wendetangente"
      felder={[
        { id: 'xw', name: 'x-Koordinate des Wendepunkts', beschriftung: <>Wendepunkt: <Formel tex="x" /></>, erwartet: A1.wende.x },
        { id: 'yw', name: 'y-Koordinate des Wendepunkts', beschriftung: <>Wendepunkt: <Formel tex="y" /></>, erwartet: A1.wende.y, fehlerbilder: [fb(A1.df(A1.wende.x), <>Das ist <Formel tex="f'" /> an der Stelle, also die Steigung. Die y-Koordinate berechnest du mit <Formel tex="f" nach="." /></>)] },
        { id: 'm', name: 'Steigung der Wendetangente', beschriftung: <>Steigung <Formel tex="m" /></>, erwartet: A1.wende.m, fehlerbilder: [fb(0, <>Das ist <Formel tex="f''" /> an der Wendestelle, und die ist immer null. Die Steigung der Tangente ist <Formel tex="f'" /> an der Wendestelle.</>)] },
        { id: 'n', name: 'y-Achsenabschnitt der Wendetangente', beschriftung: <>Achsenabschnitt <Formel tex="n" /></>, erwartet: A1.wende.n, fehlerbilder: [fb(A1.wende.y, <>Das ist die y-Koordinate des Wendepunkts, nicht der Achsenabschnitt. Setze in <Formel tex={t`y=m\cdot(x-x_W)+y_W`} /> ein und fasse zusammen.</>), fb(4, <>Bei <Formel tex={t`y=m\cdot(x-x_W)+y_W`} /> steht <Formel tex="x-x_W" nach="," /> also <Formel tex="x-2" nach="." /> Du hast vermutlich <Formel tex="x+2" /> gerechnet.</>)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f'" nach="," /> <Formel tex="f''" /> und <Formel tex="f'''" nach="." /> Löse <Formel tex="f''(x)=0" nach="." /> Das ist eine lineare Gleichung.</>,
        <>Weil <Formel tex="f'''" /> konstant und ungleich null ist, ist die Kandidatenstelle eine Wendestelle. Die y-Koordinate berechnest du mit <Formel tex="f" nach="," /> die Steigung mit <Formel tex="f'" nach="." /></>,
        <>Die Wendetangente hat die Gleichung <Formel tex={t`y=m\cdot(x-x_W)+y_W`} nach="." /> Multipliziere aus und lies den Achsenabschnitt ab.</>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=-3x^2+12x-9`} nach="," /> <Formel tex={t`f''(x)=-6x+12`} /> und <Formel tex={t`f'''(x)=-6`} nach="." /></>,
        <>
          Notwendige Bedingung:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}-6x+12=0\\x=2\end{gathered}`} />
          Wegen <Formel tex={t`f'''(2)=-6\ne 0`} /> ist <Formel tex="x=2" /> eine Wendestelle.
        </>,
        <>
          y-Koordinate und Steigung:
          <Formel tex={t`f(2)=-8+24-18=-2`} nach="," /> <Formel tex={t`f'(2)=-12+24-9=3`} nach="." />
          Der Wendepunkt ist <Formel tex={t`W(2\,|\,-2)`} nach="," /> die Steigung ist <Formel tex="m=3" nach="." />
        </>,
        <>
          Wendetangente:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}y=3\cdot(x-2)-2\\{}=3x-6-2\\{}=3x-8\end{gathered}`} />
          Der Achsenabschnitt ist <Formel tex="n=-8" nach="." />
          <Bild daten={BILD_A1} unter={<>Das Schaubild {KF} mit dem Wendepunkt <Formel tex="W" /> und der Wendetangente (blau gestrichelt). Die Tangente durchdringt das Schaubild.</>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=-x^3+6x^2-9x`} nach="." /> Bestimme den Wendepunkt von {KF} und die Gleichung der Wendetangente in der Form <Formel tex="y=mx+n" nach="." />
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A1} unter={<>Das Schaubild {KF} mit dem Wendepunkt <Formel tex="W" /> und der Wendetangente (blau gestrichelt).</>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 2: zwei Wendestellen, eine davon ein Sattelpunkt. */
function Aufgabe2() {
  return (
    <Aufgabe
      nummer="2"
      titel="Zwei Wendestellen, ein Sattelpunkt"
      felder={[
        { id: 'n', name: 'Anzahl der Wendepunkte', beschriftung: <>Anzahl der Wendepunkte</>, erwartet: A2.anzahl, fehlerbilder: [fb(1, <>Du hast vermutlich durch <Formel tex="x" /> geteilt und dabei die Lösung <Formel tex="x=0" /> verloren. Klammere stattdessen <Formel tex="x" /> aus.</>)] },
        { id: 'x2', name: 'positive Wendestelle', beschriftung: <>positive Wendestelle <Formel tex="x" /></>, erwartet: A2.zweite.x },
        { id: 'y2', name: 'y-Koordinate des Wendepunkts mit positivem x', beschriftung: <>zugehöriges <Formel tex="y" /></>, erwartet: A2.zweite.y },
        { id: 'm2', name: 'Steigung der Wendetangente dort', beschriftung: <>Steigung <Formel tex="m" /></>, erwartet: A2.zweite.m, fehlerbilder: [fb(0, <>Das ist <Formel tex="f''" /> an der Wendestelle, und die ist null. Die Steigung ist <Formel tex="f'" /> an der Wendestelle.</>), fb(A2.dddf(A2.zweite.x), <>Das ist <Formel tex="f'''" /> an der Stelle, mit ihm prüfst du nur die hinreichende Bedingung. Die Steigung ist <Formel tex="f'" /> an der Wendestelle.</>)] },
        { id: 's', name: 'Anzahl der Sattelpunkte', beschriftung: <>Anzahl der Sattelpunkte</>, erwartet: A2.anzahlSattel, fehlerbilder: [fb(0, <>Berechne <Formel tex="f'" /> an beiden Wendestellen. Ist sie an einer davon null, ist die Wendetangente dort waagerecht, und es liegt ein Sattelpunkt vor.</>)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f''" /> und klammere in <Formel tex="f''(x)=0" /> aus. Teile nicht durch <Formel tex="x" nach="." /></>,
        <>Aus <Formel tex={t`4x(x-3)=0`} /> folgen zwei Kandidaten. Prüfe beide mit <Formel tex="f'''" nach="." /></>,
        <>Berechne <Formel tex="f'" /> an beiden Wendestellen. Ist der Wert null, liegt ein Sattelpunkt vor.</>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=\frac{4}{3}x^3-6x^2`} nach="," /> <Formel tex={t`f''(x)=4x^2-12x`} /> und <Formel tex={t`f'''(x)=8x-12`} nach="." /></>,
        <>
          Notwendige Bedingung:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}4x^2-12x=0\\4x(x-3)=0\end{gathered}`} />
          Also <Formel tex="x=0" /> oder <Formel tex="x=3" nach="." />
        </>,
        <>
          Hinreichende Bedingung: <Formel tex={t`f'''(0)=-12\ne 0`} /> und <Formel tex={t`f'''(3)=12\ne 0`} nach="." /> Beide Stellen sind Wendestellen, es gibt zwei Wendepunkte.
        </>,
        <>
          Steigungen und y-Koordinaten:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}f'(0)=0\\f'(3)=36-54\\{}=-18\\f(3)=27-54\\{}=-27\end{gathered}`} />
          Wegen <Formel tex="f'(0)=0" /> ist der Wendepunkt <Formel tex={t`(0\,|\,0)`} /> ein Sattelpunkt. Der zweite Wendepunkt ist <Formel tex={t`W(3\,|\,-27)`} /> mit der Steigung <Formel tex="-18" nach="." />
          <Bild daten={BILD_A2} unter={<>Das Schaubild {KF} mit dem Sattelpunkt <Formel tex="S" /> im Ursprung und dem Wendepunkt <Formel tex="W" nach="." /></>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=\frac{1}{3}x^4-2x^3`} nach="." /> Wie viele Wendepunkte hat <Formel tex="K_f" nach="?" /> Bestimme die positive Wendestelle, den zugehörigen y-Wert und die Steigung der Wendetangente dort. Wie viele der Wendepunkte sind Sattelpunkte?
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A2} unter={<>Das Schaubild {KF} mit dem Sattelpunkt <Formel tex="S" /> und dem Wendepunkt <Formel tex="W" nach="." /></>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 3: größte und kleinste Steigung auf einem Intervall. */
function Aufgabe3() {
  return (
    <Aufgabe
      nummer="3"
      titel="Größte und kleinste Steigung auf einem Intervall"
      felder={[
        { id: 'xmax', name: 'Stelle der größten Steigung', beschriftung: <>größte Steigung bei <Formel tex="x" /></>, erwartet: A3.groesst.x, fehlerbilder: [fb(0, <>Bei <Formel tex="x=0" /> hat <Formel tex="f'" /> einen Hochpunkt mit dem Wert 0, aber der Rand bei <Formel tex="x=4" /> liegt höher. Vergleiche mit den Rändern.</>)] },
        { id: 'mmax', name: 'größte Steigung', beschriftung: <>größte Steigung</>, erwartet: A3.groesst.m },
        { id: 'xmin', name: 'Stelle der kleinsten Steigung', beschriftung: <>kleinste Steigung bei <Formel tex="x" /></>, erwartet: A3.kleinst.x },
        { id: 'mmin', name: 'kleinste Steigung', beschriftung: <>kleinste Steigung</>, erwartet: A3.kleinst.m, fehlerbilder: [fb(A3.df(A3.a), <>Das ist die Steigung am linken Rand. Die Steigung an der Wendestelle <Formel tex="x=2" /> ist kleiner.</>)] },
      ]}
      hilfen={[
        <>Die Steigung ist <Formel tex="f'(x)" nach="." /> Gesucht sind der größte und der kleinste Wert von <Formel tex="f'" /> auf <Formel tex={t`[-0{,}5;\,4]`} nach="." /></>,
        <>Löse <Formel tex="f''(x)=0" /> und wähle die Lösungen im Inneren des Intervalls. Berechne <Formel tex="f'" /> dort und an den Rändern.</>,
        <>Vergleiche die drei oder vier Werte von <Formel tex="f'" nach="." /> Der größte ist die größte Steigung, der kleinste die kleinste.</>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=x^3-3x^2`} /> und <Formel tex={t`f''(x)=3x^2-6x`} nach="." /></>,
        <>
          Aus <Formel tex="f''(x)=0" /> folgt
          <Formel anzeige tex={t`\footnotesize\begin{gathered}3x(x-2)=0\\x=0\ \text{oder}\ x=2\end{gathered}`} />
          Beide Stellen liegen im Intervall <Formel tex={t`[-0{,}5;\,4]`} nach="." />
        </>,
        <>
          Werte von <Formel tex="f'" /> an den Kandidaten:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}f'(-0{,}5)\\{}=-0{,}125-0{,}75\\{}=-0{,}875\\f'(0)=0\\f'(2)=8-12\\{}=-4\\f'(4)=64-48\\{}=16\end{gathered}`} />
        </>,
        <>
          Die größte Steigung ist <Formel tex="16" /> am rechten Rand bei <Formel tex="x=4" nach="." /> Die kleinste Steigung ist <Formel tex="-4" /> an der Wendestelle <Formel tex="x=2" nach="." />
          <Bild daten={BILD_A3} unter={<>Das Schaubild von <Formel tex="f'" /> auf dem Intervall. Die gestrichelten Strecken zeigen die größte und die kleinste Steigung.</>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=\frac{1}{4}x^4-x^3`} /> auf dem Intervall <Formel tex={t`[-0{,}5;\,4]`} nach="." /> Bestimme die größte und die kleinste Steigung von {KF} auf diesem Intervall und die Stellen, an denen sie angenommen werden.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A3} unter={<>Das Schaubild der Ableitungsfunktion <Formel tex="K_{f'}" /> auf dem Intervall mit den markierten Kandidaten.</>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 4: e-Funktion, mit Taschenrechner. */
function Aufgabe4() {
  return (
    <Aufgabe
      nummer="4"
      titel="Funktion mit e-Funktion, mit Taschenrechner"
      felder={[
        { id: 'xw', name: 'Wendestelle', beschriftung: <>Wendestelle <Formel tex="x" /></>, erwartet: A4.wende.x, fehlerbilder: [fb(0, <>Das ist die Extremstelle, die Nullstelle von <Formel tex="f'" nach="." /> Gesucht ist die Nullstelle von <Formel tex="f''" nach="." /></>)] },
        { id: 'yw', name: 'y-Koordinate des Wendepunkts auf zwei Nachkommastellen', beschriftung: <>Wendepunkt: <Formel tex="y" /></>, erwartet: A4.wende.y, toleranz: 0.005 },
        { id: 'm', name: 'Steigung der Wendetangente auf zwei Nachkommastellen', beschriftung: <>Steigung <Formel tex="m" /></>, erwartet: A4.wende.m, toleranz: 0.005, fehlerbilder: [fb(0, <>Das ist <Formel tex="f''" /> an der Wendestelle. Die Steigung ist <Formel tex="f'" /> an der Wendestelle.</>, 0.005)] },
      ]}
      hilfen={[
        <>Leite mit der Produktregel ab. Jede Ableitung hat die Form <Formel tex="(\dots)\cdot e^{-x}" nach="." /></>,
        <>Der Faktor <Formel tex="e^{-x}" /> ist nie null. Es bleibt eine einfache Gleichung für den Linearfaktor in <Formel tex="f''" nach="." /></>,
        <>Berechne <Formel tex="f(1)" /> und <Formel tex="f'(1)" /> mit dem Taschenrechner, <Formel tex={t`e\approx 2{,}718`} nach="." /></>,
      ]}
      loesung={[
        <>
          Ableitungen mit der Produktregel:
          <Formel tex={t`f'(x)=e^{-x}-(x+1)e^{-x}=-x\cdot e^{-x}`} nach="," /> <Formel tex={t`f''(x)=-e^{-x}+x\cdot e^{-x}=(x-1)\cdot e^{-x}`} /> und <Formel tex={t`f'''(x)=(2-x)\cdot e^{-x}`} nach="." />
        </>,
        <>
          Notwendige Bedingung: <Formel tex={t`(x-1)\cdot e^{-x}=0`} nach="." /> Weil <Formel tex="e^{-x}>0" /> gilt, folgt <Formel tex="x=1" nach="." /> Wegen <Formel tex={t`f'''(1)=e^{-1}\approx 0{,}37\ne 0`} /> ist das eine Wendestelle.
        </>,
        <>
          y-Koordinate und Steigung:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}f(1)=2\cdot e^{-1}\\{}\approx 0{,}74\\f'(1)=-e^{-1}\\{}\approx -0{,}37\end{gathered}`} />
          Der Wendepunkt ist <Formel tex={t`W(1\,|\,0{,}74)`} nach="," /> die Wendetangente hat die Steigung <Formel tex={t`-0{,}37`} nach="." />
          <Bild daten={BILD_A4} unter={<>Das Schaubild {KF} mit dem Wendepunkt <Formel tex="W" /> und der Wendetangente (blau gestrichelt).</>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=(x+1)\cdot e^{-x}`} nach="." /> Bestimme die Wendestelle, den y-Wert des Wendepunkts und die Steigung der Wendetangente, jeweils auf zwei Nachkommastellen gerundet.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A4} unter={<>Das Schaubild {KF} mit dem Wendepunkt <Formel tex="W" /> und der Wendetangente (blau gestrichelt).</>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Frage 5: Fehler finden bei der Wendetangente. */
function Frage5() {
  return (
    <Auswahlfrage
      nummer="5"
      titel="Fehler finden"
      optionen={platziere(
        [
          opt('z4', <>Zeile 4</>, true, <>Richtig. Die Steigung der Tangente ist <Formel tex={t`f'(2)=4-8+3=-1`} nach="," /> nicht <Formel tex="f''(2)" nach="." /> Die Wendetangente ist <Formel tex={t`y=-1\cdot(x-2)+\frac{2}{3}=-x+\frac{8}{3}`} nach="." /></>),
          opt('z1', <>Zeile 1</>, false, <>Die Ableitungen in Zeile 1 stimmen: Aus <Formel tex={t`f(x)=\frac{1}{3}x^3-2x^2+3x`} /> folgen <Formel tex={t`f'(x)=x^2-4x+3`} /> und <Formel tex={t`f''(x)=2x-4`} nach="." /></>),
          opt('z2', <>Zeile 2</>, false, <>Die Zeile ist richtig: Aus <Formel tex="2x-4=0" /> folgt <Formel tex="x=2" nach="," /> und <Formel tex="f'''=2\ne 0" /> bestätigt die Wendestelle.</>),
          opt('z3', <>Zeile 3</>, false, <>Die Rechnung <Formel tex={t`f(2)=\frac{8}{3}-8+6=\frac{2}{3}`} /> stimmt, und die y-Koordinate wird mit <Formel tex="f" /> berechnet.</>),
        ],
        3,
      )}
      erklaerung={
        <>
          Die zweite Ableitung ist an der Wendestelle immer null, sie liefert also nie die Steigung der Wendetangente. Die Steigung ist der Wert von <Formel tex="f'" nach="." />
          <Bild daten={BILD_FEHLER} unter={<>Das Schaubild von <Formel tex={t`f(x)=\frac{1}{3}x^3-2x^2+3x`} /> mit dem Wendepunkt <Formel tex="W" nach="." /> Die richtige Wendetangente fällt mit der Steigung <Formel tex="-1" nach="," /> die falsche Gerade aus der Rechnung ist waagerecht und durchdringt das Schaubild nicht.</>} />
        </>
      }
    >
      <p>
        Gesucht ist die Wendetangente von <Formel tex={t`f(x)=\frac{1}{3}x^3-2x^2+3x`} nach="." /> Eine Schülerin rechnet:
      </p>
      <ol className="liste">
        <li>Zeile 1: <Formel tex={t`f'(x)=x^2-4x+3`} nach="," /> <Formel tex={t`f''(x)=2x-4`} /> und <Formel tex={t`f'''(x)=2`} nach="." /></li>
        <li>Zeile 2: <Formel tex="f''(x)=0" /> ergibt <Formel tex="x=2" nach="." /> Wegen <Formel tex="f'''(2)=2\ne 0" /> ist das eine Wendestelle.</li>
        <li>Zeile 3: <Formel tex={t`f(2)=\frac{8}{3}-8+6=\frac{2}{3}`} nach="," /> also <Formel tex={t`W\left(2\,|\,\frac{2}{3}\right)`} nach="." /></li>
        <li>Zeile 4: Die Steigung ist <Formel tex="m=f''(2)=0" nach="," /> also ist die Wendetangente <Formel tex={t`y=\frac{2}{3}`} nach="." /></li>
      </ol>
      <p>In welcher Zeile steckt der Fehler?</p>
    </Auswahlfrage>
  );
}

/** Frage 6: Bedingungen für einen Sattelpunkt. */
function Frage6() {
  return (
    <Auswahlfrage
      nummer="6"
      titel="Sattelpunkt nachweisen"
      optionen={platziere(
        [
          opt('sattel', <><Formel tex={t`f'(x_0)=0`} nach="," /> <Formel tex={t`f''(x_0)=0`} /> und <Formel tex={t`f'''(x_0)\ne 0`} nach="." /></>, true, <>Richtig. <Formel tex={t`f''(x_0)=0`} /> und <Formel tex={t`f'''(x_0)\ne 0`} /> zeigen die Wendestelle, <Formel tex={t`f'(x_0)=0`} /> macht die Wendetangente waagerecht.</>),
          opt('extrem', <><Formel tex={t`f'(x_0)=0`} /> und <Formel tex={t`f''(x_0)\ne 0`} nach="." /></>, false, <>Das ist die Bedingung für einen Extrempunkt. Ein Sattelpunkt ist ein Wendepunkt, dafür muss <Formel tex={t`f''(x_0)=0`} /> sein.</>),
          opt('nurzwei', <><Formel tex={t`f''(x_0)=0`} /> und <Formel tex={t`f'''(x_0)=0`} nach="." /></>, false, <>Mit <Formel tex={t`f'''(x_0)=0`} /> ist die Frage nach der Wendestelle offen. Außerdem fehlt <Formel tex={t`f'(x_0)=0`} nach="." /></>),
          opt('ohneddf', <><Formel tex={t`f'(x_0)=0`} /> und <Formel tex={t`f'''(x_0)\ne 0`} nach="." /></>, false, <>Es fehlt <Formel tex={t`f''(x_0)=0`} nach=":" /> Ohne sie gibt es keinen Hinweis auf eine Wendestelle.</>),
        ],
        1,
      )}
      erklaerung={<>Ein Sattelpunkt ist ein Wendepunkt mit waagerechter Tangente. Du brauchst also die Wendestelle (<Formel tex={t`f''(x_0)=0`} /> und <Formel tex={t`f'''(x_0)\ne 0`} nach=")" /> und zusätzlich <Formel tex={t`f'(x_0)=0`} nach="." /> Zum Beispiel erfüllt <Formel tex={t`f(x)=x^3`} /> bei <Formel tex="x_0=0" /> alle drei Bedingungen.</>}
    >
      <p>
        Welche Bedingungen genügen, damit bei <Formel tex="x_0" /> sicher ein Sattelpunkt von <Formel tex="K_f" /> liegt?
      </p>
    </Auswahlfrage>
  );
}

/** Frage 7: f″ = 0 ohne Wendepunkt. */
function Frage7() {
  return (
    <Auswahlfrage
      nummer="7"
      titel="Kein Wendepunkt trotz f″ gleich null"
      optionen={platziere(
        [
          opt('vz', <><Formel tex="f''(x)=12x^2" /> ist links und rechts von <Formel tex="x=0" /> positiv und wechselt das Vorzeichen nicht.</>, true, <>Richtig. Ohne Vorzeichenwechsel von <Formel tex="f''" /> ändert sich die Krümmung nicht, es bleibt eine Linkskurve. Der Punkt bei <Formel tex="x=0" /> ist ein Tiefpunkt.</>),
          opt('dddf', <>Weil <Formel tex="f'''(0)=0" /> ist.</>, false, <><Formel tex="f'''(x_0)=0" /> allein schließt keinen Wendepunkt aus: <Formel tex={t`f(x)=x^5`} /> hat bei <Formel tex="x=0" /> einen Wendepunkt mit <Formel tex={t`f'''(0)=0`} nach="." /></>),
          opt('df', <>Weil <Formel tex="f'(0)=0" /> ist.</>, false, <>Auch Wendepunkte können waagerechte Tangenten haben, das sind die Sattelpunkte.</>),
          opt('ddf', <>Weil <Formel tex="f''(0)=0" /> ist.</>, false, <><Formel tex="f''(x_0)=0" /> ist die notwendige Bedingung für eine Wendestelle. Sie ist hier erfüllt, reicht aber nicht aus.</>),
        ],
        2,
      )}
      erklaerung={<>Bei <Formel tex={t`f(x)=x^4`} /> ist <Formel tex="f''(x)=12x^2\ge 0" /> für alle <Formel tex="x" nach="." /> Die Nullstelle <Formel tex="x=0" /> ist eine Berührstelle von <Formel tex="K_{f''}" /> mit der x-Achse, kein Schnittpunkt. Entscheidend für die Wendestelle ist der Vorzeichenwechsel von <Formel tex="f''" nach="." /></>}
    >
      <p>
        Für <Formel tex={t`f(x)=x^4`} /> gilt <Formel tex="f''(0)=0" /> und <Formel tex="f'''(0)=0" nach="." /> Warum liegt bei <Formel tex="x=0" /> trotzdem kein Wendepunkt?
      </p>
    </Auswahlfrage>
  );
}

export function Ueberpruefen() {
  return (
    <Abschnitt id="ueberpruefen" titel="Überprüfen">
      <Eingabehinweis />
      <h3>Wendepunkte und Wendetangenten</h3>
      <Aufgabe1 />
      <Aufgabe2 />
      <h3>Steigung auf einem Intervall, Taschenrechner</h3>
      <Aufgabe3 />
      <Aufgabe4 />
      <h3>Fragen</h3>
      <Frage5 />
      <Frage6 />
      <Frage7 />
    </Abschnitt>
  );
}
