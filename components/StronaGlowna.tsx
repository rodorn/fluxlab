import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TloHero from "@/components/TloHero";
import HeroNic from "@/components/HeroNic";
import LiczbyFluxlab from "@/components/LiczbyFluxlab";
import Nic from "@/components/Nic";
import LandingForm from "@/components/LandingForm";
import TrackedCTA from "@/components/TrackedCTA";
import WirtualnyHandlowiec from "@/components/WirtualnyHandlowiec";
import WitajPonownie from "@/components/WitajPonownie";
import EtykietaNocna from "@/components/EtykietaNocna";
import LiczbyHero from "@/components/LiczbyHero";
import ZgloszenieCrm from "@/components/ZgloszenieCrm";
import NaglowekSklada from "@/components/NaglowekSklada";
import HeroWow from "@/components/HeroWow";
import PodtytulZrodlo from "@/components/PodtytulZrodlo";
import RevealOnScroll from "@/components/RevealOnScroll";
import ScenaLeada from "@/components/ScenaLeada";
import CountUp from "@/components/CountUp";
import KrokiSticky from "@/components/KrokiSticky";
import Manifest from "@/components/Manifest";
import PisanyTekst from "@/components/PisanyTekst";
import { nazwaFilaru } from "@/lib/filary";
import NapisBoczny from "@/components/NapisBoczny";
import { Ikona, type NazwaIlustracji } from "@/components/Ilustracje";
import FormularzKrotki from "@/components/FormularzKrotki";
import OdpiszNaMaila from "@/components/OdpiszNaMaila";
import SwiatloFraktal from "@/components/SwiatloFraktal";
import PoleAudytu from "@/components/PoleAudytu";
import ZdarzenieRaz from "@/components/ZdarzenieRaz";
import KreatorStrony from "@/components/KreatorStrony";
import type { WariantHaka } from "@/lib/warianty-haka";

// Oferta jak w szkoleniu produktowym (16.10.2026): projekty z ceną z góry,
// FluxCRM jako produkt flagowy, katalog małych usług jako wejście.
const OFERTA = [
  {
    href: "/strony-www",
    nazwa: nazwaFilaru("/strony-www"),
    cena: "naprawa od 150 zł",
    opis: "Naprawa i poprawki obecnej strony albo nowa: landing, strona z CMS, sklep. Formularz trafia od razu do CRM albo na Twoją skrzynkę.",
    punkty: [
      "naprawa i poprawki: 150 / 290 / 490 zł",
      "strona w 2 dni, do 5 podstron: 1 050 zł",
      "strona z CMS: 3 900 albo 5 900 zł, sklep od 9 900 zł",
      "opieka nad stroną: od 300 zł/mies.",
    ],
    cta: "Zobacz strony",
    ikona: "strony" as NazwaIlustracji,
    wyrozniona: true,
  },
  {
    href: "/automatyzacja-procesow-biznesowych",
    nazwa: nazwaFilaru("/automatyzacja-procesow-biznesowych"),
    cena: "od 900 zł",
    opis: "Jeden proces od początku do końca: dokumenty, raporty, KSeF, połączenie CRM z ERP.",
    punkty: [
      "pierwszy krok: 900 / 1 200 / 1 500 zł w 5 dni, cała ścieżka od 2 500 zł",
      "integracje przez API",
      "cena z góry, bez rozliczania godzin",
    ],
    cta: "Zobacz automatyzacje",
    ikona: "automatyzacje" as NazwaIlustracji,
  },
  {
    href: "/wlasny-crm",
    nazwa: "Własny CRM",
    cena: "od 499 zł/mies.",
    opis: "Lead z formularza i poczty trafia sam do handlowca, z powiadomieniem.",
    punkty: [
      "wdrożenie 1 zł, abonament 499 zł/mies. za 3 osoby, potem 99 zł za osobę",
      "z integracjami 1 490 zł/mies.",
      "rezygnujesz w dowolnym dniu, płacisz za dni korzystania",
    ],
    cta: "Zobacz CRM",
    ikona: "crm" as NazwaIlustracji,
  },
  {
    href: "#kontakt",
    nazwa: "Większe projekty",
    cena: "po rozmowie",
    opis: "Podejmujemy się też dużych zleceń, od pomysłu do działającego systemu. Zakres i termin ustalamy wspólnie.",
    punkty: [
      "kompletna aplikacja na dowolną platformę: web, telefon, komputer",
      "automatyzacja i AI w każdym procesie w firmie",
      "zaawansowana analityka i raporty z danych firmy",
      "integracje między wszystkimi systemami, jakich używasz",
    ],
    cta: "Opisz projekt",
    ikona: "automatyzacje" as NazwaIlustracji,
    wyrozniona: true,
  },
];

const KROKI = [
  ["Piszesz, czego potrzebujesz", "Dwa zdania w formularzu albo mail."],
  ["Dostajesz cenę i termin", "W mailu, codziennie w godz. 11–24."],
  [
    "Strona działa w 2\u00a0dni, CRM w 2\u2060–\u20603\u00a0tygodnie",
    "Płacisz za efekt, nie za godziny.",
  ],
];

const MANIFEST = KROKI[2][1];

const SEGMENTY = [
  [
    "/automatyzacja-dla-biur-rachunkowych",
    "Biura rachunkowe i JDG",
    "KSeF, faktury i przypomnienia bez ręcznego przepisywania.",
  ],
  [
    "/wlasny-crm",
    "Mała firma ze sprzedażą",
    "Każde zapytanie w CRM, z opiekunem i źródłem.",
  ],
  [
    "/integracja-crm-z-erp",
    "Zespół z ERP",
    "CRM i ERP z tymi samymi danymi, bez eksportów do Excela.",
  ],
  [
    "/pakiet-formularz-crm-mail",
    "Formularz bez obsługi zgłoszeń",
    "Formularz wpięty w CRM i mail dla klienta, 1 200 zł, w 5 dni.",
  ],
] as const;

// Kroki pod formularzem opowiadają drogę dla formy kontaktu wybranej w pierwszym kroku.
const KROKI_KONTAKTU = {
  meet: [
    ["Wysyłasz opis", "Dwa zdania w formularzu."],
    ["Dostajesz cenę mailem", "Codziennie w godz. 11–24."],
    ["Płacisz online", "Faktura VAT trafia do KSeF i przychodzi mailem."],
  ],
  phone: [
    ["Zostawiasz numer", "Dwa zdania i numer telefonu."],
    ["Oddzwaniamy w godz. 11–24", "W rozmowie dostajesz cenę i termin."],
    KROKI[2],
  ],
  email: [
    ["Piszesz, czego potrzebujesz", "Dwa zdania w formularzu."],
    ["Dostajesz cenę i termin", "W mailu, w godz. 11–24."],
    KROKI[2],
  ],
};

const KARTY_START = [
  [
    "/audyt-strony",
    "Darmowy audyt strony",
    "0 zł",
    "Wpisz adres, wynik w kilkanaście sekund.",
  ],
  [
    "/raport-kontrahenta",
    "Raport o kontrahencie",
    "19 zł",
    "Wykaz VAT, KRS i MSiG w jednym PDF.",
  ],
  [
    "/faktury-z-excela-do-ksef",
    "Faktury z Excela do KSeF",
    "49 zł/mies.",
    "Pierwsze 14 dni za darmo, bez karty.",
  ],
] as const;

const KARTY_ZAKUP = [
  [
    "/strony-www",
    "Strona firmowa",
    "1 050 zł",
    "Do 5 podstron, gotowa w 2 dni.",
  ],
  [
    "/pakiet-formularz-crm-mail",
    "Formularz, CRM i mail",
    "1 200 zł",
    "Zapytania trafiają do CRM, gotowe w 5 dni.",
  ],
  [
    "/raport-kontrahenta",
    "Raport o kontrahencie",
    "19 zł",
    "Sprawdzasz firmę przed umową.",
  ],
] as const;

function KartyCen({
  karty,
  lokalizacja,
}: {
  karty: readonly (readonly [string, string, string, string])[];
  lokalizacja: string;
}) {
  return (
    <ul className="mx-auto grid w-full max-w-4xl gap-3 sm:grid-cols-3">
      {karty.map(([href, nazwa, cena, opis]) => (
        <li key={href}>
          <TrackedCTA
            href={href}
            location={lokalizacja}
            label={nazwa}
            className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white/70 p-5 text-left transition-colors hover:border-accent dark:border-white/10 dark:bg-white/5"
          >
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {nazwa}
            </span>
            <span className="mt-1 flex-1 text-sm text-gray-600 dark:text-white/65">
              {opis}
            </span>
            <span className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-accent">{cena}</span>
              <span className="text-sm font-semibold text-accent">
                {cena === "0 zł" ? "Sprawdź →" : "Kup online →"}
              </span>
            </span>
          </TrackedCTA>
        </li>
      ))}
    </ul>
  );
}

const ZASADA = [
  ["Cena z góry", "Znasz kwotę przed startem, bez rozliczania godzin."],
  ["Termin w ofercie", "Cenę i termin dostajesz mailem."],
  [
    "Odbierasz działające",
    "Strona do 5 podstron w 2\u00a0dni, CRM zwykle w 2\u2060–\u20603\u00a0tygodnie.",
  ],
];

const WYNIKI = [
  ["12 dni", "od startu prac do publikacji, przy terminie 5 tygodni"],
  ["97/100", "w audycie technicznym, stara strona miała 45"],
  ["6,4×", "mniej danych do pobrania niż na starej stronie"],
];

const USLUGI_HERO = [
  { nazwa: `${nazwaFilaru("/automatyzacja-procesow-biznesowych")} od 900 zł`, href: "/automatyzacja-procesow-biznesowych" },
  { nazwa: "Asystent AI od 790 zł", href: "/asystent-ai-na-stronie" },
  { nazwa: "Faktury z Excela do KSeF, 49 zł/mies.", href: "/faktury-z-excela-do-ksef" },
];

export default function StronaGlowna({
  wariant = "strony",
}: {
  wariant?: WariantHaka;
}) {
  return (
    <>
      <Header />
      <main className="relative flex flex-col overflow-x-clip text-gray-900 dark:text-white pt-24">
        <TloHero />
        <Nic />
        <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-16 pb-16 text-center lg:pt-20">
          <HeroWow />
          <WitajPonownie />
          <EtykietaNocna />
          <LiczbyHero />
          <ZdarzenieRaz nazwa={`hak_${wariant}`} />
          {wariant === "audyt" ? (
            <>
              <NaglowekSklada
                tekst={"Ile zapytań gubi Twoja strona?"}
              />
              <p className="animate-fade-up-1 mx-auto mt-7 max-w-xl text-lg text-gray-600 sm:text-xl dark:text-white/65">
                Wpisz adres i w kilkanaście sekund zobacz, co odstrasza klientów. Przy
                każdym problemie cena naprawy, od 150 zł.
              </p>
              <PoleAudytu zdarzenie="audyt_z_haka" />
              <p className="animate-fade-up-1 mt-5 text-sm text-gray-600 dark:text-white/60">
                Nie masz strony?{" "}
                <Link
                  href="/strony-www"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  Nowa w 2 dni za 1 050 zł
                </Link>
              </p>
              <FormularzKrotki
                formId="krotki_home_audyt"
                zawsze
                bezTelefonu
                opisOpcjonalny
                naglowek="Wolisz, żebyśmy sprawdzili za Ciebie?"
                opisPlaceholder="Adres strony albo czego potrzebujesz"
                przycisk="Wyślij, odpiszemy z listą i ceną"
              />
              <OdpiszNaMaila className="mx-auto mt-4 max-w-xl" />
            </>
          ) : wariant === "telefon" ? (
            <>
              <NaglowekSklada
                tekst={"Strona dla firmy w\u00a02\u00a0dni"}
              />
              <p className="animate-fade-up-1 mx-auto mt-6 max-w-xl text-lg text-gray-600 dark:text-white/65">
                Do 5 podstron za 1 050 zł, cena z góry. Zostaw numer, oddzwonimy
                z propozycją.
              </p>
              <FormularzKrotki
                formId="krotki_home_telefon"
                zawsze
                naglowek="Zostaw numer, oddzwonimy w godzinach pracy"
                przycisk="Oddzwońcie do mnie"
                telefon={{
                  pytanie: "Czego potrzebujesz",
                  opcje: ["nowa strona", "poprawki obecnej", "sklep", "inne"],
                }}
              />
              <p className="animate-fade-up-1 mt-4 text-sm text-gray-600 dark:text-white/60">
                Landing od 490 zł, naprawa obecnej strony od 150 zł.{" "}
                <Link
                  href="/strony-www"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  Zobacz ceny
                </Link>
              </p>
            </>
          ) : (
            <>
              <NaglowekSklada
                tekst={"Strona, która przynosi zapytania"}
              />
              <PodtytulZrodlo />
              <p
                data-poza-reklama=""
                className="animate-fade-up-1 mt-4 flex flex-wrap items-center justify-center gap-x-4 text-sm font-semibold"
              >
                {USLUGI_HERO.map((u) => (
                  <TrackedCTA
                    key={u.href}
                    href={u.href}
                    location="home_hero_uslugi"
                    label={u.nazwa}
                    eventName="cta_click_hero_usluga"
                    className="py-1.5 text-accent underline underline-offset-4"
                  >
                    {u.nazwa}
                  </TrackedCTA>
                ))}
              </p>
              <KreatorStrony />
              <p
                data-poza-reklama=""
                className="animate-fade-up-1 mt-3 text-sm text-gray-600 dark:text-white/60"
              >
                Landing od 490 zł, naprawa obecnej strony od 150 zł.{" "}
                <Link
                  href="/strony-www"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  Zobacz ceny
                </Link>
              </p>
              <ZgloszenieCrm />
              <FormularzKrotki formId="krotki_home" />
            </>
          )}
          <HeroNic />
        </section>

        <section
          aria-label="Kup od ręki"
          className="container-wide relative pb-12"
        >
          <KartyCen karty={KARTY_START} lokalizacja="hero_karty" />
        </section>

        <section
          aria-labelledby="oferta"
          className="container-wide relative pb-16"
        >
          <NapisBoczny tekst="Oferta" />
          <h2 id="oferta" className="sr-only">
            Oferta
          </h2>
          <span data-nic aria-hidden="true" className="wezel-nici" />
          <p aria-hidden="true" className="section-label mb-6 text-center">
            <span className="numer-sekcji">01</span> Oferta
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {OFERTA.map((o, i) => (
              <RevealOnScroll
                key={o.href}
                delay={Math.min(i + 1, 3) as 1 | 2 | 3}
                className={`flex ${i === 0 || i === OFERTA.length - 1 ? "md:col-span-2" : ""}`}
              >
                <Link
                  href={o.href}
                  className={`karta-obrys karta-szklo group flex w-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/10 ${
                    o.wyrozniona
                      ? "border-accent/60 bg-accent/5"
                      : "border-gray-200 dark:border-white/10"
                  }`}
                >
                  <Ikona nazwa={o.ikona} className="mb-4 h-11 w-11" />
                  <h3 className="text-xl font-bold">{o.nazwa}</h3>
                  <p className="mt-2 text-2xl font-bold text-accent">
                    <CountUp value={o.cena} spadek />
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-white/70">
                    {o.opis}
                  </p>
                  <div className="oferta-detale">
                    <ul
                      className={`gap-x-8 gap-y-1.5 pt-4 text-sm text-gray-700 dark:text-white/80 ${o.wyrozniona ? "md:grid md:grid-cols-2" : "space-y-1.5"}`}
                    >
                      {o.punkty.map((p) => (
                        <li key={p} className="flex gap-2">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path
                              className="oferta-ptak"
                              d="M3 8.5l3.2 3.2L13 4.5"
                            />
                          </svg>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="mt-auto pt-6 text-sm font-semibold text-accent group-hover:underline">
                    {o.cta} →
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
          <FormularzKrotki
            formId="home_oferta"
            zawsze
            bezTelefonu
            opisOpcjonalny
            naglowek="CRM, automatyzacja, integracja? Napisz, co ma działać"
            opisPlaceholder="Czego potrzebujesz?"
            przycisk="Wyślij, odpiszemy z ceną"
          />
          <RevealOnScroll
            as="p"
            className="mt-6 text-center text-sm text-gray-600 dark:text-white/60"
          >
            Ceny netto. Na start bez rozmowy:{" "}
            <Link href="/audyt-strony" className="text-accent hover:underline">
              audyt strony 0 zł
            </Link>
            ,{" "}
            <Link
              href="/audyt-strony#audyt-calosci"
              className="text-accent hover:underline"
            >
              audyt wszystkich podstron 10 zł
            </Link>
            , pozostałe drobne usługi w{" "}
            <Link href="/produkty" className="text-accent hover:underline">
              cenniku
            </Link>
            .
          </RevealOnScroll>
          <RevealOnScroll
            as="p"
            className="mx-auto mt-2 max-w-2xl text-center text-sm text-gray-600 dark:text-white/60"
          >
            Pierwsze zlecenie proponujemy przez Useme. Przy kolejnych faktura
            płatna przed startem prac, a przy usługach miesięcznych na początku
            miesiąca.
          </RevealOnScroll>
          <nav
            aria-labelledby="segmenty"
            className="mx-auto mt-10 max-w-4xl border-t border-gray-200 pt-6 dark:border-white/10"
          >
            <p
              id="segmenty"
              className="text-center text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-white/50"
            >
              Najczęściej pracujemy z
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SEGMENTY.map(([href, tytul, opis]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block h-full rounded-xl border border-gray-200 p-4 transition-colors hover:border-accent dark:border-white/10"
                  >
                    <span className="block font-semibold text-gray-900 dark:text-white">
                      {tytul}
                    </span>
                    <span className="mt-1 block text-sm text-gray-600 dark:text-white/60">
                      {opis}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <div className="relative z-10 py-12">
          <LiczbyFluxlab />
        </div>

        <section
          data-nic-jasne
          aria-label="Zasada"
          className="maska-sekcji relative overflow-hidden bg-accent-solid py-20 text-white lg:py-32"
        >
          <SwiatloFraktal odcien="zasada" />
          <div className="container-wide relative">
            <div className="flex items-baseline justify-between border-b border-white/30 pb-4 text-xs font-medium uppercase tracking-widest text-white/70">
              <span>Zasada</span>
              <span className="tabular-nums">FluxLab</span>
            </div>
            <Manifest
              tekst={MANIFEST}
              klasaPoPrzecinku="slowo-szeryf kursywa-jasna"
              className="mt-12 !text-left text-balance text-5xl font-bold leading-none tracking-tighter sm:text-6xl lg:mt-16 lg:text-8xl xl:text-9xl"
            />
            <ul className="mt-12 grid gap-6 border-t border-white/30 pt-6 text-sm text-white/80 sm:grid-cols-3 lg:mt-16">
              {ZASADA.map(([tytul, opis], i) => (
                <li key={tytul} className="flex gap-4">
                  <span className="tabular-nums text-white/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">
                      {tytul}
                    </span>
                    {opis}
                  </span>
                </li>
              ))}
            </ul>
            <TrackedCTA
              href="#kontakt"
              location="home_zasada"
              label="Zapytaj o cenę"
              className="mt-10 inline-flex rounded-xl bg-white px-6 py-3.5 font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Zapytaj o cenę →
            </TrackedCTA>
          </div>
        </section>

        <section className="relative border-t border-gray-200 dark:border-white/10 overflow-x-clip py-24 lg:py-32">
          <NapisBoczny tekst="Realizacja" />
          <div className="container-wide">
            <span data-nic aria-hidden="true" className="wezel-nici" />
            <RevealOnScroll className="text-center">
              <p className="section-label mb-3">
                <span className="numer-sekcji">02</span> Ostatnia realizacja
              </p>
              <h2 className="text-balance text-4xl font-bold tracking-tighter lg:text-5xl">
                Nowa strona FINREAL w 12 dni
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={1}>
              <div className="ramka-3d relative mx-auto mt-12 max-w-5xl">
                <div className="relative">
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-gray-900">
                    <div className="flex items-center gap-1.5 bg-gray-900 px-5 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="mx-auto rounded-full bg-white/10 px-4 py-1 text-xs text-white/70">
                        finreal.pl
                      </span>
                      <Link
                        href="/realizacje"
                        className="text-xs text-white/70 transition-colors hover:text-white"
                      >
                        Realizacje →
                      </Link>
                    </div>
                    {/* Zwykły <img> z tym samym srcset co next/image: sam komponent
                        dokłada do pierwszego ładunku skryptów ok. 5 kB. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=3840&q=90"
                      srcSet="/_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=640&q=90 640w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=750&q=90 750w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=828&q=90 828w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=1080&q=90 1080w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=1200&q=90 1200w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=1920&q=90 1920w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=2048&q=90 2048w, /_next/image?url=%2Fphotos%2Frealizacja-finreal-2x.webp&w=3840&q=90 3840w"
                      alt="Nowa strona finreal.pl zrobiona przez FluxLab"
                      width={2880}
                      height={1620}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 1024px, 100vw"
                      className="h-auto w-full"
                      style={{ color: "transparent" }}
                    />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
            <pre aria-hidden="true" className="kod-realizacji mx-auto mt-8 max-w-3xl">
              {[
                "$ finreal --raport",
                "klient : finreal.pl",
                "czas   : 12 dni (plan: 5 tyg.)",
                "audyt  : 45 -> 97/100",
                "dane   : 6,4x mniej do pobrania",
                "adresy : 301, bez strat w Google",
                "status : na produkcji",
              ].map((l, i) => (
                <span key={i} style={{ ["--n" as string]: i }}>
                  {l}
                </span>
              ))}
            </pre>
            <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white/70 p-5 text-center sm:flex-row sm:justify-between sm:text-left dark:border-white/10 dark:bg-white/5">
              <p className="text-sm text-gray-700 dark:text-white/75">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Chcesz podobną? 1 050 zł, 2 dni.
                </span>{" "}
                Strona firmowa do 5 podstron, cena z góry.{" "}
                <Link
                  href="/ile-kosztuje-strona-internetowa"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  Porównaj z rynkiem
                </Link>
              </p>
              <TrackedCTA
                href="/strony-www"
                location="realizacja_kup"
                label="Zamów stronę"
                className="btn-primary shrink-0"
              >
                Zamów stronę →
              </TrackedCTA>
            </div>
            <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-10 text-center sm:grid-cols-3">
              {WYNIKI.map(([liczba, opis], i) => (
                <RevealOnScroll key={liczba} delay={(i + 1) as 1 | 2 | 3}>
                  <dt className="liczba-obrys text-5xl font-bold tracking-tighter lg:text-6xl">
                    <CountUp value={liczba} />
                  </dt>
                  <dd className="mx-auto mt-2 max-w-[15rem] text-balance text-sm text-gray-600 dark:text-white/65">
                    {opis}
                  </dd>
                </RevealOnScroll>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="handlowiec"
          className="relative scroll-mt-20 border-t border-gray-200 dark:border-white/10 py-20 lg:py-24"
        >
          <NapisBoczny tekst="Propozycja" />
          <div className="container-wide">
            <span data-nic aria-hidden="true" className="wezel-nici" />
            <RevealOnScroll className="text-center">
              <Ikona nazwa="audyt" className="mx-auto mb-4 h-11 w-11" />
              <p className="section-label mb-3">
                <span className="numer-sekcji">03</span> Propozycja
              </p>
              <h2 className="text-balance text-4xl font-bold tracking-tighter lg:text-5xl">
                <PisanyTekst
                  id="handlowiec"
                  tekst="Zaproponujemy, co możemy zrobić dla Twojej firmy"
                />
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={1}>
              <WirtualnyHandlowiec />
            </RevealOnScroll>
          </div>
        </section>

        <section className="relative border-t border-gray-200 dark:border-white/10 py-24 lg:py-32">
          <NapisBoczny tekst="CRM" />
          <div className="container-wide">
            <span data-nic aria-hidden="true" className="wezel-nici" />
            <RevealOnScroll className="mb-12 text-center">
              <p className="section-label mb-3">
                <span className="numer-sekcji">04</span> CRM
              </p>
              <h2 className="text-balance text-4xl font-bold tracking-tighter lg:text-5xl">
                <PisanyTekst
                  id="crm"
                  tekst="Twój CRM czyta zapytanie, zanim Ty je przeczytasz"
                />
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-white/65">
                Wybierz firmę i wyślij zapytanie jak jej klient. AI założy kartę
                leada w jej CRM i przygotuje odpowiedź, na żywo.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={1}>
              <ScenaLeada />
            </RevealOnScroll>
            <RevealOnScroll delay={1}>
              <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white/70 p-5 text-center sm:flex-row sm:justify-between sm:text-left dark:border-white/10 dark:bg-white/5">
                <p className="text-sm text-gray-700 dark:text-white/75">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Wdróż to u siebie: pakiet 1 200 zł, 5 dni.
                  </span>{" "}
                  Formularz wpięty w CRM i mail dla klienta.
                </p>
                <TrackedCTA
                  href="/pakiet-formularz-crm-mail"
                  location="crm_demo_kup"
                  label="Kup pakiet"
                  className="btn-primary shrink-0"
                >
                  Kup pakiet →
                </TrackedCTA>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section
          id="kontakt"
          className="scroll-mt-20 border-t border-gray-200 dark:border-white/10 py-16"
        >
          <div className="container-wide">
            <span data-nic aria-hidden="true" className="wezel-nici" />
            <RevealOnScroll>
              <LandingForm
                formId="home"
                heading="Napisz, czego potrzebujesz"
                intro="Odpiszemy z ceną i terminem, codziennie w godz. 11–24."
                submitLabel="Wyślij i sprawdź cenę"
              />
            </RevealOnScroll>
            <KrokiSticky
              kroki={KROKI_KONTAKTU.meet}
              warianty={KROKI_KONTAKTU}
            />
            <RevealOnScroll>
              <div className="mt-16">
                <h2 className="mb-4 text-center text-2xl font-bold tracking-tight">
                  Wiesz, czego potrzebujesz? Kup od razu
                </h2>
                <KartyCen karty={KARTY_ZAKUP} lokalizacja="kontakt_sklep" />
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
