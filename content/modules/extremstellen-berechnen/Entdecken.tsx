import { Abschnitt } from '@/components/Abschnitt';
import { Beobachtung } from '@/components/Beobachtung';
import { Formel } from '@/components/Formel';
import { Bild } from '@/components/Messbild';
import { Modulverweis } from '@/components/Modulverweis';
import { t } from '@/lib/modulhilfen';
import { BILD_KANDIDATEN, BILD_RAND_HOEHER } from './Bilder';
import { Extremwertlabor } from './Extremwertlabor';

const KF = <Formel tex="K_f" />;

export function Entdecken() {
  return (
    <Abschnitt id="entdecken" titel="Entdecken">
      <h3>Vermutung</h3>
      <p>Überlege zuerst, bevor du weiterliest. Notiere deine Vermutungen.</p>
      <p>
        Du betrachtest eine Funktion <Formel tex="f" /> nur auf einem Intervall <Formel tex="[a;\,b]" nach="." /> Der Rest des Schaubilds interessiert nicht.
      </p>
      <ol className="auftraege">
        <li>
          <p>
            {KF} hat auf dem Intervall einen Hochpunkt <Formel tex="H" nach="." /> Ist <Formel tex="H" /> automatisch der höchste Punkt des Schaubilds auf dem Intervall? Wo könnte der höchste Punkt sonst liegen?
          </p>
          <Beobachtung
            bild={
              <Bild
                daten={BILD_RAND_HOEHER}
                unter={
                  <>
                    {KF} auf dem Intervall <Formel tex="[-2;\,6]" nach="." /> Der Hochpunkt <Formel tex="H" /> liegt bei <Formel tex={t`x=-1`} /> in der Höhe <Formel tex={t`4{,}25`} nach="." /> Der rechte Randpunkt <Formel tex="R" /> liegt bei <Formel tex="x=6" /> in der Höhe <Formel tex={t`16{,}5`} nach="," /> also höher als <Formel tex="H" nach="." />
                  </>
                }
              />
            }
          >
            Nein. Ein Hochpunkt ist nur lokal der höchste Punkt, in seiner Umgebung. Auf dem Intervall kann ein <strong>Randpunkt</strong> höher liegen, wenn das Schaubild zum Rand hin weiter ansteigt. Der höchste Punkt auf dem Intervall liegt also entweder in einem Hochpunkt im Inneren oder in einem der beiden Randpunkte.
          </Beobachtung>
        </li>
        <li>
          <p>
            Du willst den größten und den kleinsten Wert von <Formel tex="f" /> auf <Formel tex="[a;\,b]" /> sicher finden. Welche Stellen musst du dafür auf Funktionswerte prüfen, und was machst du dann mit den Werten? Was gilt, wenn es im Intervall keine Stelle mit <Formel tex="f'(x)=0" /> gibt?
          </p>
          <Beobachtung
            bild={
              <Bild
                daten={BILD_KANDIDATEN}
                unter={
                  <>
                    Die Funktion <Formel tex={t`f(x)=\frac{1}{8}x^4-x^2+1`} /> auf dem Intervall <Formel tex="[-1;\,3]" nach=":" /> Die Kandidaten sind die Randpunkte <Formel tex="R" /> bei <Formel tex="x=-1" /> und <Formel tex="x=3" /> sowie <Formel tex="H" /> bei <Formel tex="x=0" /> und <Formel tex="T" /> bei <Formel tex="x=2" nach="." /> Der größte Wert <Formel tex={t`2{,}125`} /> gehört zum rechten Randpunkt, der kleinste Wert <Formel tex="-1" /> zu <Formel tex="T" nach="." />
                  </>
                }
              />
            }
          >
            Du prüfst die <strong>Kandidaten</strong>: die beiden Randpunkte und alle Stellen mit <Formel tex="f'(x)=0" /> im Inneren des Intervalls. Dort und nur dort können der größte und der kleinste Wert liegen. Du berechnest die Funktionswerte aller Kandidaten und vergleichst sie: Der größte dieser Funktionswerte ist der größte Wert von <Formel tex="f" /> auf dem Intervall, der kleinste Funktionswert ist der kleinste Wert. Gibt es im Inneren keine Stelle mit <Formel tex="f'(x)=0" nach="," /> bleiben nur die Randpunkte, dann liegen beide Extremwerte am Rand.
          </Beobachtung>
        </li>
      </ol>

      <h3>Extremwertlabor</h3>
      <p>
        Im Labor siehst du <Formel tex="K_f" /> auf einem Intervall, das du mit den Reglern <Formel tex="a" /> und <Formel tex="b" /> verschiebst. Die blauen Punkte sind die Stellen mit <Formel tex="f'(x)=0" nach="," /> die schwarzen Quadrate die Randpunkte. Die Tabelle nennt ihre Funktionswerte. Mit dem Schalter zeigst du den größten und den kleinsten Wert und prüfst damit deine Vermutung.
      </p>
      <ol className="auftraege">
        <li>Lass die erste Funktion eingestellt und das Intervall auf <Formel tex="[-2;\,4]" nach="." /> Wo liegen der größte und der kleinste Wert? Schiebe dann <Formel tex="b" /> langsam nach rechts. Ab welchem Wert von <Formel tex="b" /> ist der größte Wert nicht mehr der Hochpunkt?</li>
        <li>Wähle die zweite Funktion. Verändere beide Grenzen so, dass der größte Wert in einem Randpunkt liegt und der kleinste in einem Tiefpunkt, dann umgekehrt. Was passiert, wenn <Formel tex="a" /> und <Formel tex="b" /> symmetrisch zur y-Achse liegen?</li>
        <li>Wähle die dritte Funktion. Sie hat keine Stelle mit <Formel tex="f'(x)=0" nach="." /> Wo liegen der größte und der kleinste Wert immer?</li>
        <li>Wähle die vierte Funktion mit der e-Funktion und verschiebe beide Grenzen. Wann liegt der größte Wert im Hochpunkt und wann in einem Randpunkt? Wo liegt der kleinste Wert?</li>
      </ol>
      <Extremwertlabor />
      <p className="klein">
        Die Regel, die du im Labor findest, gilt für Funktionen, deren Schaubild auf dem Intervall keine Lücke und keinen Sprung hat. Wenn der Rand nicht dazugehört, zum Beispiel bei einem offenen Intervall, gilt sie nicht so einfach. Das kommt in der <Modulverweis modul="optimierung">Optimierung</Modulverweis> vor.
      </p>
    </Abschnitt>
  );
}
