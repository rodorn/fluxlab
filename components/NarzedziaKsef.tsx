import Link from "next/link";

const NARZEDZIA = [
  [
    "/walidator-ksef",
    "Walidator pliku XML",
    "Czy KSeF przyjmie fakturę, błędy po polsku",
  ],
  [
    "/faktury-z-excela-do-ksef#narzedzie",
    "Excel na XML do KSeF",
    "Z arkusza powstają gotowe pliki faktur",
  ],
  [
    "/podglad-faktury-ksef",
    "Podgląd faktury XML",
    "Czytelna faktura, wydruk do PDF z kodem QR",
  ],
  [
    "/strefa-wiedzy/numer-ksef-w-przelewie",
    "Tytuł przelewu z numerem KSeF",
    "Do skopiowania, także dla podzielonej płatności",
  ],
  [
    "/strefa-wiedzy/faktura-gdy-ksef-nie-dziala",
    "Czy KSeF działa teraz",
    "Stan na żywo i termin dosłania faktury",
  ],
] as const;

/** Darmowe narzędzia KSeF; strona, na której stoi blok, nie linkuje do siebie. */
export default function NarzedziaKsef({ pomin }: { pomin?: string }) {
  return (
    <section aria-labelledby="narzedzia-ksef">
      <h2 id="narzedzia-ksef" className="h2-sekcji">
        Darmowe narzędzia KSeF
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {NARZEDZIA.filter(([href]) => href.split("#")[0] !== pomin).map(
          ([href, nazwa, opis]) => (
            <li key={href}>
              <Link
                href={href}
                className="block h-full rounded-xl border border-gray-200 px-4 py-3 transition-colors hover:border-accent dark:border-gray-700"
              >
                <span className="block font-semibold text-accent">{nazwa}</span>
                <span className="mt-0.5 block text-sm text-gray-600 dark:text-gray-400">
                  {opis}
                </span>
              </Link>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
