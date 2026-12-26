import type { Metadata } from "next";

import {
  narzedziaGrupy,
  GRUPY_NARZEDZI,
  GRUPA_INTRO_NARZEDZI,
  type Narzedzie,
} from "@/lib/narzedzia";
import WyborNarzedzia from "@/components/WyborNarzedzia";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaNadNarzedziem from "@/components/CtaNadNarzedziem";
import LandingForm from "@/components/LandingForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import PoleAudytu from "@/components/PoleAudytu";

// Kolejnosc wg startow narzedzi z 30 dni (ruch.sqlite, zdarzenie narzedzie_start):
// audyt strony 16, kalkulator ZUS 10, NIP i numer KSeF po 5, kontrahent 4, PIT 4.
const NAJCZESCIEJ = [
  "/audyt-strony",
  "/narzedzia/kalkulator-zus",
  "/sprawdzenie-nip",
  "/numer-ksef",
  "/sprawdz-kontrahenta",
  "/narzedzia/kalkulator-pit",
  "/kalkulator-podatkowy",
];
const ranga = (href: string) => {
  const i = NAJCZESCIEJ.indexOf(href);
  return i < 0 ? NAJCZESCIEJ.length : i;
};
const pierwsze = (lista: Narzedzie[]) =>
  [...lista].sort((a, b) => ranga(a.href) - ranga(b.href));
const GRUPY_KOLEJNOSC = [
  "Dla osób prywatnych",
  "Firma i rejestry",
  ...GRUPY_NARZEDZI.filter(
    (g) => g !== "Dla osób prywatnych" && g !== "Firma i rejestry",
  ),
];

// Audyt strony ma własne pole wyżej, więc skróty zaczynają się od drugiej pozycji.
const NAJCZESCIEJ_KAFELKI = NAJCZESCIEJ.slice(1).flatMap((href) => {
  const n = GRUPY_KOLEJNOSC.flatMap((g) => narzedziaGrupy(g)).find((x) => x.href === href);
  return n ? [n] : [];
});

export const metadata: Metadata = {
  title: "Darmowe narzędzia dla firm: KSeF, ZUS, audyt WWW | Fluxlab",
  description:
    "Darmowe narzędzia bez rejestracji: kalkulator Mały ZUS Plus 2027, podatek JDG, sprawdzenie numeru KSeF i audyt strony. Wynik w kilka sekund.",
  openGraph: {
    title: "Darmowe narzędzia dla firm: KSeF, ZUS, audyt WWW | Fluxlab",
    description:
      "Bezpłatne narzędzia online dla firm B2B: kalkulator kosztu ręcznej obsługi leadów, decyzja zatrudnić czy zautomatyzować i inne.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/narzedzia",
  },
};

// Ikona ma odrozniac narzedzia, a nie tylko ozdabiac karte. Przy szesciu
// identycznych ikonach oko nie ma sie czego zlapac i trzeba czytac wszystko.
const IKONY: Record<string, React.ReactElement> = {
  tarcza: (
    <>
      <path d="M11 2.5 4 5.5v5c0 4.2 2.9 7.4 7 8.5 4.1-1.1 7-4.3 7-8.5v-5L11 2.5Z" />
      <path d="M8.5 11.5 10.5 13.5 14 9.5" />
    </>
  ),
  metka: (
    <>
      <path d="M3 10.5V4.5A1.5 1.5 0 0 1 4.5 3h6l8 8-7.5 7.5L3 10.5Z" />
      <circle cx="7.5" cy="7.5" r="1.3" />
    </>
  ),
  jezyk: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="M3 11h16M11 3c2.2 2.4 3.3 5.1 3.3 8s-1.1 5.6-3.3 8c-2.2-2.4-3.3-5.1-3.3-8S8.8 5.4 11 3Z" />
    </>
  ),
  pinezka: (
    <>
      <path d="M11 19.5S4.5 13.8 4.5 9a6.5 6.5 0 1 1 13 0c0 4.8-6.5 10.5-6.5 10.5Z" />
      <circle cx="11" cy="9" r="2.3" />
    </>
  ),
  moneta: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="M11 6.5v9M13.5 8.5c-.6-.8-1.5-1.2-2.5-1.2-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2.1c1.6.4 2.6.9 2.6 2.1 0 1.2-1.1 2-2.6 2-1 0-1.9-.4-2.5-1.2" />
    </>
  ),
  paczka: (
    <>
      <path d="M3 7.5 11 3.5l8 4v7l-8 4-8-4v-7Z" />
      <path d="M3 7.5 11 11.5l8-4M11 11.5v7" />
    </>
  ),
  lupa: (
    <>
      <circle cx="9.5" cy="9.5" r="6" />
      <path d="M14 14l4.5 4.5" />
    </>
  ),
  koperta: (
    <>
      <rect x="2.5" y="4.5" width="17" height="13" rx="2" />
      <path d="M2.5 6.5 11 12l8.5-5.5" />
    </>
  ),
  kalkulator: (
    <>
      <rect x="4" y="2.5" width="14" height="17" rx="2" />
      <path d="M7.5 6.5h7M7.5 10.5h.01M11 10.5h.01M14.5 10.5h.01M7.5 14h.01M11 14h.01M14.5 14h.01" />
    </>
  ),
  lista: (
    <>
      <rect x="3" y="3" width="16" height="16" rx="2.5" />
      <path d="M7 7h8M7 11h8M7 15h5" />
    </>
  ),
  mlotek: (
    <>
      <path d="M3.5 18.5 11 11" />
      <path d="M9.5 6.5 14 2l5 5-4.5 4.5-5-5Z" />
      <path d="M2.5 19.5 4 18l1.5 1.5L4 21l-1.5-1.5Z" />
    </>
  ),
  pieczec: (
    <>
      <circle cx="11" cy="11" r="7.5" />
      <circle cx="11" cy="11" r="4" />
      <path d="M11 1.5v3M11 17.5v3M1.5 11h3M17.5 11h3" />
    </>
  ),
  faktura: (
    <>
      <path d="M5 2.5h7.5l4.5 4.5v12.5H5Z" />
      <path d="M12.5 2.5V7H17" />
      <path d="M8 11h6M8 14.5h4" />
    </>
  ),
  mapa: (
    <>
      <path d="M3 5.5 8 3.5l6 2 5-2v13l-5 2-6-2-5 2v-13Z" />
      <path d="M8 3.5v13M14 5.5v13" />
    </>
  ),
  klucz: (
    <>
      <circle cx="7.5" cy="7.5" r="4" />
      <path d="M10.4 10.4 18 18M15 15l2-2M12.8 12.8l2-2" />
    </>
  ),
  oko: (
    <>
      <path d="M2.5 11S6 4.5 11 4.5 19.5 11 19.5 11 16 17.5 11 17.5 2.5 11 2.5 11Z" />
      <circle cx="11" cy="11" r="2.6" />
      <path d="M4 4l14 14" />
    </>
  ),
  zwrot: (
    <>
      <path d="M4 11a7 7 0 1 1 2.6 5.4" />
      <path d="M4 6.5V11h4.5" />
    </>
  ),
  rozwidlenie: (
    <>
      <path d="M11 19v-5" />
      <path d="M11 14 5 8.5V4M11 14l6-5.5V4" />
      <circle cx="5" cy="3" r="1.6" />
      <circle cx="17" cy="3" r="1.6" />
    </>
  ),
};

function KafelekNarzedzia({ tool }: { tool: Narzedzie }) {
  return (
    <Link
      href={tool.href}
      className="group relative flex flex-col rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800/60 p-6 max-md:py-3.5 max-md:pl-[4.25rem] max-md:pr-4 hover:border-accent/40 dark:hover:border-accent/50 transition-colors"
    >
      {tool.badge && (
        <span className="absolute top-3 right-3 max-md:static max-md:mb-1 max-md:self-start inline-flex items-center gap-1 bg-accent-solid text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          {tool.badge}
        </span>
      )}
      <div className="w-10 h-10 rounded-xl bg-accent-light dark:bg-accent-dark-light text-accent flex items-center justify-center mb-4 max-md:absolute max-md:left-4 max-md:top-3.5 max-md:mb-0">
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {IKONY[tool.ikona ?? "lista"] ?? IKONY.lista}
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors mb-2 max-md:mb-0.5 max-md:text-base">
        {tool.title}
      </h3>
      {tool.pytanie && (
        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2 max-md:hidden">
          {tool.pytanie}
        </p>
      )}
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-5 max-md:mb-0 max-md:line-clamp-2 max-md:leading-snug">
        {tool.description}
      </p>
      <span className="text-sm font-medium text-accent inline-flex items-center gap-1.5 max-md:hidden">
        Otwórz narzędzie
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        >
          <path
            d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}

export default function Narzedzia() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Breadcrumbs href="/narzedzia" items={[{ label: "Narzędzia" }]} />
        <section className="pt-6 pb-10 lg:pb-12">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <p className="section-label mb-3">Narzędzia</p>
              <h1 className="h1-strony">
                Sprawdź swoją firmę, zanim komukolwiek zapłacisz
              </h1>
              <p className="hero-lead">
                Każde kończy się liczbą albo werdyktem, bez rejestracji i
                adresu.{" "}
                <Link
                  href="/realizacje"
                  className="text-accent hover:underline"
                >
                  Część kodu jest otwarta
                </Link>
                . Budujesz produkt? Zobacz{" "}
                <Link
                  href="/strefa-wiedzy/zakres-mvp"
                  className="text-accent hover:underline"
                >
                  jak ustalić zakres MVP
                </Link>
                .
              </p>
            </div>
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-accent/30 bg-white/80 p-5 text-center shadow-sm sm:p-7 dark:border-accent/40 dark:bg-gray-800/60">
              <p className="section-label mb-2">Zacznij tutaj</p>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
                Darmowy audyt Twojej strony
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Wpisz adres strony firmy. Dostaniesz listę błędów z ceną naprawy
                przy każdej pozycji.
              </p>
              <PoleAudytu zdarzenie="audyt_z_narzedzi" />
            </div>
          </div>
        </section>

        <div id="sekcje" className="scroll-mt-20 container-wide py-12 pb-20">
          <div className="max-w-5xl mx-auto">
            <nav aria-label="Najczęściej używane narzędzia" className="mb-8">
              <p className="mb-3 text-center text-sm font-semibold text-gray-900 dark:text-white">
                Najczęściej używane
              </p>
              <ul className="flex flex-wrap justify-center gap-2">
                {NAJCZESCIEJ_KAFELKI.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className="inline-block rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:border-accent hover:text-accent dark:border-white/15 dark:text-white"
                    >
                      {n.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <CtaNadNarzedziem miejsce="narzedzia" />
            {/* Na telefonie pastylki idą w jednym rzędzie z przewijaniem, żeby
                nie spychały kafli pod krawędź ekranu. */}
            <div className="max-sm:[&_div.flex-wrap]:flex-nowrap max-sm:[&_div.flex-wrap]:overflow-x-auto max-sm:[&_button]:shrink-0 max-sm:[&_button]:whitespace-nowrap">
              <WyborNarzedzia />
            </div>
            {GRUPY_KOLEJNOSC.map((grupa) => {
              const wGrupie = pierwsze(narzedziaGrupy(grupa));
              if (!wGrupie.length) return null;
              return (
                <section key={grupa} className="mt-12 first:mt-10">
                  <h2 className="h2-sekcji">{grupa}</h2>
                  <p className="mt-1 mb-6 text-sm text-gray-600 dark:text-gray-400 max-w-2xl">
                    {GRUPA_INTRO_NARZEDZI[grupa]}
                  </p>
                  <div className="sierota-md-3 grid md:grid-cols-3 gap-6 max-md:gap-2.5">
                    {wGrupie.map((tool) => (
                      <KafelekNarzedzia key={tool.href} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
        <section id="kontakt" className="scroll-mt-16 py-4 lg:py-7">
          <div className="container-wide">
            <LandingForm
              formId="narzedzia_wycena"
              heading="Chcesz, żebyśmy zrobili to za Ciebie?"
              intro="Napisz, czego potrzebujesz. Odpiszemy z ceną i terminem, codziennie w godz. 11–24."
              submitLabel="Poproś o wycenę"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
