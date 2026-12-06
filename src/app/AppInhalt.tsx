import { useEffect, useId, useRef, useState } from 'react';
import { Abzeichen } from '@/components/Abzeichen';
import { aktiverAbschnitt, baueNavigation, nummerierterTitel, unterbereichVonModul, type KursNavigation, type ThemaMitModulen } from '@/lib/navigation';
import type { Inhalt, ModulMeta } from '@/lib/typen';
import { Link, erzeugePfad, useRoute, type Route } from './router';
import {
  Bibliothek,
  BibliothekModul,
  KursStart,
  ModulSeite,
  NichtGefunden,
  Startseite,
  ThemaSeite,
  UnterbereichSeite,
  WiederholenSeite,
  type ModulLader,
} from './seiten/seiten';

interface AppProps {
  inhalt: Inhalt;
  route: Route;
  /** Vorschau und Entwicklung: Entwürfe und Kursliste sichtbar. Im öffentlichen Build false. */
  entwuerfe: boolean;
  lader: ModulLader;
  /** Stand der Vorschau (Branch, Commit, Bauzeit), wird im Vorschau-Band angezeigt. */
  bauInfo?: string;
}

function seitenTitel(route: Route, nav: KursNavigation | null, inhalt: Inhalt): string {
  const kurs = nav?.kurs.titel;
  switch (route.art) {
    case 'thema':
      return `${inhalt.themen.find((t) => t.id === route.thema)?.titel ?? 'Thema'} – ${kurs ?? ''}`;
    case 'unterbereich': {
      const thema = inhalt.themen.find((t) => t.id === route.thema);
      return `${thema?.unterbereiche?.find((u) => u.id === route.unterbereich)?.titel ?? 'Unterbereich'}, ${thema?.titel ?? ''} – ${kurs ?? ''}`;
    }
    case 'modul': {
      // Das Modul, wie der Kurs es zeigt (nur dessen Abschnitte), sonst nennt der Titel einen ausgeblendeten Abschnitt.
      const modul = nav?.themen.flatMap((t) => t.module).find((m) => m.id === route.modul) ?? inhalt.module.find((m) => m.id === route.modul);
      const abschnitt = modul?.abschnitte?.find((a) => a.id === aktiverAbschnitt(modul, route.abschnitt))?.titel;
      const titel = modul && nav ? nummerierterTitel(nav, modul) : (modul?.titel ?? 'Modul');
      return `${titel}${abschnitt ? `: ${abschnitt}` : ''} – ${kurs ?? ''}`;
    }
    case 'wiederholen':
      return `Wiederholen und Üben – ${kurs ?? ''}`;
    case 'kurs':
      return kurs ?? 'Mathe-Lernumgebung';
    default:
      return 'Mathe-Lernumgebung';
  }
}

/** Pfeil für aufklappbare Gruppen, zeigt nach unten (offen) bzw. nach rechts (geschlossen) per CSS. */
const Pfeil = () => (
  <svg className="nav-pfeil" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 6l4 4 4-4" />
  </svg>
);

/** Drei Striche vor der Beschriftung „Menü“ (dekorativ, die Schaltfläche ist beschriftet). */
const MenueSymbol = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
  </svg>
);

function KursNavigationsleiste({ nav, route }: { nav: KursNavigation; route: Route }) {
  const basis = useId();
  const aktuellesModul = route.art === 'modul' ? route.modul : null;
  const aktivesMeta = nav.themen.flatMap((t) => t.module).find((m) => m.id === aktuellesModul);
  const aktiverAbschnittId = aktivesMeta && route.art === 'modul' ? aktiverAbschnitt(aktivesMeta, route.abschnitt) : null;
  /** Thema, in dem die aktuelle Seite liegt (Themen- oder Unterbereichsseite, Modul), sonst das Thema des aktuellen Unterrichtsmoduls. */
  const themaDerSeite = route.art === 'thema' || route.art === 'unterbereich' ? route.thema : (nav.themen.find((t) => t.module.some((m) => m.id === aktuellesModul))?.thema.id ?? null);
  /** Unterbereich der aktuellen Seite (Unterbereichsseite oder Modul), sonst der des aktuellen Unterrichtsmoduls. */
  const unterbereichDerSeite = route.art === 'unterbereich' ? route.unterbereich : (aktuellesModul ? unterbereichVonModul(nav, aktuellesModul)?.id : null) ?? null;
  const startOffen = (id: string) => id === themaDerSeite || nav.themen.length === 1 || nav.themen.find((t) => t.thema.id === id)?.module.some((m) => m.id === nav.aktuell?.id) === true;
  const schluessel = (t: string, u: string) => `${t}/${u}`;
  const startUnterOffen = (t: ThemaMitModulen, u: string) => (t.thema.id === themaDerSeite && u === unterbereichDerSeite) || (aktuellesModul === null && route.art !== 'unterbereich' && t.unterbereiche.find((x) => x.unterbereich.id === u)?.module.some((m) => m.id === nav.aktuell?.id) === true);
  const [offen, setOffen] = useState<Record<string, boolean>>(() => ({
    ...Object.fromEntries(nav.themen.map((t) => [t.thema.id, startOffen(t.thema.id)])),
    ...Object.fromEntries(nav.themen.flatMap((t) => t.unterbereiche.map((u) => [schluessel(t.thema.id, u.unterbereich.id), startUnterOffen(t, u.unterbereich.id)]))),
  }));
  // Wer zu einer Seite eines Themas navigiert, sieht dort immer die Module. Von Hand zugeklappte Gruppen bleiben sonst zu.
  useEffect(() => {
    if (themaDerSeite) setOffen((o) => (o[themaDerSeite] ? o : { ...o, [themaDerSeite]: true }));
  }, [themaDerSeite]);
  useEffect(() => {
    if (themaDerSeite && unterbereichDerSeite) {
      const k = schluessel(themaDerSeite, unterbereichDerSeite);
      setOffen((o) => (o[k] ? o : { ...o, [k]: true }));
    }
  }, [themaDerSeite, unterbereichDerSeite]);

  const modulEintrag = (m: ModulMeta) => (
    <li key={m.id}>
      <Link zu={{ art: 'modul', kurs: nav.kurs.id, modul: m.id }} aria-current={aktuellesModul === m.id && !aktiverAbschnittId ? 'page' : undefined}>
        {nummerierterTitel(nav, m)}
      </Link>
      {nav.aktuell?.id === m.id && <span className="nav-marke">aktuell</span>}
      {aktuellesModul === m.id && m.abschnitte && (
        <ul className="nav-unterliste" aria-label={`Abschnitte von ${nummerierterTitel(nav, m)}`}>
          {m.abschnitte.map((a) => (
            <li key={a.id}>
              <Link zu={{ art: 'modul', kurs: nav.kurs.id, modul: m.id, abschnitt: a.id }} aria-current={aktiverAbschnittId === a.id ? 'page' : undefined}>
                {a.titel}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <>
      <ul className="nav-liste nav-haupt">
        <li>
          <Link zu={{ art: 'kurs', kurs: nav.kurs.id }} aria-current={route.art === 'kurs' ? 'page' : undefined}>
            Kursstart
          </Link>
        </li>
      </ul>
      {nav.themen.map((eintrag) => {
        const { thema, module, unterbereiche, abschluss } = eintrag;
        const istOffen = offen[thema.id] ?? false;
        const listeId = `${basis}-${thema.id}`;
        return (
          <div key={thema.id} className="nav-gruppe">
            <p className="nav-ueberschrift">
              <button type="button" className="nav-umschalter" aria-expanded={istOffen} aria-controls={listeId} onClick={() => setOffen((o) => ({ ...o, [thema.id]: !istOffen }))}>
                <span>{thema.titel}</span>
                <Pfeil />
              </button>
            </p>
            <ul id={listeId} className="nav-liste" hidden={!istOffen}>
              <li>
                <Link zu={{ art: 'thema', kurs: nav.kurs.id, thema: thema.id }} aria-current={route.art === 'thema' && route.thema === thema.id ? 'page' : undefined}>
                  Übersicht
                </Link>
              </li>
              {unterbereiche.length === 0 && module.map(modulEintrag)}
              {unterbereiche.map(({ unterbereich, module: umodule }) => {
                const k = schluessel(thema.id, unterbereich.id);
                const uOffen = offen[k] ?? false;
                const uListeId = `${basis}-${thema.id}-${unterbereich.id}`;
                return (
                  <li key={unterbereich.id} className="nav-unterbereich">
                    <button type="button" className="nav-umschalter nav-umschalter-unter" aria-expanded={uOffen} aria-controls={uListeId} onClick={() => setOffen((o) => ({ ...o, [k]: !uOffen }))}>
                      <span>{unterbereich.titel}</span>
                      <Pfeil />
                    </button>
                    <ul id={uListeId} className="nav-liste nav-unterbereich-liste" hidden={!uOffen}>
                      <li>
                        <Link
                          zu={{ art: 'unterbereich', kurs: nav.kurs.id, thema: thema.id, unterbereich: unterbereich.id }}
                          aria-current={route.art === 'unterbereich' && route.thema === thema.id && route.unterbereich === unterbereich.id ? 'page' : undefined}
                        >
                          Übersicht
                        </Link>
                      </li>
                      {umodule.map(modulEintrag)}
                    </ul>
                  </li>
                );
              })}
              {unterbereiche.length > 0 && abschluss.map(modulEintrag)}
            </ul>
          </div>
        );
      })}
      {!nav.kurs.ohneWiederholen && (
        <ul className="nav-liste nav-haupt nav-gruppe">
          <li>
            <Link zu={{ art: 'wiederholen', kurs: nav.kurs.id }} aria-current={route.art === 'wiederholen' ? 'page' : undefined}>
              Wiederholen und Üben
            </Link>
          </li>
        </ul>
      )}
    </>
  );
}

/** Reine Darstellung ohne Zugriff auf Browser oder Build-Konstanten, daher direkt testbar. */
export function AppInhalt({ inhalt, route, entwuerfe, lader, bauInfo }: AppProps) {
  const kursId = 'kurs' in route ? route.kurs : null;
  const nav = kursId ? baueNavigation(inhalt, kursId, { entwuerfe }) : null;
  const pfad = erzeugePfad(route);

  const [menueOffen, setMenueOffen] = useState(false);
  const hauptRef = useRef<HTMLElement>(null);
  const menueKnopfRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const erster = useRef(true);
  /** Schließt den Drawer und gibt den Fokus an die Menüschaltfläche zurück (Escape, Hintergrund, „Schließen“). */
  const fokusZurueck = useRef(false);
  const menueSchliessen = () => {
    fokusZurueck.current = true;
    setMenueOffen(false);
  };
  // Erst nach dem Rendern ist die Kopfzeile wieder bedienbar (inert entfernt), dann kann die Schaltfläche den Fokus bekommen.
  useEffect(() => {
    if (!menueOffen && fokusZurueck.current) {
      fokusZurueck.current = false;
      menueKnopfRef.current?.focus();
    }
  }, [menueOffen]);

  // Drawer unter 1200 px: Fokus hinein, Tab bleibt im Drawer, Escape schließt. Wird das Fenster breiter, schließt er sich.
  useEffect(() => {
    if (!menueOffen || typeof window.matchMedia !== 'function') return;
    const schmal = window.matchMedia('(max-width: 74.99rem)');
    if (!schmal.matches) {
      setMenueOffen(false);
      return;
    }
    const nav = navRef.current;
    nav?.querySelector<HTMLElement>('.nav-schliessen')?.focus();
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        menueSchliessen();
      } else if (e.key === 'Tab' && nav) {
        const ziele = [...nav.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
        const erstes = ziele[0];
        const letztes = ziele[ziele.length - 1];
        if (!erstes || !letztes) return;
        if (e.shiftKey && document.activeElement === erstes) {
          e.preventDefault();
          letztes.focus();
        } else if (!e.shiftKey && document.activeElement === letztes) {
          e.preventDefault();
          erstes.focus();
        }
      }
    };
    const breiter = () => !schmal.matches && setMenueOffen(false);
    document.addEventListener('keydown', taste);
    schmal.addEventListener('change', breiter);
    return () => {
      document.removeEventListener('keydown', taste);
      schmal.removeEventListener('change', breiter);
    };
  }, [menueOffen]);
  useEffect(() => {
    setMenueOffen(false);
    document.title = `${seitenTitel(route, nav, inhalt)} – Mathe-Lernumgebung`.replace(/^ – /, '');
    if (erster.current) erster.current = false;
    else {
      hauptRef.current?.focus();
      window.scrollTo(0, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pfad]);

  let seite;
  switch (route.art) {
    case 'start':
      seite = <Startseite kurse={inhalt.kurse} zeigeKurse={entwuerfe} />;
      break;
    case 'kurs':
      seite = nav ? <KursStart nav={nav} /> : <NichtGefunden />;
      break;
    case 'thema':
      seite = nav ? <ThemaSeite nav={nav} themaId={route.thema} /> : <NichtGefunden />;
      break;
    case 'unterbereich':
      seite = nav ? <UnterbereichSeite nav={nav} themaId={route.thema} unterbereichId={route.unterbereich} /> : <NichtGefunden />;
      break;
    case 'modul':
      seite = nav ? <ModulSeite inhalt={inhalt} nav={nav} modulId={route.modul} abschnittId={route.abschnitt} lader={lader} /> : <NichtGefunden />;
      break;
    case 'wiederholen':
      seite = nav && !nav.kurs.ohneWiederholen ? <WiederholenSeite nav={nav} /> : <NichtGefunden />;
      break;
    case 'bibliothek':
      seite = entwuerfe ? <Bibliothek inhalt={inhalt} /> : <NichtGefunden />;
      break;
    case 'bibliothekModul':
      seite = entwuerfe ? <BibliothekModul inhalt={inhalt} modulId={route.modul} abschnittId={route.abschnitt} lader={lader} /> : <NichtGefunden />;
      break;
    default:
      seite = <NichtGefunden />;
  }

  return (
    <div className="app">
      <a
        className="sprunglink"
        href="#inhalt"
        onClick={(e) => {
          e.preventDefault();
          hauptRef.current?.focus();
        }}
      >
        Zum Inhalt springen
      </a>
      <header className="kopf" inert={menueOffen || undefined}>
        <div className="kopf-links">
          {nav && (
            <button type="button" ref={menueKnopfRef} className="menue-knopf" aria-expanded={menueOffen} aria-controls="kursnavigation" onClick={() => setMenueOffen((o) => !o)}>
              <MenueSymbol />
              Menü
            </button>
          )}
          <Link className="marke" zu={nav ? { art: 'kurs', kurs: nav.kurs.id } : { art: 'start' }}>
            Mathe-Lernumgebung
          </Link>
        </div>
        <div className="kopf-rechts">{nav && <span className="kopf-kurs">{nav.kurs.titel}</span>}</div>
      </header>
      {entwuerfe && (
        <div className="vorschau-band" role="note" inert={menueOffen || undefined}>
          <Abzeichen art="warnung">Vorschau</Abzeichen> Diese Ansicht enthält Entwürfe und ist nicht veröffentlicht.
          {bauInfo && <span className="bau-info"> {bauInfo}</span>}
        </div>
      )}
      <div className={`rahmen${nav ? ' rahmen-mit-navigation' : ''}`}>
        {nav && (
          <nav id="kursnavigation" ref={navRef} className={`navigation${menueOffen ? ' navigation-offen' : ''}`} aria-label="Kursnavigation">
            <div className="nav-kopf">
              <span className="nav-kopf-titel">{nav.kurs.titel}</span>
              <button type="button" className="nav-schliessen" onClick={menueSchliessen}>
                Schließen
              </button>
            </div>
            <KursNavigationsleiste nav={nav} route={route} />
          </nav>
        )}
        {nav && menueOffen && <div className="nav-hintergrund" aria-hidden="true" onClick={menueSchliessen} />}
        <main id="inhalt" ref={hauptRef} tabIndex={-1} className="inhalt" inert={menueOffen || undefined}>
          {seite}
        </main>
      </div>
    </div>
  );
}
