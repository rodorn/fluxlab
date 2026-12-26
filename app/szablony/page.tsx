import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import { OFERTA, cenaOferty } from "@/lib/sprzedaz";

export const metadata: Metadata = {
  title: "Darmowe szablony do pobrania | Fluxlab",
  description:
    "Trzy krótkie pliki bez rejestracji: brief strony internetowej, checklista przed startem strony i checklista KSeF dla małej firmy.",
  alternates: { canonical: "/szablony" },
};

const RAPORT = OFERTA["raport-kontrahenta"]!;

const SZABLONY = [
  {
    plik: "/szablony/brief-strony-internetowej.md",
    tytul: "Brief strony internetowej",
    opis: "15 pytań, które zadajemy przed wyceną strony. Odpowiedz hasłami i odeślij.",
    oferta: "wizytowka-strona",
  },
  {
    plik: "/szablony/checklista-przed-startem-strony.md",
    tytul: "Checklista przed startem strony",
    opis: "Treść, formularze, technika i to, co sprawdzić tydzień po starcie.",
    oferta: "wizytowka-strona",
  },
  {
    plik: "/szablony/checklista-ksef-dla-malej-firmy.md",
    tytul: "Checklista KSeF dla małej firmy",
    opis: "Dostęp, program do faktur, kontrahenci i awarie. Z podziałem na ciebie i księgową.",
    oferta: "faktury-z-excela",
  },
];

export default function Szablony() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs href="/szablony" items={[{ label: "Szablony" }]} />
        <section className="pt-12 lg:pt-20 pb-20">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <NazwaNarzedzia href="/szablony" dane />
              <h1 className="h1-strony">
                Trzy pliki do pobrania, bez rejestracji
              </h1>
              <p className="hero-lead">
                Zwykłe pliki tekstowe, które otworzysz w każdym edytorze.
              </p>
            </div>
            <div className="max-w-5xl mx-auto sierota-md-3 grid md:grid-cols-3 gap-6">
              {SZABLONY.map((s) => {
                const o = OFERTA[s.oferta];
                return (
                <div key={s.plik} className="flex flex-col">
                <a
                  href={s.plik}
                  download
                  className="group flex flex-col flex-1 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-6 hover:border-accent/40 transition-colors"
                >
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors mb-2">
                    {s.tytul}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-5">
                    {s.opis}
                  </p>
                  <span className="text-sm font-medium text-accent">Pobierz plik .md</span>
                </a>
                <a
                  href={o.strona}
                  className="mt-3 text-sm text-center rounded-xl border border-accent/40 px-4 py-2 font-medium text-accent hover:bg-accent/10 transition-colors"
                >
                  Zrobimy to za Ciebie: {o.nazwa}, {cenaOferty(o)} netto
                </a>
                </div>
                );
              })}
            </div>
            <div className="max-w-5xl mx-auto mt-10 rounded-2xl border border-accent/40 bg-accent/5 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Raport o kontrahencie w PDF, {cenaOferty(RAPORT)} netto
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Podajesz NIP, a na maila przychodzi PDF z werdyktem z 17 źródeł:
                  rejestrów, list sankcyjnych, wyroków i mediów. Bez abonamentu.
                </p>
              </div>
              <a href={RAPORT.strona} className="btn-primary mt-4 shrink-0 sm:mt-0">
                Zamów raport
              </a>
            </div>
          </div>
        </section>

        <CTA naglowek="Sprawdź, czy szablon wystarczy, czy proces wymaga wdrożenia" />
      </main>
      <Footer />
    </>
  );
}
