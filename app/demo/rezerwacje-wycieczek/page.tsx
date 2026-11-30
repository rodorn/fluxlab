import type { Metadata } from "next";
import Header from "@/components/Header";
import DemoRezerwacji from "./DemoRezerwacji";

export const metadata: Metadata = {
  title: "Demo rezerwacji wycieczek dla biura podróży | Fluxlab",
  description:
    "Wersja demonstracyjna: kalendarz terminów, licznik wolnych miejsc, lista rezerwowa, rezerwacja, automatyczny mail z prośbą o dokumenty i kwotą zaliczki.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/rezerwacje-wycieczek" },
};

const KROKI = [
  "Klient wybiera termin w kalendarzu (przy każdej dacie widać liczbę wolnych miejsc, pełne terminy są wyszarzone) i rezerwuje miejsca. Licznik wybranego terminu spada od razu, dla wszystkich odwiedzających.",
  "Po rezerwacji klient dostaje mail z numerem, kwotą zaliczki i linkiem do przesłania dokumentów.",
  "Biuro widzi, kto przesłał dokumenty, a kto nie, i wysyła przypomnienia przed terminem zaliczki.",
  "Gdy wyjazd jest pełny, klient zapisuje się na listę rezerwową. Po rezygnacji pierwsza osoba z listy dostaje SMS z propozycją miejsca, a biuro jednym przyciskiem przenosi ją na listę uczestników.",
  "Całość wpinamy w obecną stronę biura, bez przenoszenia jej na nową platformę.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 pb-6">
          <div className="container-wide max-w-5xl mx-auto">
            <p className="section-label mb-3">Wersja demonstracyjna</p>
            <h1 className="h1-strony">Rezerwacje wycieczek z licznikiem miejsc i dokumentami</h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Zarezerwuj miejsca i zobacz, co dostaje klient po rezerwacji.
            </p>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoRezerwacji />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Demo działa w przeglądarce i nigdzie nie wysyła wpisanych danych. Wycieczka, ceny i
              numery rezerwacji są przykładowe, to nie jest oferta żadnego biura.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak to działa</h2>
            <ol className="mt-3 space-y-2 text-gray-600 dark:text-gray-400 list-decimal pl-5">
              {KROKI.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}
