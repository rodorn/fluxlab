import type { ReactNode } from "react";
import Link from "next/link";

// Wspólna rama stron demo wysyłanych w przypomnieniach do leadów: bez menu,
// bez nazw klientów, z jednym przyciskiem do formularza kontaktu.
export default function DemoRama({
  tytul,
  podtytul,
  children,
  stopka,
}: {
  tytul: string;
  podtytul: string;
  children: ReactNode;
  stopka?: string;
}) {
  return (
    <main className="min-h-screen pb-16">
      <div className="border-b border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40">
        <div className="container-wide max-w-5xl mx-auto flex items-center justify-between py-3 text-sm">
          <span className="font-semibold text-gray-900 dark:text-white">Przykład FluxLab</span>
          <span className="text-gray-500 dark:text-gray-400">Demo, dane przykładowe</span>
        </div>
      </div>
      <section className="pt-8 pb-6">
        <div className="container-wide max-w-5xl mx-auto">
          <h1 className="h1-strony">{tytul}</h1>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{podtytul}</p>
        </div>
      </section>
      <section className="pb-8">
        <div className="container-wide max-w-5xl mx-auto">
          {children}
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {stopka ??
              "Demo działa w przeglądarce i nigdzie nie wysyła wpisanych danych. Nazwy, liczby i terminy są przykładowe."}
          </p>
        </div>
      </section>
      <section className="pb-8">
        <div className="container-wide max-w-5xl mx-auto flex flex-wrap items-center gap-4 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6">
          <p className="flex-1 min-w-[14rem] text-gray-700 dark:text-gray-300">
            Taki mechanizm wpinamy w istniejącą stronę, bez przenoszenia jej na nową platformę.
          </p>
          <Link href="/kontakt" className="btn-primary">
            Chcę to u siebie
          </Link>
        </div>
      </section>
    </main>
  );
}
