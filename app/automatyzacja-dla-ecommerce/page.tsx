import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import KtoToWdrozy from "@/components/KtoToWdrozy";
import FormularzKrotki from "@/components/FormularzKrotki";
import KupOnline from "@/components/KupOnline";
import { OFERTA } from "@/lib/sprzedaz";
import { zl } from "@/lib/wycena";

export const metadata: Metadata = {
  title: "Automatyzacja dla e-commerce, Shopify i Allegro | Fluxlab",
  description:
    "Synchronizacja stanów, fakturowanie, etykiety InPost i DPD, obsługa zwrotów. Łączymy Shopify, WooCommerce, PrestaShop, BaseLinker i Allegro w jeden proces.",
  openGraph: {
    title: "Automatyzacja dla e-commerce, Shopify i Allegro | Fluxlab",
    description:
      "Synchronizacja stanów, fakturowanie, etykiety InPost i DPD, obsługa zwrotów. Łączymy Shopify, WooCommerce, PrestaShop, BaseLinker i Allegro w jeden proces.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja procesów dla e-commerce",
      },
    ],
  },
  alternates: {
    canonical: "/automatyzacja-dla-ecommerce",
  },
};

const useCases = [
  {
    title: "Faktury bez przepisywania",
    description:
      "Opłacone zamówienie tworzy fakturę w Fakturowni, iFirmie lub InFakcie, z NIP-em sprawdzonym w GUS. Klient dostaje PDF, księgowa kopię.",
    cena: "299 do 990 zł netto",
    href: "/integracje-api",
  },
  {
    title: "Etykiety InPost, DPD, Poczta Polska",
    description:
      "Po opłaceniu powstaje etykieta, numer listu trafia do zamówienia, a klient dostaje link do śledzenia.",
    cena: "od 299 zł netto za jednego kuriera",
    href: "/strefa-wiedzy/integracja-z-kurierami",
  },
  {
    title: "Stany magazynowe w każdym kanale",
    description:
      "Sprzedaż w sklepie albo na Allegro od razu zmniejsza stan w drugim kanale. Koniec ze sprzedawaniem towaru, którego nie ma.",
    cena: "889 do 2 190 zł netto za dwa kanały",
    href: "/integracje-api",
  },
  {
    title: "Zwroty i reklamacje",
    description:
      "Zgłoszenie z formularza tworzy etykietę zwrotną, informuje magazyn i po przyjęciu paczki wystawia korektę faktury.",
    cena: "od 989 zł netto",
    href: "#krotki-ecommerce_gora",
  },
  {
    title: "Raport marży z kanałów",
    description:
      "Sprzedaż, koszty reklam i wysyłki w jednym zestawieniu, zamiast eksportu CSV raz w miesiącu.",
    cena: "od 790 zł netto, kolejne źródło od 390 zł",
    href: "/automatyzacja-raportowania",
  },
  {
    title: "Naprawa integracji, która przestała działać",
    description:
      "Sprawdzamy, dlaczego zamówienia, stany albo faktury nie przechodzą, i podajemy cenę naprawy.",
    cena: "diagnoza 49 zł, naprawa od 490 zł netto",
    href: "/pogotowie-automatyzacji",
  },
];

const tools = [
  "BaseLinker",
  "Shopify",
  "WooCommerce",
  "PrestaShop",
  "Allegro",
  "n8n",
  "Zapier",
  "Make",
  "Pipedrive",
  "HubSpot",
];

const faq = [
  {
    question:
      "Mamy sklep na Shopify i sprzedajemy też na Allegro. Czy automatyzacja stanów wymaga BaseLinkera?",
    answer:
      "Niekoniecznie. Przy mniejszej liczbie produktów łączymy Shopify z Allegro bezpośrednio przez API. Wybór zależy od skali i liczby kanałów.",
  },
  {
    question: "Ile kosztuje automatyzacja typowego sklepu internetowego?",
    answer:
      "Połączenie dwóch systemów w jedną stronę, np. sklepu z programem do faktur, to 299 do 990 zł netto. Gdy dane mają płynąć w obie strony, dochodzi 590 do 1 200 zł, a każdy kolejny system to 690 do 1 400 zł. Spięcie 5 do 6 systemów trwa zwykle od 2 do 6 tygodni. Dokładną cenę znasz przed startem.",
  },
  {
    question: "Czy sklep potrzebuje systemu ticketowego dla e-commerce?",
    answer:
      "Do zwrotów i reklamacji nie. Zgłoszenie z formularza tworzy etykietę zwrotną, informuje magazyn i wystawia korektę.",
  },
  {
    question: "Czy faktury do zamówień z Allegro mogą wystawiać się same?",
    answer:
      "Tak. Opłacone zamówienie tworzy fakturę w Fakturowni, iFirmie lub InFakcie, z NIP-em sprawdzonym w GUS. Klient dostaje PDF, księgowość kopię, a po przyjęciu zwrotu system wystawia korektę.",
  },
];

const relatedServices = [
  { label: "Integracje API", href: "/integracje-api" },
  { label: "Automatyzacja CRM", href: "/automatyzacja-leadow-crm" },
  { label: "Automatyzacja raportowania", href: "/automatyzacja-raportowania" },
];

export default function AutomatyzacjaDlaEcommerce() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/automatyzacja-dla-ecommerce"
          items={[{ label: "Automatyzacja dla e-commerce" }]}
        />

        {/* Hero, kompaktowy */}
        <section className="relative overflow-hidden pt-24 pb-12">
          <div className="container-wide max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Branża</p>
            <h1 className="h1-strony mb-6">Automatyzacja dla e-commerce</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Łączymy sklep z Allegro, kurierem, magazynem i programem do
              faktur, żeby nikt nie przepisywał zamówień ręcznie. Dwa systemy od
              299 zł netto.
            </p>
            <FormularzKrotki
              formId="ecommerce_gora"
              zawsze
              bezTelefonu
              opisOpcjonalny
              naglowek="Bezpłatna wycena, od 299 zł netto"
              opisPlaceholder="Jaka platforma i co chcesz połączyć?"
              przycisk="Wyślij, odpiszemy z ceną"
            />
          </div>
        </section>

        {/* Treść w zakładkach */}
        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {[
              {
                label: "Co automatyzujemy",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8">
                        Co automatyzujemy w e-commerce i za ile
                      </h2>
                      <ul className="grid gap-4 sm:grid-cols-2">
                        {useCases.map((x) => (
                          <li key={x.title}>
                            <Link
                              href={x.href}
                              className="card-lift block h-full rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-5"
                            >
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {x.title}
                              </h3>
                              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                {x.description}
                              </p>
                              <p className="mt-2 text-sm font-semibold text-accent">
                                {x.cena} →
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#krotki-ecommerce_gora"
                        className="btn-primary mt-8 inline-block"
                      >
                        Zapytaj o cenę dla swojego sklepu
                      </a>
                    </div>
                  </div>
                ),
              },
              {
                label: "Narzędzia",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-4">
                        Narzędzia, z którymi pracujemy w e-commerce
                      </h2>
                      <p className="text-gray-500 dark:text-gray-400 mb-8">
                        Dobieramy narzędzie do skali sklepu i tego, co już
                        działa. Przy rosnącej liczbie zamówień przenosimy
                        scenariusze na n8n, żeby koszt nie rósł z każdym
                        zamówieniem.
                      </p>

                      <ul className="flex flex-wrap gap-2">
                        {tools.map((tool) => (
                          <li
                            key={tool}
                            className="text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-full px-4 py-1.5"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>

                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-8">
                        Porównanie narzędzi:{" "}
                        <Link
                          href="/strefa-wiedzy/zapier-make-n8n-porownanie"
                          className="text-accent hover:underline"
                        >
                          Zapier, Make czy n8n
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Dla kogo",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-4">Dla kogo</h2>
                      <p className="text-gray-500 dark:text-gray-400">
                        Dla sklepów od kilkudziesięciu zamówień miesięcznie,
                        zwłaszcza sprzedających w kilku kanałach naraz. W B2B
                        łączymy automatyzację sklepu z{" "}
                        <Link
                          href="/automatyzacja-leadow-crm"
                          className="text-accent hover:underline"
                        >
                          automatyzacją leadów
                        </Link>{" "}
                        i procesem ofertowania.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Kontrola sklepu",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-4">
                        Kontrola sklepu bez wdrożenia
                      </h2>
                      <p className="text-gray-500 dark:text-gray-400 mb-6">
                        Sklep traci też pieniądze po cichu: na dopłatach
                        kurierskich (sprawdza to{" "}
                        <Link
                          href="/audyt-kurierski"
                          className="text-accent hover:underline"
                        >
                          audyt faktur kurierskich
                        </Link>
                        ) i na braku danych firmy na stronie, przez który klient
                        B2B wstrzymuje przelew (pokaże to{" "}
                        <Link
                          href="/dane-sprzedawcy"
                          className="text-accent hover:underline"
                        >
                          sprawdzenie danych sprzedawcy
                        </Link>
                        ). Ile zostaje na sztuce po prowizji i zwrocie, liczy{" "}
                        <Link
                          href="/audyt-marz"
                          className="text-accent hover:underline"
                        >
                          audyt marży
                        </Link>
                        , a braki w cenie z 30 dni, zasadach zwrotu i
                        odpowiedziach bota pokażą{" "}
                        <Link
                          href="/rejestr-cen"
                          className="text-accent hover:underline"
                        >
                          kontrola cen
                        </Link>
                        ,{" "}
                        <Link
                          href="/panel-zwrotow"
                          className="text-accent hover:underline"
                        >
                          kontrola zwrotów
                        </Link>{" "}
                        i{" "}
                        <Link
                          href="/audyt-chatbota"
                          className="text-accent hover:underline"
                        >
                          audyt chatbota
                        </Link>
                        .
                      </p>
                      <div
                        id="oferta"
                        className="grid gap-4 sm:grid-cols-2 text-left scroll-mt-20"
                      >
                        {["omnibus-sklep", "ceny-skan"].map((id) => (
                          <div
                            key={id}
                            className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5"
                          >
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {OFERTA[id].nazwa}
                            </p>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                              {zl(OFERTA[id].netto)} netto, jednorazowo.
                              Wpisujesz adres sklepu, resztę robimy my.
                            </p>
                            <KupOnline
                              id={id}
                              className="btn-primary mt-3 inline-block"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                label: "FAQ",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="h2-sekcji mb-8">
                        Najczęściej zadawane pytania
                      </h2>
                      <div className="space-y-4">
                        {faq.map((item) => (
                          <details
                            key={item.question}
                            className="group bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl"
                          >
                            <summary className="flex items-center justify-between cursor-pointer p-6 text-gray-900 dark:text-white font-medium">
                              {item.question}
                              <svg
                                className="shrink-0 ml-4 w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <path
                                  d="M10 4v12M4 10h12"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </summary>
                            <div className="px-6 pb-6 text-sm text-gray-500 dark:text-gray-400">
                              {item.answer}
                            </div>
                          </details>
                        ))}
                      </div>
                      <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                        Zepsuta integracja: zobacz{" "}
                        <Link
                          href="/pogotowie-automatyzacji"
                          className="text-accent hover:underline"
                        >
                          pogotowie automatyzacji
                        </Link>
                        . Nie wiesz, co zostaje po prowizji i wysyłce: zobacz{" "}
                        <Link
                          href="/audyt-marz"
                          className="text-accent hover:underline"
                        >
                          audyt marż sklepu
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                label: "Diagnoza",
                content: (
                  <CTA
                    naglowek="Twój sklep rośnie, a operacja zaczyna gasić pożary?"
                    opis="Opisz narzędzia i procesy. Wskażemy, gdzie dane przepisuje się ręcznie i czy automatyzacja się opłaca."
                  />
                ),
              },
              {
                label: "Powiązane",
                content: (
                  <div className="py-6 lg:py-8">
                    <div className="max-w-3xl mx-auto">
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Powiązane usługi
                      </h2>
                      <ul className="space-y-3">
                        {relatedServices.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                            >
                              <svg
                                className="shrink-0 text-accent"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M2.5 7l3 3 6-6"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ),
              },
            ].map((t) => (
              <section key={t.label} aria-label={t.label}>
                {t.content}
              </section>
            ))}
          </div>
        </div>
<KtoToWdrozy pytanie="Kto połączy sklep, Allegro i magazyn?">
<p>FluxLab: spinamy sklep z Allegro, magazynem, kurierem i programem do faktur, żeby stany i zamówienia zgadzały się bez przepisywania. Pracujemy zdalnie w całej Polsce.</p>
<p>Stany między dwoma kanałami to 889 do 2 190 zł netto, faktury do zamówień 299 do 990 zł. Cenę dla Twojego sklepu podajemy przed startem.</p>
</KtoToWdrozy>
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Automatyzacja dla e-commerce",
            description:
              "Synchronizacja stanów, fakturowanie, etykiety InPost i DPD, obsługa zwrotów. Łączymy Shopify, WooCommerce, PrestaShop, BaseLinker i Allegro w jeden proces.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "PL" },
            serviceType: "Automatyzacja procesów biznesowych dla e-commerce",
            url: "https://fluxlab.pl/automatyzacja-dla-ecommerce",
          }),
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
