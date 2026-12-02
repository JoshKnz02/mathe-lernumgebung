import { Abschnitt } from '@/components/Abschnitt';
import { Aufgabe } from '@/components/Aufgabe';
import { Auswahlfrage } from '@/components/Auswahlfrage';
import { Formel } from '@/components/Formel';
import { Hinweis } from '@/components/Hinweis';
import { Bild, Kontrollschaubild } from '@/components/Messbild';
import { fb, opt, platziere, t } from '@/lib/modulhilfen';
import { BILD_A1, BILD_A2, BILD_A3, BILD_A4, BILD_A5, BILD_FEHLER } from './Bilder';
import { A1, A2, A3, A4, A5, ANZAHL_VERGLEICH } from './daten';

const KF = <Formel tex="K_f" />;

function Eingabehinweis() {
  return (
    <Hinweis titel="Eingabe">
      Gib Zahlen als ganze Zahl oder als Dezimalzahl mit Komma ein, zum Beispiel <code>2</code> oder <code>-1,5</code>, ohne Einheit. Negative Zahlen schreibst du mit Minuszeichen. Wo die Aufgabe es verlangt, rundest du auf zwei Nachkommastellen. Bei den Auswahlfragen wählst du genau eine Antwort aus.
    </Hinweis>
  );
}

/** Aufgabe 1: Rezept an einer Funktion dritten Grades. */
function Aufgabe1() {
  return (
    <Aufgabe
      nummer="1"
      titel="Extrempunkte einer Funktion dritten Grades"
      felder={[
        { id: 'xh', name: 'x-Koordinate des Hochpunkts', beschriftung: <>Hochpunkt: <Formel tex="x" /></>, erwartet: A1.hoch.x, fehlerbilder: [fb(A1.tief.x, <>Das ist die Stelle des Tiefpunkts. Prüfe mit <Formel tex="f''" nach=":" /> Ist <Formel tex="f''" /> an der Stelle negativ, liegt dort ein Hochpunkt.</>)] },
        { id: 'yh', name: 'y-Koordinate des Hochpunkts', beschriftung: <>Hochpunkt: <Formel tex="y" /></>, erwartet: A1.hoch.y, fehlerbilder: [fb(A1.ddf(A1.hoch.x), <>Das ist <Formel tex="f''" /> an der Stelle. Die y-Koordinate berechnest du mit <Formel tex="f" nach="." /></>)] },
        { id: 'xt', name: 'x-Koordinate des Tiefpunkts', beschriftung: <>Tiefpunkt: <Formel tex="x" /></>, erwartet: A1.tief.x },
        { id: 'yt', name: 'y-Koordinate des Tiefpunkts', beschriftung: <>Tiefpunkt: <Formel tex="y" /></>, erwartet: A1.tief.y, fehlerbilder: [fb(A1.ddf(A1.tief.x), <>Das ist <Formel tex="f''" /> an der Stelle. Die y-Koordinate berechnest du mit <Formel tex="f" nach="." /></>)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f'" /> und <Formel tex="f''" nach="." /> Löse <Formel tex="f'(x)=0" nach="." /> Die Gleichung ist quadratisch, teile zuerst durch den Vorfaktor von <Formel tex="x^2" nach="."/></>,
        <>Aus <Formel tex={t`x^2-2x-3=0`} /> erhältst du die Kandidaten mit der pq-Formel oder durch Faktorisieren. Setze sie in <Formel tex="f''" /> ein: Negativ bedeutet Hochpunkt, positiv Tiefpunkt.</>,
        <>Die y-Koordinaten berechnest du mit <Formel tex="f" nach="," /> nicht mit <Formel tex="f''" nach="." /></>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=3x^2-6x-9`} /> und <Formel tex={t`f''(x)=6x-6`} nach="." /></>,
        <>
          Notwendige Bedingung: <Formel tex="f'(x)=0" nach=":" />
          <Formel anzeige tex={t`\footnotesize\begin{gathered}3x^2-6x-9=0\\x^2-2x-3=0\\(x+1)(x-3)=0\end{gathered}`} />
          Die Kandidaten sind <Formel tex="x=-1" /> und <Formel tex="x=3" nach="." />
        </>,
        <>Hinreichende Bedingung: <Formel tex="f''(-1)=-12<0" /> ergibt einen Hochpunkt, <Formel tex="f''(3)=12>0" /> einen Tiefpunkt.</>,
        <>
          y-Koordinaten mit <Formel tex="f" nach=":" />
          <Formel tex={t`f(-1)=-1-3+9+5=10`} /> und <Formel tex={t`f(3)=27-27-27+5=-22`} nach="." />
          Es ist <Formel tex={t`H(-1\,|\,10)`} /> und <Formel tex={t`T(3\,|\,-22)`} nach="." />
          <Bild daten={BILD_A1} unter={<>Das Schaubild {KF} mit dem Hochpunkt <Formel tex="H" /> und dem Tiefpunkt <Formel tex="T" nach="." /></>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=x^3-3x^2-9x+5`} nach="." /> Bestimme die Koordinaten des Hochpunkts und des Tiefpunkts von {KF} und weise sie nach.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A1} unter={<>Das Schaubild {KF} mit dem Hochpunkt <Formel tex="H" /> und dem Tiefpunkt <Formel tex="T" nach="." /></>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 2: Ausklammern, mehrere Lösungen. */
function Aufgabe2() {
  return (
    <Aufgabe
      nummer="2"
      titel="Ausklammern und alle Lösungen finden"
      felder={[
        { id: 'n', name: 'Anzahl der Extrempunkte', beschriftung: <>Anzahl der Extrempunkte</>, erwartet: A2.anzahl, fehlerbilder: [fb(2, <>Du hast vermutlich durch <Formel tex="x" /> geteilt und dabei die Lösung <Formel tex="x=0" /> verloren. Klammere stattdessen <Formel tex="x" /> aus.</>)] },
        { id: 'ddf', name: 'Wert der zweiten Ableitung an der Stelle 0', beschriftung: <><Formel tex="f''(0)" /></>, erwartet: A2.ddf(0) },
        { id: 'xt', name: 'positive Tiefstelle', beschriftung: <>positive Tiefstelle <Formel tex="x" /></>, erwartet: A2.tief.x, fehlerbilder: [fb(4, <>Aus <Formel tex="x^2=4" /> folgt <Formel tex="x=2" /> oder <Formel tex="x=-2" nach="." /> Die Zahl 4 selbst ist keine Lösung.</>)] },
        { id: 'yt', name: 'y-Koordinate der Tiefpunkte', beschriftung: <>Tiefpunkte: <Formel tex="y" /></>, erwartet: A2.tief.y, fehlerbilder: [fb(16, <>Rechne <Formel tex={t`f(2)=2^4-8\cdot 2^2`} /> noch einmal, <Formel tex={t`2^4`} /> ist 16, <Formel tex={t`8\cdot 2^2`} /> ist 32.</>)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f'" /> und klammere in <Formel tex="f'(x)=0" /> einen gemeinsamen Faktor aus. Teile nicht durch <Formel tex="x" nach="." /></>,
        <>Aus <Formel tex={t`4x(x^2-4)=0`} /> folgt <Formel tex="x=0" /> oder <Formel tex="x^2=4" nach="." /> Es gibt drei Kandidaten.</>,
        <>Das Schaubild von <Formel tex="f" /> ist symmetrisch zur y-Achse, denn es kommen nur gerade Hochzahlen vor. Beide Tiefpunkte haben deshalb denselben y-Wert.</>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=4x^3-16x`} /> und <Formel tex={t`f''(x)=12x^2-16`} nach="." /></>,
        <>
          Notwendige Bedingung:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}4x^3-16x=0\\4x(x^2-4)=0\end{gathered}`} />
          Daraus folgt <Formel tex="x=0" /> oder <Formel tex="x^2=4" nach="," /> also <Formel tex="x=0" nach="," /> <Formel tex="x=2" /> oder <Formel tex="x=-2" nach="." />
        </>,
        <>
          Hinreichende Bedingung:
          <Formel tex="f''(0)=-16<0" /> und <Formel tex={t`f''(\pm 2)=48-16=32>0`} nach="." />
          Bei <Formel tex="x=0" /> liegt ein Hochpunkt, bei <Formel tex="x=\pm 2" /> liegen Tiefpunkte. Es gibt drei Extrempunkte.
        </>,
        <>
          y-Koordinaten: <Formel tex={t`f(0)=0`} /> und <Formel tex={t`f(\pm 2)=16-32=-16`} nach="." /> Es ist <Formel tex={t`H(0\,|\,0)`} /> und <Formel tex={t`T(\pm 2\,|\,-16)`} nach="." />
          <Bild daten={BILD_A2} unter={<>Das Schaubild {KF} ist symmetrisch zur y-Achse, mit dem Hochpunkt im Ursprung und zwei gleich tiefen Tiefpunkten.</>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=x^4-8x^2`} nach="." /> Wie viele Extrempunkte hat <Formel tex="K_f" nach="?" /> Wie groß ist <Formel tex="f''(0)" nach="?" /> Bestimme die positive Stelle eines Tiefpunkts und die y-Koordinate der Tiefpunkte.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A2} unter={<>Das Schaubild {KF} mit dem Hochpunkt <Formel tex="H" /> und den beiden Tiefpunkten <Formel tex="T" nach="." /></>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 3: Produkt mit e^x. */
function Aufgabe3() {
  return (
    <Aufgabe
      nummer="3"
      titel="Funktion mit e-Funktion"
      felder={[
        { id: 'x', name: 'Stelle des Extrempunkts', beschriftung: <>Extremstelle <Formel tex="x" /></>, erwartet: A3.tief.x, fehlerbilder: [fb(2, <>Das ist die Nullstelle von <Formel tex="f" nach="." /> Gesucht ist die Nullstelle von <Formel tex="f'" nach="." /></>)] },
        { id: 'ddf', name: 'zweite Ableitung an dieser Stelle auf zwei Nachkommastellen', beschriftung: <><Formel tex="f''" /> an dieser Stelle</>, erwartet: A3.ddfBei1, toleranz: 0.005 },
        { id: 'y', name: 'y-Koordinate des Extrempunkts auf zwei Nachkommastellen', beschriftung: <>Extremwert <Formel tex="y" /></>, erwartet: A3.tief.y, toleranz: 0.005, fehlerbilder: [fb(0, <>Das ist <Formel tex="f'" /> an der Stelle. Die y-Koordinate berechnest du mit <Formel tex="f" nach="." /></>)] },
      ]}
      hilfen={[
        <>Leite mit der Produktregel ab und klammere <Formel tex="e^x" /> aus. Dann ist <Formel tex="f'(x)" /> ein Produkt aus einem Linearfaktor und <Formel tex="e^x" nach="." /></>,
        <>Der Faktor <Formel tex="e^x" /> ist nie null. Es bleibt eine einfache Gleichung für den Linearfaktor.</>,
        <>Setze die Stelle in <Formel tex="f''" /> ein, um den Typ zu bestimmen, und in <Formel tex="f" nach="," /> um den y-Wert zu erhalten. Rechne mit <Formel tex={t`e\approx 2{,}718`} nach="." /></>,
      ]}
      loesung={[
        <>
          Ableitungen mit der Produktregel:
          <Formel tex={t`f'(x)=1\cdot e^x+(x-2)\cdot e^x=(x-1)\cdot e^x`} /> und <Formel tex={t`f''(x)=x\cdot e^x`} nach="." />
        </>,
        <>
          Notwendige Bedingung: <Formel tex={t`(x-1)\cdot e^x=0`} nach="." /> Weil <Formel tex="e^x>0" /> gilt, folgt <Formel tex="x-1=0" /> und damit <Formel tex="x=1" nach="." />
        </>,
        <>Hinreichende Bedingung: <Formel tex={t`f''(1)=e\approx 2{,}72>0`} nach="," /> also ein Tiefpunkt.</>,
        <>
          y-Koordinate: <Formel tex={t`f(1)=(1-2)\cdot e=-e\approx -2{,}72`} nach="." /> Der Tiefpunkt ist <Formel tex={t`T(1\,|\,-e)`} nach="." />
          <Bild daten={BILD_A3} unter={<>Das Schaubild {KF} mit dem Tiefpunkt <Formel tex="T" nach="." /></>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=(x-2)\cdot e^x`} nach="." /> Bestimme die Extremstelle, den Wert der zweiten Ableitung dort und den y-Wert des Extrempunkts, jeweils auf zwei Nachkommastellen gerundet.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A3} unter={<>Das Schaubild {KF} mit dem Tiefpunkt <Formel tex="T" nach="." /></>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 4: größter und kleinster Wert auf einem Intervall. */
function Aufgabe4() {
  return (
    <Aufgabe
      nummer="4"
      titel="Größter und kleinster Wert auf einem Intervall"
      felder={[
        { id: 'xmax', name: 'Stelle des größten Werts', beschriftung: <>größter Wert bei <Formel tex="x" /></>, erwartet: A4.groesst.x },
        { id: 'ymax', name: 'größter Wert', beschriftung: <>größter Wert</>, erwartet: A4.groesst.y, fehlerbilder: [fb(A4.randOben, <>Das ist <Formel tex="f(4)" nach="," /> der Wert im rechten Randpunkt. Es gibt aber noch einen höheren Funktionswert im Inneren des Intervalls.</>)] },
        { id: 'xmin', name: 'Stelle des kleinsten Werts', beschriftung: <>kleinster Wert bei <Formel tex="x" /></>, erwartet: A4.kleinst.x, fehlerbilder: [fb(-1, <>Die Stelle <Formel tex="x=-1" /> liegt nicht im Intervall <Formel tex="[0;\,4]" nach="." /> Prüfe, welche Kandidaten im Intervall liegen.</>)] },
        { id: 'ymin', name: 'kleinster Wert', beschriftung: <>kleinster Wert</>, erwartet: A4.kleinst.y, fehlerbilder: [fb(A4.tiefAusserhalb, <>Der Tiefpunkt bei <Formel tex="x=-1" /> liegt außerhalb des Intervalls <Formel tex="[0;\,4]" nach="." /> Er zählt hier nicht.</>)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f'" /> und löse <Formel tex="f'(x)=0" nach="." /> Nicht jede Lösung liegt im Intervall <Formel tex="[0;\,4]" nach="." /></>,
        <>Die Kandidaten sind die Randpunkte <Formel tex="x=0" /> und <Formel tex="x=4" /> und die Lösungen von <Formel tex="f'(x)=0" /> im Inneren des Intervalls. Berechne die Funktionswerte aller Kandidaten.</>,
        <>Vergleiche die Funktionswerte: Der größte ist der größte Wert, der kleinste der kleinste Wert.</>,
      ]}
      loesung={[
        <>
          Ableitung: <Formel tex={t`f'(x)=-3x^2+6x+9`} nach="." />
          <Formel anzeige tex={t`\footnotesize\begin{gathered}-3x^2+6x+9=0\\x^2-2x-3=0\\(x+1)(x-3)=0\end{gathered}`} />
          Die Kandidaten sind <Formel tex="x=-1" /> und <Formel tex="x=3" nach="." />
        </>,
        <>Nur <Formel tex="x=3" /> liegt im Intervall <Formel tex="[0;\,4]" nach="." /> Die Stelle <Formel tex="x=-1" /> wird nicht betrachtet.</>,
        <>
          Funktionswerte der Kandidaten:
          <Formel tex="f(0)=0" nach="," /> <Formel tex={t`f(3)=-27+27+27=27`} /> und <Formel tex={t`f(4)=-64+48+36=20`} nach="." />
        </>,
        <>
          Der größte Wert ist <Formel tex="27" /> bei <Formel tex="x=3" nach="," /> im Hochpunkt. Der kleinste Wert ist <Formel tex="0" /> bei <Formel tex="x=0" nach="," /> im linken Randpunkt.
          <Bild daten={BILD_A4} unter={<>Das Schaubild {KF} nur auf dem Intervall <Formel tex="[0;\,4]" nach="." /> Der Hochpunkt <Formel tex="H" /> ist der höchste Punkt, der linke Randpunkt <Formel tex="R" /> ist der tiefste.</>} />
        </>,
      ]}
    >
      <p>
        Die Funktion <Formel tex={t`f(x)=-x^3+3x^2+9x`} /> wird nur auf dem Intervall <Formel tex="[0;\,4]" /> betrachtet. Bestimme den größten und den kleinsten Wert von <Formel tex="f" /> auf diesem Intervall und die Stellen, an denen sie angenommen werden.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A4} unter={<>Das Schaubild {KF} auf dem Intervall <Formel tex="[0;\,4]" nach="." /> Der Hochpunkt <Formel tex="H" /> und die Randpunkte <Formel tex="R" /> sind markiert.</>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Aufgabe 5: Sinus und Kosinus, mit Taschenrechner. */
function Aufgabe5() {
  return (
    <Aufgabe
      nummer="5"
      titel="Funktion mit Kosinus, mit Taschenrechner"
      felder={[
        { id: 'xh', name: 'Stelle des Hochpunkts auf zwei Nachkommastellen', beschriftung: <>Hochpunkt: <Formel tex="x" /></>, erwartet: A5.hoch.x, toleranz: 0.005 },
        { id: 'yh', name: 'y-Koordinate des Hochpunkts auf zwei Nachkommastellen', beschriftung: <>Hochpunkt: <Formel tex="y" /></>, erwartet: A5.hoch.y, toleranz: 0.005 },
        { id: 'xt', name: 'Stelle des Tiefpunkts auf zwei Nachkommastellen', beschriftung: <>Tiefpunkt: <Formel tex="x" /></>, erwartet: A5.tief.x, toleranz: 0.005 },
        { id: 'yt', name: 'y-Koordinate des Tiefpunkts auf zwei Nachkommastellen', beschriftung: <>Tiefpunkt: <Formel tex="y" /></>, erwartet: A5.tief.y, toleranz: 0.005, fehlerbilder: [fb(A5.tief.x, <>Das ist die x-Koordinate des Tiefpunkts. Die y-Koordinate berechnest du mit <Formel tex="f" nach="." /></>, 0.005)] },
      ]}
      hilfen={[
        <>Bilde <Formel tex="f'" /> und <Formel tex="f''" nach="." /> Die Ableitung von <Formel tex={t`\cos x`} /> ist <Formel tex={t`-\sin x`} nach="." /> Der Taschenrechner steht auf Bogenmaß.</>,
        <>Aus <Formel tex="f'(x)=0" /> folgt <Formel tex={t`\sin x=\frac{1}{2}`} nach="." /> Im Intervall <Formel tex={t`[0;\,2\pi]`} /> gibt es zwei Lösungen: <Formel tex={t`x_1=\sin^{-1}\left(\frac{1}{2}\right)`} /> und <Formel tex={t`x_2=\pi-x_1`} nach="." /></>,
        <>Setze beide Stellen in <Formel tex="f''" /> ein und berechne die y-Werte mit <Formel tex="f" nach="." /></>,
      ]}
      loesung={[
        <>Ableitungen: <Formel tex={t`f'(x)=1-2\sin x`} /> und <Formel tex={t`f''(x)=-2\cos x`} nach="." /></>,
        <>
          Notwendige Bedingung:
          <Formel anzeige tex={t`\footnotesize\begin{gathered}1-2\sin x=0\\\sin x=\frac{1}{2}\end{gathered}`} />
          Es ist <Formel tex={t`x_1=\frac{\pi}{6}\approx 0{,}52`} /> und <Formel tex={t`x_2=\pi-\frac{\pi}{6}=\frac{5\pi}{6}\approx 2{,}62`} nach="." />
        </>,
        <>
          Hinreichende Bedingung:
          <Formel tex={t`f''(x_1)=-2\cos\frac{\pi}{6}=-\sqrt{3}<0`} nach="," /> <Formel tex={t`f''(x_2)=-2\cos\frac{5\pi}{6}=\sqrt{3}>0`} nach="." />
          Bei <Formel tex="x_1" /> liegt ein Hochpunkt, bei <Formel tex="x_2" /> ein Tiefpunkt.
        </>,
        <>
          y-Koordinaten:
          <Formel tex={t`f(x_1)=\frac{\pi}{6}+2\cos\frac{\pi}{6}\approx 2{,}26`} nach="," /> <Formel tex={t`f(x_2)=\frac{5\pi}{6}+2\cos\frac{5\pi}{6}\approx 0{,}89`} nach="." />
          Es ist <Formel tex={t`H(0{,}52\,|\,2{,}26)`} /> und <Formel tex={t`T(2{,}62\,|\,0{,}89)`} nach="." />
          <Bild daten={BILD_A5} unter={<>Das Schaubild {KF} auf dem Intervall <Formel tex={t`[0;\,2\pi]`} /> mit dem Hochpunkt <Formel tex="H" /> und dem Tiefpunkt <Formel tex="T" nach="." /></>} />
        </>,
      ]}
    >
      <p>
        Gegeben ist <Formel tex={t`f(x)=x+2\cos x`} /> für <Formel tex={t`0\le x\le 2\pi`} nach="." /> Bestimme die Extrempunkte von {KF} mit dem Taschenrechner auf zwei Nachkommastellen genau.
      </p>
      <Kontrollschaubild>
        <Bild daten={BILD_A5} unter={<>Das Schaubild {KF} auf dem Intervall <Formel tex={t`[0;\,2\pi]`} /> mit einem Hochpunkt <Formel tex="H" /> und einem Tiefpunkt <Formel tex="T" nach="." /></>} />
      </Kontrollschaubild>
    </Aufgabe>
  );
}

/** Frage 6: das passende Verfahren. */
function Frage6() {
  return (
    <Auswahlfrage
      nummer="6"
      titel="Das passende Verfahren"
      optionen={platziere(
        [
          opt('klammern', <>Gemeinsamen Faktor <Formel tex="5x" /> ausklammern: <Formel tex={t`5x(x^2-4)=0`} nach="," /> also <Formel tex="x=0" nach="," /> <Formel tex="x=2" /> oder <Formel tex="x=-2" nach="." /></>, true, <>Richtig. Durch das Ausklammern bleibt die Lösung <Formel tex="x=0" /> erhalten, und der Satz vom Nullprodukt liefert alle drei Lösungen.</>),
          opt('teilen', <>Durch <Formel tex="x" /> teilen: <Formel tex="5x^2-20=0" nach="," /> also <Formel tex="x=2" /> oder <Formel tex="x=-2" nach="."/></>, false, <>Das Teilen durch <Formel tex="x" /> geht nur für <Formel tex={t`x\ne 0`} nach="." /> Dabei geht die Lösung <Formel tex="x=0" /> verloren. Klammere stattdessen aus.</>),
          opt('pq', <>Die pq-Formel anwenden, weil die Gleichung ganzrational ist.</>, false, <>Die pq-Formel gilt für quadratische Gleichungen der Form <Formel tex={t`x^2+px+q=0`} nach="." /> Hier steht <Formel tex="x^3" nach="." /> Klammere zuerst aus.</>),
          opt('wurzel', <>Beide Seiten durch <Formel tex="5" /> teilen und die dritte Wurzel ziehen.</>, false, <>Auf der linken Seite stehen zwei verschiedene Potenzen von <Formel tex="x" nach="." /> Die Wurzel kann man nur ziehen, wenn eine einzelne Potenz alleine steht.</>),
        ],
        2,
      )}
      erklaerung={<>Bei <Formel tex={t`5x^3-20x=0`} /> fehlt das konstante Glied. Klammere die kleinste vorkommende Potenz von <Formel tex="x" /> aus: <Formel tex={t`5x(x^2-4)=0`} nach="." /> Ein Produkt ist null, wenn ein Faktor null ist: <Formel tex="x=0" /> oder <Formel tex="x^2=4" nach="." /> Die zweite Gleichung hat zwei Lösungen. Es gibt also drei Kandidaten.</>}
    >
      <p>
        Die Ableitung einer Funktion ist <Formel tex={t`f'(x)=5x^3-20x`} nach="." /> Welche Rechnung löst <Formel tex="f'(x)=0" /> vollständig?
      </p>
    </Auswahlfrage>
  );
}

/** Frage 7: Fehler finden. */
function Frage7() {
  return (
    <Auswahlfrage
      nummer="7"
      titel="Fehler finden"
      optionen={platziere(
        [
          opt('z2', <>Zeile 2</>, true, <>Richtig. Aus <Formel tex="x^2=4" /> folgt <Formel tex="x=2" /> oder <Formel tex="x=-2" nach="." /> Die zweite Lösung fehlt in der Rechnung.</>),
          opt('z1', <>Zeile 1</>, false, <>Die Ableitungen in Zeile 1 stimmen: <Formel tex={t`(x^3-12x)'=3x^2-12`} /> und <Formel tex={t`(3x^2-12)'=6x`} nach="." /></>),
          opt('z3', <>Zeile 3</>, false, <>Die Zeile ist für sich richtig: <Formel tex="f''(2)=12>0" /> bedeutet einen Tiefpunkt. Der Fehler liegt früher, es fehlt ein Kandidat.</>),
          opt('z4', <>Zeile 4</>, false, <>Die Rechnung <Formel tex="f(2)=8-24=-16" /> stimmt, und die y-Koordinate wird mit <Formel tex="f" /> berechnet.</>),
        ],
        1,
      )}
      erklaerung={
        <>
          Die Gleichung <Formel tex="x^2=4" /> hat zwei Lösungen. Mit <Formel tex="x=-2" /> gilt <Formel tex={t`f''(-2)=-12<0`} nach="," /> es liegt dort ein Hochpunkt <Formel tex={t`H(-2\,|\,16)`} nach="." /> Er fehlt in der Rechnung.
          <Bild daten={BILD_FEHLER} unter={<>Das Schaubild von <Formel tex={t`f(x)=x^3-12x`} /> hat einen Hochpunkt <Formel tex="H" /> und einen Tiefpunkt <Formel tex="T" nach="." /> Die Rechnung hat nur den Tiefpunkt gefunden.</>} />
        </>
      }
    >
      <p>
        Gesucht sind die Extrempunkte von <Formel tex={t`f(x)=x^3-12x`} nach="." /> Eine Schülerin rechnet:
      </p>
      <ol className="liste">
        <li>Zeile 1: <Formel tex={t`f'(x)=3x^2-12`} /> und <Formel tex={t`f''(x)=6x`} nach="." /></li>
        <li>Zeile 2: <Formel tex={t`3x^2-12=0`} /> ergibt <Formel tex="x^2=4" /> und damit <Formel tex="x=2" nach="." /></li>
        <li>Zeile 3: <Formel tex="f''(2)=12>0" nach="," /> also ein Tiefpunkt.</li>
        <li>Zeile 4: <Formel tex="f(2)=8-24=-16" nach="," /> also <Formel tex={t`T(2\,|\,-16)`} nach="." /></li>
      </ol>
      <p>In welcher Zeile steckt der Fehler?</p>
    </Auswahlfrage>
  );
}

/** Frage 8: Anzahl der Kandidaten. */
function Frage8() {
  return (
    <Auswahlfrage
      nummer="8"
      titel="Wie viele Werte vergleichen?"
      optionen={platziere(
        [
          opt('vier', <>{ANZAHL_VERGLEICH} Werte</>, true, <>Richtig. Zwei Stellen mit <Formel tex="f'(x)=0" /> und zwei Randpunkte ergeben vier Kandidaten.</>),
          opt('zwei', <>2 Werte</>, false, <>Das wären nur die beiden Stellen mit <Formel tex="f'(x)=0" nach="." /> Die Randpunkte können den größten oder den kleinsten Wert annehmen und müssen mitgeprüft werden.</>),
          opt('drei', <>3 Werte</>, false, <>Mit drei Werten fehlt ein Kandidat: Es gibt zwei Randpunkte und zwei innere Stellen, zusammen vier.</>),
          opt('zwei-rand', <>2 Werte, nämlich die beiden Randpunkte</>, false, <>Die Randpunkte allein reichen nicht. Der größte Wert kann auch in einem Hochpunkt im Inneren liegen.</>),
        ],
        3,
      )}
      erklaerung={<>Kandidaten sind die beiden Randpunkte und alle Stellen mit <Formel tex="f'(x)=0" /> im Inneren des Intervalls. Hier sind das <Formel tex="2+2=4" /> Kandidaten. Du berechnest ihre Funktionswerte und vergleichst: Der größte ist der größte Wert von <Formel tex="f" /> auf dem Intervall, der kleinste der kleinste Wert.</>}
    >
      <p>
        Die Funktion <Formel tex="f" /> wird auf einem Intervall <Formel tex="[a;\,b]" /> betrachtet. Die Gleichung <Formel tex="f'(x)=0" /> hat im Inneren des Intervalls genau zwei Lösungen. Wie viele Funktionswerte musst du berechnen und vergleichen, um den größten und den kleinsten Wert von <Formel tex="f" /> auf dem Intervall zu bestimmen?
      </p>
    </Auswahlfrage>
  );
}

export function Ueberpruefen() {
  return (
    <Abschnitt id="ueberpruefen" titel="Überprüfen">
      <Eingabehinweis />
      <h3>Rezeptaufgaben</h3>
      <Aufgabe1 />
      <Aufgabe2 />
      <Aufgabe3 />
      <h3>Größter und kleinster Wert, Taschenrechner</h3>
      <Aufgabe4 />
      <Aufgabe5 />
      <h3>Fragen</h3>
      <Frage6 />
      <Frage7 />
      <Frage8 />
    </Abschnitt>
  );
}
