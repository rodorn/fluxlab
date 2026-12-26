import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import OsCzasuStrony from "@/components/OsCzasuStrony";
import KonfiguratorStrony from "@/components/KonfiguratorStrony";
import KreatorStrony from "@/components/KreatorStrony";
import ZestawStrona from "@/components/ZestawStrona";
import MakietaStrony from "@/components/MakietaStrony";
import WyscigStron from "@/components/WyscigStron";
import TabelaCennika from "@/components/TabelaCennika";
import DlaZakupow from "@/components/DlaZakupow";
import { STRONY_BRANZOWE, hrefBranzy } from "@/lib/strony-branzowe";

export const metadata: Metadata = {
  title: "Strony WWW i poprawki w obecnych od 490 zł | Fluxlab",
  description:
    "Nowa strona albo poprawki w obecnej. Szybko, mobilnie, z AI. Hosting w cenie wdrożenia. Landing page od 490 zł, strona w 2 dni 1 050 zł.",
  alternates: { canonical: "/strony-www" },
  openGraph: {
    title: "Strony WWW i poprawki w obecnych od 490 zł | Fluxlab",
    description: "Nowa strona albo poprawki w obecnej. Szybko, mobilnie, z AI.",
    locale: "pl_PL",
    type: "website",
    images: ["/og?t=Tworzenie%20stron%20WWW%20i%20poprawki%20w%20obecnych%20%7C%20Fluxlab"],
  },
};

const pricing = [
  {
    title: "Landing page",
    price: "od 490 zł",
    description: "Jedna podstrona, formularz podpięty do CRM, hosting w cenie wdrożenia.",
  },
  {
    title: "Naprawa i poprawki",
    price: "150 / 290 / 490 zł",
    description: "Jedna rzecz: szybkość, formularz, certyfikat albo błąd. Przez Useme płacisz dopiero po sprawdzeniu efektu.",
  },
  {
    title: "Strona w 2 dni",
    price: "1 050 zł",
    description: "Do 5 podstron z tekstami, formularz, kalendarz spotkań. Gotowa w 2 dni, płatność przez Useme albo fakturą z góry.",
    accent: true,
  },
  {
    title: "Strona z CMS start",
    price: "3 900 zł",
    description: "Do 8 podstron, formularz, kalendarz spotkań i panel edycji tekstów. Bez bloga i Profilu Google. Teksty na 5 podstron w cenie, każda następna 150 zł netto. Gotowa w 4 dni.",
  },
  {
    title: "Strona firmowa z CMS",
    price: "5 900 zł",
    description: "Do 15 podstron, blog i panel edycji, Profil Google podpięty. Teksty na 5 podstron w cenie, każda następna 150 zł netto. Gotowa w 5 dni.",
  },
  {
    title: "Sklep z integracją",
    price: "od 9 900 zł",
    description: "Katalog, płatności, kurier i faktury. Gotowy w 7 dni, cenę ustalamy po rozmowie.",
  },
  {
    title: "Opieka nad stroną",
    price: "od 300 zł/mies.",
    description: "300, 600 albo 1 280 zł miesięcznie: 2, 5 albo 10 poprawek na kwartał, monitoring i codzienna kopia WordPressa, od 600 zł także jego aktualizacje. Wizytówka Google to osobny pakiet za 349 zł/mies.",
  },
  {
    title: "Audyt strony",
    price: "0 zł",
    description: "Szybkość, SEO i formularz w kilkanaście sekund. Od wyniku zaczyna się naprawa.",
  },
];

const faq = [
  {
    question: "Ile czasu zajmuje wdrożenie?",
    answer:
      "Naprawa: zwykle ten sam lub następny dzień. Strona do 5 podstron: 2 dni. Strona z CMS start: 4 dni. Strona firmowa z CMS: 5 dni. Sklep: 7 dni. Czas liczymy od rozmowy i dostarczenia materiałów: logo, zdjęć i danych firmy.",
  },
  {
    question: "Czy możemy modyfikować treści samodzielnie?",
    answer:
      "Tak. Strona z CMS start i strona firmowa dostają prosty CMS, w którym edytujesz teksty jak dokument. Strona w 2 dni nie ma panelu, zmiany robimy my.",
  },
  {
    question: "Co jest w cenie strony w 2 dni (1 050 zł)?",
    answer:
      "Projekt i teksty do 5 podstron, formularz kontaktowy, kalendarz spotkań i hosting. Krótkie teksty o firmie i usługach piszemy po 15 minutach rozmowy albo na podstawie wizytówki Google. Artykuły na blog i tłumaczenia liczymy osobno. Domenę kupujesz na siebie (50-150 zł/rok), jej konfigurację robimy my. Płatność przez Useme albo fakturą z góry.",
  },
  {
    question: "Co dzieje się po odbiorze strony?",
    answer:
      "Przez 30 dni po odbiorze poprawiamy bez opłat wszystko, co nie działa tak, jak opisaliśmy w ofercie. Potem możesz zostać przy opiece od 300 zł miesięcznie (2, 5 albo 10 poprawek na kwartał) albo zlecać pojedyncze poprawki od 150 zł.",
  },
];

export default function StronyWww() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/strony-www" items={[{ label: "Strony WWW" }]} />

        {/* Hero, kompaktowy */}
        <section
          aria-labelledby="hero-heading"
          className="relative pt-24 pb-12 overflow-hidden"
        >
          <div className="container-wide">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-label mb-3 animate-fade-up-1">Usługa</p>
              <h1
                id="hero-heading"
                className="h1-strony mb-4 animate-fade-up-2"
              >
                Strony internetowe dla firm
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 leading-relaxed animate-fade-up-3">
                Strona firmowa do 5 podstron w 2 dni za 1 050 zł netto. Wpisz
                nazwę firmy i zobacz swoją.
              </p>
              <KreatorStrony />
              <p data-poza-reklama="" className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                <Link href="/landing-page-na-zamowienie" className="font-semibold text-accent underline underline-offset-2">
                  Landing od 490 zł
                </Link>
                , sklep w 7 dni.{" "}
                <a href="#kup-strone" className="font-semibold text-accent underline underline-offset-2">
                  Kup od razu
                </a>{" "}
                albo{" "}
                <a href="#kontakt" className="font-semibold text-accent underline underline-offset-2">
                  napisz do nas
                </a>
              </p>
              <FormularzKrotki formId="krotki_web" />
            </div>
          </div>
        </section>


        <section className="container-wide pb-12">
          <div className="grid gap-5 md:grid-cols-[2fr_3fr]">
            <Link
              href="/realizacje"
              className="group rounded-2xl border border-accent/40 bg-white/60 dark:bg-gray-900/40 p-6 hover:border-accent transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Ostatnia realizacja: strona FINREAL, pośrednika kredytowego
              </p>
              <p className="mt-3 text-4xl font-bold text-accent">45 → 97</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                punktów w audycie technicznym, strona 6,4 raza lżejsza
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-accent group-hover:underline">
                Zobacz realizacje →
              </span>
            </Link>
            <OsCzasuStrony />
          </div>
        </section>

        <ZestawStrona />

        <KonfiguratorStrony />

        <MakietaStrony />

        <WyscigStron />

        <section id="cennik" className="scroll-mt-20 container-wide">
          <div className="py-10 lg:py-12">
                    <h2 className="h2-sekcji mb-10 text-center">
                      Ceny
                    </h2>
                    <TabelaCennika />
                    <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-gray-300 pt-8 dark:border-gray-600 md:grid-cols-3">
                      {[pricing[1], pricing[5], pricing[6]].map((track) => (
                        <div key={track.title}>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                            {track.title}
                          </dt>
                          <dd className="mt-2 text-xl font-semibold tracking-tight text-accent [font-variant-numeric:tabular-nums]">
                            {track.price}
                          </dd>
                          <dd className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                            {track.description}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-6 mx-auto max-w-3xl text-center text-sm text-gray-600 dark:text-gray-400">
                      Ceny netto. Zakres spisany w punktach i zamknięty, zmiana
                      poza zakresem to pozycja z cennika napraw. Płatność z góry,
                      bez rabatów.{" "}
                      <Link
                        href="/ile-kosztuje-strona-internetowa"
                        className="font-semibold text-accent underline underline-offset-2"
                      >
                        Porównaj z cenami rynku
                      </Link>
                    </p>
                    <div
                      id="gwarancja"
                      className="mt-10 mx-auto max-w-3xl scroll-mt-20 rounded-2xl border border-gray-200 bg-white/60 p-6 dark:border-gray-700 dark:bg-gray-900/40"
                    >
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Do czego się zobowiązujemy
                      </h3>
                      <dl className="mt-4 divide-y divide-gray-200 text-sm dark:divide-gray-700">
                        {[
                          ["Zakres i termin", "Spisane w ofercie przed startem: co robimy, w ilu dniach i za ile. Prosta strona 2 dni, firmowa 5, sklep 7."],
                          ["30 dni po odbiorze", "Bez opłat poprawiamy wszystko, co nie działa tak, jak opisaliśmy w ofercie."],
                          ["Hosting", "W cenie wdrożenia. Domena na Ciebie, jej konfigurację robimy my."],
                          ["Po 30 dniach", "Opieka od 300 zł miesięcznie albo pojedyncze poprawki od 150 zł."],
                        ].map(([t, d]) => (
                          <div key={t} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                            <dt className="font-semibold text-gray-900 dark:text-white">{t}</dt>
                            <dd className="text-gray-600 dark:text-gray-400 leading-relaxed">{d}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
        </section>

        <section className="container-wide pb-12">
          <div className="py-10 lg:py-12">
                    <h2 className="h2-sekcji mb-8 text-center">
                      Najczęstsze pytania
                    </h2>
                    <div className="space-y-4 mx-auto max-w-3xl">
                      {faq.map((item, idx) => (
                        <details
                          key={idx}
                          className="group bg-white dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700 rounded-2xl"
                        >
                          <summary className="flex items-center justify-between gap-4 cursor-pointer p-6 text-sm font-semibold text-gray-900 dark:text-white select-none [&::-webkit-details-marker]:hidden list-none">
                            {item.question}
                            <svg
                              className="shrink-0 w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform group-open:rotate-45"
                              viewBox="0 0 20 20"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M10 4v12M4 10h12"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                          </summary>
                          <div className="px-6 pb-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                            {item.answer}
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
        </section>

        <section id="branze" data-poza-reklama="" className="container-wide scroll-mt-24 pb-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="h2-sekcji">Strony dla branż</h2>
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {STRONY_BRANZOWE.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={hrefBranzy(x.slug)}
                    className="inline-block rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                  >
                    {x.krotko}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
              Masz już stronę?{" "}
              <Link href="/przebudowa-strony-internetowej" className="font-semibold text-accent underline underline-offset-2">
                Przebudowa starej strony
              </Link>{" "}
              albo{" "}
              <Link href="/opieka-nad-strona" className="font-semibold text-accent underline underline-offset-2">
                stała opieka nad stroną
              </Link>
              . Potrzebujesz jej na już?{" "}
              <Link href="/strona-internetowa-w-2-dni" className="font-semibold text-accent underline underline-offset-2">
                Strona w 2 dni
              </Link>
              . Liczysz każdą złotówkę?{" "}
              <Link href="/tania-strona-internetowa" className="font-semibold text-accent underline underline-offset-2">
                Ile naprawdę kosztuje tania strona
              </Link>
              . Firma z Warszawy?{" "}
              <Link href="/projektowanie-stron-internetowych-warszawa" className="font-semibold text-accent underline underline-offset-2">
                Strony pod frazy z Twojej dzielnicy
              </Link>
              . Inne miasta:{" "}
              <Link href="/projektowanie-stron-internetowych-krakow" className="font-semibold text-accent underline underline-offset-2">
                Kraków
              </Link>,{" "}
              <Link href="/projektowanie-stron-internetowych-wroclaw" className="font-semibold text-accent underline underline-offset-2">
                Wrocław
              </Link>,{" "}
              <Link href="/projektowanie-stron-internetowych-poznan" className="font-semibold text-accent underline underline-offset-2">
                Poznań
              </Link>,{" "}
              <Link href="/projektowanie-stron-internetowych-gdansk" className="font-semibold text-accent underline underline-offset-2">
                Gdańsk
              </Link>,{" "}
              <Link href="/projektowanie-stron-internetowych-lodz" className="font-semibold text-accent underline underline-offset-2">
                Łódź
              </Link>,{" "}
              <Link href="/projektowanie-stron-internetowych-katowice" className="font-semibold text-accent underline underline-offset-2">
                Katowice
              </Link>
              .
            </p>
          </div>
        </section>

        <DlaZakupow className="container-wide pb-12" />

        <section
          id="kontakt"
          className="scroll-mt-20 container-wide pb-20"
        >
          <LandingForm
            formId="diagnosis_web"
            heading="Napisz, jakiej strony potrzebujesz"
            intro="Odpiszemy z ceną i terminem, codziennie w godz. 11–24."
            submitLabel="Wyślij i sprawdź cenę"
          />
        </section>
      </main>

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Tworzenie stron WWW",
            description:
              "Tworzenie nowych stron WWW i poprawki w obecnych. Next.js, Tailwind, mobile-first, AI w treści i obrazach. Strona w 2 dni za 1 050 zł.",
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: "Tworzenie stron internetowych",
            url: "https://fluxlab.pl/strony-www",
            offers: [
              {
                "@type": "Offer",
                name: "Diagnoza",
                price: "0",
                priceCurrency: "PLN",
                description:
                  "Bezpłatna rozmowa diagnostyczna: czy warto, co i jak.",
              },
              {
                "@type": "Offer",
                name: "Landing page",
                price: "490",
                priceCurrency: "PLN",
                description:
                  "Jedna podstrona, formularz podpięty do CRM, hosting w cenie wdrożenia.",
              },
              {
                "@type": "Offer",
                name: "Strona w 2 dni",
                price: "1050",
                priceCurrency: "PLN",
                description:
                  "Do 5 podstron, formularz, kalendarz spotkań, gotowa w 2 dni.",
              },
              {
                "@type": "Offer",
                name: "Strona z CMS start",
                price: "3900",
                priceCurrency: "PLN",
                description:
                  "Do 8 podstron, formularz, kalendarz spotkań, panel edycji tekstów, gotowa w 4 dni.",
              },
              {
                "@type": "Offer",
                name: "Strona firmowa z CMS",
                price: "5900",
                priceCurrency: "PLN",
                description:
                  "Do 15 podstron, blog, panel edycji treści, Profil Google podpięty.",
              },
            ],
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
