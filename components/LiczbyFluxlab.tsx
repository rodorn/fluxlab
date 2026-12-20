import { PRODUCTS, CENNIK, cenaWejscia } from "@/lib/products";
import { LICZBA_NARZEDZI } from "@/lib/narzedzia";

const NAJNIZSZA = Math.min(
  ...CENNIK.map((p) => cenaWejscia(p.price)).filter((c): c is number => c !== null && c > 0),
);
const BEZPLATNYCH = PRODUCTS.length - CENNIK.length;

const KARTY: [string, string][] = [
  [String(PRODUCTS.length), "stron produktów i usług w ofercie"],
  [String(LICZBA_NARZEDZI), "narzędzi online do sprawdzenia strony i firmy"],
  [`od ${NAJNIZSZA} zł`, "najtańsza usługa w cenniku"],
  [String(BEZPLATNYCH), "usługi bezpłatne, bez karty"],
];

/** Ciemne karty z liczbami liczonymi z katalogu produktów i narzędzi, bez wpisanych ręcznie wartości. */
export default function LiczbyFluxlab() {
  return (
    <section aria-label="Fluxlab w liczbach" className="container-wide pb-12">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KARTY.map(([liczba, opis]) => (
          <li
            key={opis}
            data-kursor-karta
            className="kafel-liczby relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-white"
          >
            <span aria-hidden="true" className="kafel-liczby__obwodka" />
            <p className="kafel-liczby__liczba text-4xl font-semibold tabular-nums tracking-[-0.035em] sm:text-5xl">{liczba}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{opis}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
