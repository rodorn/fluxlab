import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import FormularzKrotki from "@/components/FormularzKrotki";
import KatalogProduktow from "@/components/KatalogProduktow";
import LiczbyFluxlab from "@/components/LiczbyFluxlab";
import ZaZlotowke from "@/components/ZaZlotowke";
import WycenaAI from "@/components/WycenaAI";
import Abonamenty from "@/components/Abonamenty";
import DlaZakupow from "@/components/DlaZakupow";
import FaqSekcja from "@/components/FaqSekcja";
import {
  CENNIK as PRODUCTS,
  PRODUCTS as PRODUCTS_ALL,
  cenaWejscia,
} from "@/lib/products";

// Kolejność z licznika ruchu (sesje na stronie produktu, 20.09–24.10.2026).
const NAJCZESCIEJ = [
  "/audyt-strony",
  "/e-doreczenia-integracja",
  "/strony-www",
  "/audyt-kurierski",
]
  .map((h) => PRODUCTS_ALL.find((p) => p.href === h))
  .filter((p) => p !== undefined);

const cenaProduktu = (href: string) =>
  PRODUCTS_ALL.find((p) => p.href === href)?.price ?? "";

const CO_CHCESZ = [
  { cel: "Zamówić stronę firmową", href: "/strony-www", cena: cenaProduktu("/strony-www") },
  { cel: "Naprawić obecną stronę", href: "/naprawa-strony", cena: "od 150 zł" },
  { cel: "Zautomatyzować proces", href: "/automatyzacja-procesow-biznesowych", cena: "od 900 zł" },
  { cel: "Połączyć formularz z CRM i mailem", href: "/pakiet-formularz-crm-mail", cena: cenaProduktu("/pakiet-formularz-crm-mail") },
  { cel: "Dodać asystenta AI", href: "/asystent-ai-na-stronie", cena: cenaProduktu("/asystent-ai-na-stronie") },
  { cel: "Podłączyć KSeF", href: "/ksef-integracja", cena: cenaProduktu("/ksef-integracja") },
];

const NA_POCZATEK = [
  "/raport-kontrahenta",
  "/sprawdz-auto",
  "/raport-o-firmie-w-internecie",
]
  .map((h) => PRODUCTS_ALL.find((p) => p.href === h))
  .filter((p) => p !== undefined);

const ZASADY = [
  [
    "Stała cena",
    "Nie liczymy godzin. Przed startem dostajesz jedną kwotę za całość.",
  ],
  [
    "Płatność online, faktura VAT",
    "Usługi ze stałą ceną kupujesz w sklepie i płacisz przed startem pracy, faktura VAT trafia do KSeF i przychodzi mailem. Większe wdrożenia ustalamy na piśmie, bez zaliczek.",
  ],
  [
    "Bez ukrytych kosztów",
    "Licencje, serwery i abonamenty ustalamy przed startem.",
  ],
  [
    "30 dni poprawek",
    "Błędy po naszej stronie poprawiamy po wdrożeniu bez opłat.",
  ],
  [
    "Co jest w cenie",
    "Testy na Twoich danych, dokumentacja, krótkie szkolenie zespołu i instrukcja na wypadek awarii.",
  ],
];

const POZA_CENA = [
  [
    "Licencje narzędzi",
    "Pipedrive, Make, n8n w chmurze czy Microsoft 365 opłacasz u dostawcy, na swoje konto. Kwotę podajemy w ofercie.",
  ],
  [
    "Koszty API i serwera",
    "Zapytania do modeli AI, hosting, wysyłka SMS. Rozliczasz je z dostawcą, szacunek miesięczny jest w ofercie.",
  ],
  [
    "Zmiany zakresu",
    "Nowe funkcje dodane po akceptacji oferty wyceniamy osobno, zanim zaczniemy pracę. Podstawa wyceny: 200 zł netto za godzinę.",
  ],
  [
    "Opieka po 30 dniach",
    "Późniejsze zmiany robimy jednorazowo albo w abonamencie, np. opieka nad stroną od 300 zł/mies.",
  ],
];

const ZASADY_AUDYTU = [
  [
    "Audyt strony 0 zł",
    "Raport od ręki, bez konta: telefon i komputer, wyszukiwarka, AI, poczta.",
  ],
  [
    "Cała strona 10 zł",
    "Do 200 podstron, raport mailem, płacisz po otrzymaniu.",
  ],
  [
    "Pierwszy zakup 29 zł",
    "Newsletter z bloga albo landing z formularzem w 10 minut: 29 zł netto miesięcznie, 14 dni za darmo.",
  ],
  [
    "Cena naprawy w raporcie",
    "Przy każdym problemie koszt usunięcia. Wycena wiąże 30 dni.",
  ],
  [
    "Audyt procesu odliczamy",
    "Koszt audytu procesu odejmujemy od wdrożenia, jeśli idziemy dalej.",
  ],
  [
    "Czasem to nie narzędzie",
    "Jeśli problem leży w procesie, a nie w systemie, piszemy to w raporcie zamiast proponować wdrożenie.",
  ],
];

const GWARANCJA = [
  [
    "Poprawki na nasz koszt",
    "Przez 30 dni po odbiorze poprawiamy bez opłat wszystko, co nie działa tak, jak opisaliśmy w ofercie.",
  ],
  [
    "Założenia na piśmie",
    "W ofercie wypisujemy, od czego zależy wynik, np. dostęp do API Twojego systemu. Jeśli założenie się nie sprawdzi, mówimy o tym, zanim pójdziemy dalej.",
  ],
  [
    "Zakres znasz przed płatnością",
    "Co dostajesz i za ile, jest na stronie każdej usługi, zanim zapłacisz. Warunki zwrotu, jeśli są, opisujemy przy tej usłudze.",
  ],
  [
    "Rezygnacja z dnia na dzień",
    "Abonament kończysz w dowolnym dniu. Za niewykorzystane dni oddajemy pieniądze w ciągu 7 dni.",
  ],
];

const DO_KALKULATORA = PRODUCTS.flatMap((p) => {
  const cena = cenaWejscia(p.price);
  return cena && !/\/mies\./.test(p.price)
    ? [{ nazwa: p.name, href: p.href, cena }]
    : [];
});

export const metadata: Metadata = {
  title: "Cennik: strona 1 050 zł, automatyzacje, integracje | Fluxlab",
  description:
    "Cennik Fluxlab ze stałą ceną: strona do 5 podstron w 2 dni za 1 050 zł netto, automatyzacje, integracje i dane. Zakres i termin przy każdej usłudze.",
  alternates: { canonical: "/produkty" },
  openGraph: {
    title: "Cennik: strona 1 050 zł, automatyzacje, integracje | Fluxlab",
    description:
      "Cennik Fluxlab ze stałą ceną: strona do 5 podstron w 2 dni za 1 050 zł netto, automatyzacje, integracje i dane. Zakres i termin przy każdej usłudze.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, cennik usług ze stałą ceną",
      },
    ],
  },
};

const PYTANIA_PRODUKTY = [
  {
    q: "Ile kosztują usługi?",
    a: "Ceny netto są przy każdej pozycji: naprawa strony od 150 zł, strona do 5 podstron 1 050 zł, pierwszy krok automatyzacji od 900 zł, własny CRM od 499 zł miesięcznie. Cena nie zmienia się po starcie.",
  },
  {
    q: "Jak zamówić kilka usług naraz?",
    a: "Dodaj je do koszyka i wyślij jedno zapytanie. Cenę i termin potwierdzamy mailem w godz. 11–24.",
  },
  {
    q: "Ile trwa realizacja?",
    a: "Strona do 5 podstron powstaje w 2 dni, pierwszy krok automatyzacji w 5 dni, większość wdrożeń kończy się w 2–3 tygodnie. Termin jest w ofercie.",
  },
  {
    q: "Jak wygląda płatność?",
    a: "Usługi ze stałą ceną płacisz online przed startem pracy (karta albo przelew), faktura VAT trafia do KSeF i przychodzi mailem. Usługi miesięczne rozliczamy na początku miesiąca. Większe wdrożenia ustalamy na piśmie, bez zaliczek.",
  },
  {
    q: "Czy mogę zrezygnować z CRM?",
    a: "Tak, w dowolnym dniu. Płacisz za dni korzystania.",
  },
];

export const revalidate = 3600;

export default function ProduktyPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs href="/produkty" items={[{ label: "Cennik" }]} />
        <section className="pt-6 pb-10 lg:pb-12">
          <div className="container-wide">
            <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-12">
              <div>
                <p className="section-label mb-3">Cennik</p>
                <h1 className="h1-strony">Usługi ze stałą ceną</h1>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  Od raportu za 19 zł po abonamenty i wdrożenia. Każda pozycja
                  ma podaną kwotę wejścia i konkretny efekt.
                </p>
                <h2
                  id="co-chcesz"
                  className="mb-3 mt-6 text-lg font-bold text-gray-900 dark:text-white"
                >
                  Co chcesz zrobić?
                </h2>
                <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3">
                  {CO_CHCESZ.map(({ cel, href, cena }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="flex h-full items-center justify-between gap-3 rounded-2xl border border-gray-200 px-4 py-3 sm:py-4 transition-colors hover:border-accent dark:border-white/10"
                      >
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {cel}
                        </span>
                        <span className="shrink-0 text-sm font-bold text-accent">
                          {cena}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <FormularzKrotki
                formId="cennik_gora"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Zapytaj o cenę"
                opisPlaceholder="Czego potrzebujesz?"
                przycisk="Wyślij, odpiszemy z ceną"
              />
            </div>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Darmowe sprawdzenia i kalkulatory są w dziale{" "}
                <Link
                  href="/narzedzia"
                  className="font-semibold text-accent hover:underline"
                >
                  Narzędzia
                </Link>
                .
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Z darmowego narzędzia{" "}
                <Link
                  href="/adresy-do-edoreczen"
                  className="font-semibold text-accent hover:underline"
                >
                  Adresy do e-Doręczeń
                </Link>{" "}
                wysłaliśmy 314 wyników na maile, od 6 listopada do 5 grudnia.
              </p>
            </div>
          </div>
        </section>

        <section className="container-wide pb-10" aria-labelledby="na-poczatek">
          <h2 id="na-poczatek" className="h2-sekcji mb-2 text-center">
            Na dobry początek, od 19 zł
          </h2>
          <p className="mb-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Płacisz online, wynik przychodzi mailem.
          </p>
          <ul className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
            {NA_POCZATEK.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition-colors hover:border-accent dark:border-white/10"
                >
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {p.name}
                  </span>
                  <span className="mt-1 flex-1 text-sm text-gray-600 dark:text-gray-400">
                    {p.tagline}
                  </span>
                  <span className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-accent">
                      {p.price}
                    </span>
                    <span className="text-sm font-semibold text-accent">
                      Kup online
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="container-wide pb-10"
          aria-labelledby="jeden-proces"
        >
          <div className="mx-auto max-w-4xl rounded-2xl border border-accent/40 bg-gray-50 p-6 dark:bg-white/5 md:p-8">
            <p className="section-label mb-2">Najlepszy start</p>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="jeden-proces"
                className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl"
              >
                Jeden proces, który boli najbardziej
              </h2>
              <p className="text-lg font-bold text-accent">
                900 / 1 200 / 1 500 zł netto, 5 dni
              </p>
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Wybierasz jeden etap, który dziś zjada najwięcej czasu:
              przepisywanie leadów, przypomnienia albo raport. Diagnoza przed
              wyceną kosztuje 0 zł, cena jest stała, a po 5 dniach roboczych
              etap działa sam.
            </p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-gray-900 dark:text-white">
                Co potem:
              </span>{" "}
              kolejne etapy tego samego procesu dokładamy osobno, każdy z ceną
              podaną z góry. Nic nie musisz zamawiać od razu.
            </p>
            <Link
              href="/automatyzacja-leadow-crm#cennik"
              className="btn-primary mt-5 inline-flex"
            >
              Zobacz, co wchodzi w każdy wariant
            </Link>
          </div>
        </section>

        {Date.now() < Date.parse("2027-01-01T00:00:00+01:00") && (
          <section
            className="container-wide pb-10"
            aria-labelledby="budzet-2026"
          >
            <div className="mx-auto max-w-4xl rounded-2xl bg-gray-50 p-6 dark:bg-white/5 md:p-8">
              <p className="section-label mb-2">Do 31 grudnia</p>
              <h2
                id="budzet-2026"
                className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl"
              >
                Odbierz fakturę w grudniu i obniż podatek za 2026
              </h2>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                Wydatek firmowy z fakturą do 31 grudnia trafia do kosztów 2026
                (skala i liniowy, nie ryczałt). Zamawiasz online, fakturę VAT
                dostajesz po opłaceniu, a start pracy ustalamy razem, także na
                styczeń.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/ksef-integracja"
                  className="btn-primary inline-flex"
                >
                  Integracja z KSeF od 1 900 zł netto
                </Link>
              </div>
            </div>
          </section>
        )}

        <Abonamenty />

        <section className="container-wide pb-10" aria-label="Wycena przez AI">
          <WycenaAI />
          <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            Wolisz napisać? Wyślij na{" "}
            <a
              href="mailto:pawel@fluxlab.pl"
              className="font-semibold text-accent hover:underline"
            >
              pawel@fluxlab.pl
            </a>
            , co chcesz zrobić.
          </p>
        </section>

        <LiczbyFluxlab />

        <section className="container-wide pb-12" aria-labelledby="najczesciej">
          <h2 id="najczesciej" className="h2-sekcji mb-6 text-center">
            Jednorazowo: najczęściej wybierane
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAJCZESCIEJ.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  data-vt-karta
                  className="flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition-colors hover:border-accent dark:border-white/10"
                >
                  <span
                    data-vt-tytul
                    className="text-sm font-semibold text-gray-900 dark:text-white"
                  >
                    {p.name}
                  </span>
                  <span className="mt-1 flex-1 text-sm text-gray-600 dark:text-gray-400">
                    {p.tagline}
                  </span>
                  <span className="mt-4 text-lg font-bold text-accent">
                    {p.price}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="container-wide pb-12" aria-label="Zasady">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ["Zasady wyceny", ZASADY],
              ["Zasady audytu", ZASADY_AUDYTU],
              ["Czego nie ma w cenie", POZA_CENA],
              ["Gdy coś pójdzie nie tak", GWARANCJA],
            ].map(([tytul, lista]) => (
              <div
                key={tytul as string}
                className="rounded-2xl bg-gray-50 p-6 dark:bg-white/5"
              >
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  {tytul as string}
                </h2>
                <dl className="mt-4 space-y-3">
                  {(lista as string[][]).map(([t, o]) => (
                    <div key={t}>
                      <dt className="text-sm font-semibold text-gray-900 dark:text-white">
                        {t}
                      </dt>
                      <dd className="text-sm text-gray-600 dark:text-gray-400">
                        {o}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
            Ceny netto. Cennik aktualny na 5 listopada 2026.
          </p>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <ZaZlotowke pozycje={DO_KALKULATORA} />
          <div className="mt-8 lg:mt-12">
            <KatalogProduktow />
          </div>
        </section>
        <DlaZakupow className="container-wide pb-12" />
        <FaqSekcja
          pytania={PYTANIA_PRODUKTY}
          sciezka="/produkty"
          className="container-wide pb-14"
        />
        <CTA
          naglowek="Potrzebujesz czegoś szytego pod Twój proces?"
          opis={
            <>
              Zaczynamy od diagnozy,{" "}
              <Link href="/jak-pracuje" className="text-accent hover:underline">
                tak pracujemy
              </Link>
              .
            </>
          }
        />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Cennik Fluxlab",
            itemListElement: PRODUCTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `https://fluxlab.pl${p.href}`,
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
