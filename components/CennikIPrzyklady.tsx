import Link from "next/link";
import { WDROZENIA } from "@/lib/wdrozenia";

const KARTA =
  "rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/60";

/** Trzy ceny z cennika i dwa działające wdrożenia na stronie usługi, przed końcowym formularzem. */
export default function CennikIPrzyklady({
  tytul,
  cennik,
  uwaga,
  przyklady,
  wstep = "Zbudował je Paweł Iwanek, który prowadzi też Twoje wdrożenie.",
  pod,
}: {
  tytul: string;
  cennik: { nazwa: string; cena: string; opis: string }[];
  uwaga: React.ReactNode;
  /** Tytuły z lib/wdrozenia.ts. */
  przyklady: string[];
  wstep?: string;
  pod?: React.ReactNode;
}) {
  return (
    <section className="container-wide pb-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="h2-sekcji mb-6">{tytul}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {cennik.map((c) => (
            <div key={c.nazwa} className={KARTA}>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                {c.nazwa}
              </h3>
              <p className="mt-2 whitespace-nowrap text-2xl font-bold text-accent">
                {c.cena}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {c.opis}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{uwaga}</p>

        <h2 className="h2-sekcji mb-3 mt-14">Automaty, które już działają</h2>
        <p className="mb-6 text-gray-600 dark:text-gray-400">{wstep}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {przyklady
            .flatMap((t) => WDROZENIA.filter((w) => w.tytul === t))
            .map((w) => (
              <div key={w.tytul} className={KARTA}>
                <p className="text-2xl font-bold text-accent">{w.liczba}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {w.liczbaOpis}
                </p>
                <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                  {w.tytul}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {w.efekt}
                </p>
              </div>
            ))}
        </div>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          {pod}
          <Link href="/realizacje" className="text-accent hover:underline">
            Zobacz wszystkie realizacje
          </Link>
        </p>
      </div>
    </section>
  );
}
