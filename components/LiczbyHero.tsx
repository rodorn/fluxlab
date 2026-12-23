const LICZBY = [
  ["2 dni", "do gotowej strony"],
  ["1 050 zł", "stała cena netto"],
  ["1 dzień", "na odpowiedź i fakturę"],
  ["11–24", "odbieramy codziennie"],
];

export default function LiczbyHero() {
  return (
    <dl className="animate-fade-up mb-8 hidden w-full max-w-3xl grid-cols-2 gap-x-4 gap-y-4 sm:grid sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-gray-200 dark:sm:divide-white/10">
      {LICZBY.map(([liczba, opis]) => (
        <div
          key={liczba}
          className="relative flex flex-col items-center rounded-lg px-2 transition-colors hover:bg-accent/10"
        >
          <dt className="sr-only">{opis}</dt>
          <dd className="text-xl font-semibold tabular-nums text-accent sm:text-2xl">
            {liczba}
          </dd>
          <dd className="mt-0.5 text-xs text-gray-600 sm:text-sm dark:text-white/60">
            {opis}
          </dd>
          <dd className="absolute inset-0">
            <a
              href="#kontakt"
              aria-label={`${liczba} ${opis}: przejdź do formularza`}
              className="block h-full w-full rounded-lg"
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
