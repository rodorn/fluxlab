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
            className="rounded-2xl border border-gray-800 bg-gray-950 p-6 text-white shadow-[0_0_40px_-12px_rgba(99,102,241,0.35)]"
          >
            <p className="text-4xl font-extrabold tabular-nums text-accent sm:text-5xl">{liczba}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{opis}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
