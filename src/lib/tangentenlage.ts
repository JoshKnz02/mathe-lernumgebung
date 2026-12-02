/**
 * Lage von K_f zur Tangente in x₀ (Tangentenlabor im Modul „Wendestellen berechnen“).
 * Verglichen wird f mit der Tangente t(x) = f(x₀) + f′(x₀) · (x − x₀) im Abstand d links und rechts von x₀.
 */
import type { KurvenFunktion } from '@/lib/kurve';
import { vorzeichen, type Vorzeichen } from '@/lib/kurve';

export type Lage = 'ueber' | 'unter' | 'auf';

export interface Tangentenlage {
  x0: number;
  abstand: number;
  tangente: (x: number) => number;
  links: Lage;
  rechts: Lage;
  /** Die Tangente durchdringt K_f: links und rechts von x₀ liegt K_f auf verschiedenen Seiten. */
  durchdringt: boolean;
  ddfLinks: Vorzeichen;
  ddfRechts: Vorzeichen;
}

/** Lage von K_f zur Tangente: Das Vorzeichen von f(x) − t(x). Sehr kleine Beträge zählen als „auf der Tangente“. */
export const lageVon = (unterschied: number, eps = 1e-9): Lage => (Math.abs(unterschied) < eps ? 'auf' : unterschied > 0 ? 'ueber' : 'unter');

export function tangentenlage(fn: Pick<KurvenFunktion, 'f' | 'df' | 'ddf' | 'abstand'>, x0: number): Tangentenlage {
  const d = fn.abstand;
  const tangente = (x: number) => fn.f(x0) + fn.df(x0) * (x - x0);
  const links = lageVon(fn.f(x0 - d) - tangente(x0 - d));
  const rechts = lageVon(fn.f(x0 + d) - tangente(x0 + d));
  return {
    x0,
    abstand: d,
    tangente,
    links,
    rechts,
    durchdringt: links !== 'auf' && rechts !== 'auf' && links !== rechts,
    ddfLinks: vorzeichen(fn.ddf(x0 - d)),
    ddfRechts: vorzeichen(fn.ddf(x0 + d)),
  };
}
