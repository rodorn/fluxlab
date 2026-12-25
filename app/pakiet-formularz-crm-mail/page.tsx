import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KupOnline from "@/components/KupOnline";
import PakietCrmFilm from "@/components/PakietCrmFilm";

const TYTUL = "Formularz, CRM i mail w 5 dni, 1 200 zł netto | Fluxlab";
const OPIS =
  "Gotowy pakiet: formularz na Twojej stronie wpięty w CRM, mail potwierdzający dla klienta i powiadomienie dla Ciebie. Płacisz online kartą albo BLIK-iem, gotowe w 5 dni roboczych.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/pakiet-formularz-crm-mail" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, formularz, CRM i mail",
      },
    ],
  },
};

const KORZYSCI = [
  {
    t: "Żadne zapytanie nie ginie",
    o: "Każde zgłoszenie ze strony ląduje w lejku z danymi, treścią i źródłem. Nie szukasz go w skrzynce ani w spamie.",
  },
  {
    t: "Odpowiadasz, zanim zrobi to konkurencja",
    o: "Dostajesz powiadomienie z linkiem do karty, więc możesz oddzwonić albo odpisać, kiedy klient jeszcze czeka.",
  },
  {
    t: "Klient wie, że wiadomość doszła",
    o: "Dostaje potwierdzenie z Twojego adresu od razu po wysłaniu formularza, więc nie wysyła tego samego drugi raz do kogoś innego.",
  },
  {
    t: "Koniec z przepisywaniem",
    o: "Nikt nie kopiuje danych ze strony do CRM. Mniej pracy ręcznej i mniej literówek w numerach telefonu.",
  },
  {
    t: "Wiesz, skąd przychodzą klienci",
    o: "Źródło zapytania jest zapisane na karcie, więc widzisz, co faktycznie przynosi kontakty.",
  },
  {
    t: "Zostaje u Ciebie",
    o: "Bez abonamentu. Kod i dostępy masz Ty, a jedna strona instrukcji pokazuje, jak z tego korzystać.",
  },
];

const ZAKRES = [
  "formularz na Twojej stronie (istniejący albo nowy) wysyła zapytania prosto do CRM,",
  "każde zapytanie to karta w lejku z danymi, treścią i źródłem,",
  "klient dostaje mail potwierdzający z Twojego adresu,",
  "Ty dostajesz powiadomienie z linkiem do karty,",
  "test od wysłania formularza do maila na prawdziwych adresach przed odbiorem,",
  "krótka instrukcja jednej strony, jak z tego korzystać.",
];

const FAQ = [
  {
    q: "Z jakim CRM to działa?",
    a: "Z FluxCRM albo z Twoim obecnym, jeśli ma otwarte API albo przyjmuje leady przez adres e-mail lub webhook: Pipedrive, HubSpot, Zoho, Bitrix24, Freshsales i podobne. Nazwę wpisujesz przy płatności. Jeśli Twój CRM nie ma ani API, ani webhooka, napisz przed zamówieniem na pawel@fluxlab.pl.",
  },
  {
    q: "Co jest potrzebne ode mnie?",
    a: "Po płatności dostajesz mailem krótką listę: dostęp do edycji strony albo do formularza i dostęp do CRM z uprawnieniem do dodawania kart. Zwykle to 10 minut.",
  },
  {
    q: "Kiedy będzie gotowe?",
    a: "W 5 dni roboczych od otrzymania dostępów. Pełny test razem z Tobą jest w cenie.",
  },
  {
    q: "Czy cena to wszystko?",
    a: "Tak: 1 200 zł netto, czyli 1 476 zł z VAT 23%, płacone z góry. Faktura VAT trafia do KSeF i przychodzi mailem w 1 dzień roboczy, na dane podane przy płatności. Nie ma abonamentu, a kod i dostępy zostają u Ciebie.",
  },
  {
    q: "Co jeśli po odbiorze coś nie działa tak, jak opisano?",
    a: "Poprawiamy to bez dopłaty. Zakres jest ten sam, co na tej stronie, dlatego łatwo go sprawdzić przy odbiorze.",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <section className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
              Gotowy pakiet
            </p>
            <h1 className="h1-strony mb-4">
              Formularz, CRM i mail: pytania klientów same trafiają do Ciebie
            </h1>
            <p className="mb-6 text-lg text-gray-600 dark:text-gray-300">
              Dziś ktoś przepisuje zapytania ze strony do CRM albo gubi je w
              skrzynce. Po wdrożeniu każde zapytanie samo ląduje w lejku,
              klient dostaje potwierdzenie, a Ty powiadomienie. Gotowe w 5 dni
              roboczych.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="w-full max-w-xs">
                <KupOnline
                  id="crm-pakiet"
                  etykieta="Zamów i zapłać, 1 200 zł netto"
                  className="btn-primary w-full text-center"
                />
              </div>
              <a href="#jak-dziala" className="btn-secondary">
                Zobacz, jak to działa
              </a>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="h2-sekcji mb-6">Co z tego masz</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {KORZYSCI.map((k) => (
                <div
                  key={k.t}
                  className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-700 dark:bg-gray-800/60"
                >
                  <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                    {k.t}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-200">{k.o}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="jak-dziala" className="scroll-mt-24 mt-14">
            <h2 className="h2-sekcji mb-6">Jak to działa, krok po kroku</h2>
            <PakietCrmFilm />
          </section>

          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="h2-sekcji mb-4">Co dostajesz</h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-200">
                {ZAKRES.map((z) => (
                  <li key={z} className="flex gap-2">
                    <span aria-hidden className="text-accent">
                      ✓
                    </span>
                    {z}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Cena stała
              </p>
              <p className="text-4xl font-extrabold text-gray-900 dark:text-white">
                1 200 zł{" "}
                <span className="text-base font-normal">netto</span>
              </p>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                1 476 zł z VAT 23%, płatne z góry, bez abonamentu.
              </p>
              <dl className="mb-5 space-y-1 text-sm text-gray-700 dark:text-gray-200">
                <div className="flex justify-between gap-4">
                  <dt>Termin</dt>
                  <dd>5 dni roboczych od dostępów</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Płatność</dt>
                  <dd>karta albo BLIK (Stripe)</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Faktura VAT</dt>
                  <dd>w 1 dzień roboczy</dd>
                </div>
              </dl>
              <KupOnline
                id="crm-pakiet"
                etykieta="Zamów i zapłać"
                className="btn-primary w-full text-center"
              />
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Dane do faktury (NIP, adres) wpisujesz w formularzu płatności.
                Zamawiając, akceptujesz{" "}
                <Link href="/regulamin" className="underline">
                  regulamin
                </Link>
                .
              </p>
            </div>
          </section>

          <section className="mt-14 max-w-3xl">
            <h2 className="h2-sekcji mb-6">Najczęstsze pytania</h2>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="rounded-2xl border border-gray-100 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-800/60"
                >
                  <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-gray-700 dark:text-gray-200">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <CTA naglowek="Masz pytanie przed zamówieniem?" etykieta="Zapytaj o pakiet" />
      </main>
      <Footer />
    </>
  );
}
