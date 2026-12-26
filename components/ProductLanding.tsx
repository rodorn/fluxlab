import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import LandingForm from "@/components/LandingForm";
import FormularzKrotki from "@/components/FormularzKrotki";
import StartZa1Zl from "@/components/StartZa1Zl";
import RelatedProducts from "@/components/RelatedProducts";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import { cenaWejscia } from "@/lib/products";
import { kotwica } from "@/lib/kotwica";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";
import FaqOtwieracz from "@/components/FaqOtwieracz";
import KupOnline from "@/components/KupOnline";
import DlaZakupow from "@/components/DlaZakupow";
import KtoICzego from "@/components/KtoICzego";
import { OFERTA, brutto, etykietaKup, poZaplacie, zlGr } from "@/lib/sprzedaz";
import { zl } from "@/lib/wycena";

export interface Tier {
  name: string;
  price: string;
  desc: string;
  features: string[];
  featured?: boolean;
  /** Opłata miesięczna pokazana osobno pod ceną jednorazową. */
  monthly?: string;
  /** Cena przed promocją, pokazana jako przekreślona. */
  oldPrice?: string;
  /** Plakietka nad nazwą, np. „Faza beta”. */
  badge?: string;
  /** Dokąd prowadzi przycisk, domyślnie do formularza na dole. */
  href?: string;
  cta?: string;
  /** Klucz z `OFERTA`: przycisk płatności online obok „Zamawiam”. */
  kup?: string;
}

type Pytanie = { q: string; a: string; linki?: LinkWTekscie[] };
type Zasada = { tytul: string; a: string; linki?: LinkWTekscie[] };

export interface ProductLandingProps {
  /** Krótki formularz w hero widoczny dla każdego, nie tylko dla wejść z reklamy. */
  krotkiZawsze?: { naglowek: string; opis: string; przycisk: string; kanal?: boolean; bezTelefonu?: boolean };
  /** Formularz „oddzwońcie”: jedno pole Telefon i nieobowiązkowy wybór. */
  krotkiTelefon?: { naglowek: string; przycisk: string; pytanie: string; opcje: string[] };
  /** H1 tylko dla ruchu z reklam (organiczny dostaje `h1`). */
  h1Reklama?: string;
  /** Ceny widoczne w pierwszym ekranie tylko dla reklam, z przyciskiem do formularza. */
  cenyReklama?: { nazwa: string; cena: string }[];
  ctaReklama?: string;
  /** Własny tekst punktu „Harmonogram i odbiór” w bloku dla księgowości. */
  harmonogram?: string;
  slug: string;
  /** Darmowe narzedzie renderowane tuz pod naglowkiem, przed opisem zakresu.
      Odwiedzajacy dostaje dzialajacy wynik, zanim zacznie czytac oferte. */
  tool?: ReactNode;
  /** Własny tekst ceny w nagłówku zamiast wyliczonego „Od X zł netto”. */
  cena?: string;
  breadcrumb: string;
  /** Nieużywane: etykieta nad h1 wynika z `typ`. Zostaje dla zgodności wywołań. */
  eyebrow?: string;
  /** Rodzaj strony: etykieta „Narzędzie” albo „Usługa”. Domyślnie z obecności `tool`. */
  typ?: "narzedzie" | "usluga";
  h1: string;
  lead: string;
  /** Krótki odnośnik pod opisem w nagłówku, widoczny bez rozwijania sekcji. */
  podLeadem?: ReactNode;
  /** Telefon: pierwszy ekran bez długiego leada i odnośników pod nim (tytuł, cena, przycisk). */
  krotkiPierwszyEkranTel?: boolean;
  /** Krótkie punkty pod leadem, widoczne także dla wejść z reklamy. */
  punktyHero?: string[];
  /** Bez krótkiego formularza w hero: wejście z reklamy zaczyna od narzędzia. */
  bezKrotkiego?: boolean;
  /** Link tekstowy pod krótkim formularzem (np. do podglądu produktu). */
  linkPodFormularzem?: { href: string; tekst: string };
  ctaLabel: string;
  ctaNote?: string;
  ctaZamow?: string;
  /** Druga ścieżka tylko dla ruchu z reklam: płatność Stripe z okresem próbnym. */
  start1zl?: boolean;
  bezPrzyciskowHero?: boolean;
  checks: { title: string; desc: ReactNode }[];
  /** Zdania z odnosnikiem do pokrewnej strony, wstawiane pod opisem zakresu. */
  powiazane?: { przed: string; kotwica: string; href: string; po: string }[];
  pricing: Tier[];
  /** Najwyżej 4 pytania; pozycja z `tytul` zamiast `q` trafia do „Jak to działa”. */
  faq: (Pytanie | Zasada)[];
  formId: string;
  /** Dodatkowy blok pod formularzem, na przykład płatny wariant narzędzia. */
  poFormularzu?: ReactNode;
  /** Blok pod nagłówkiem, przed korzyściami i ceną, np. przykład wyniku usługi. */
  podNaglowkiem?: ReactNode;
  /** Linijka pod kartami cennika, na przykład odnośnik do pełnego cennika produktu. */
  poCenniku?: ReactNode;
  /** Narzędzie tuż pod pierwszym ekranem także na stronie usługi. */
  narzedzieWyzej?: boolean;
  bezNazwyNarzedzia?: boolean;
  /** Formularz kontaktowy zaraz po cenniku, przed sekcjami o zakupie, pytaniami i powiązanymi. */
  formularzWyzej?: boolean;
  formHeading: string;
  formIntro: string;
  submitLabel: string;
  microCopy: string;
  /** Dodatkowe pole formularza, np. liczba pism miesięcznie. */
  poleFormularza?: { etykieta: string; placeholder: string };
  /** Pole adresu w pierwszym ekranie, uruchamia narzędzie strony. */
  poleHero?: ReactNode;
  opisFormularza?: { podpowiedzi: string[]; placeholder: string };
  /** Domyślna forma kontaktu w formularzu. */
  serviceName: string;
  serviceDesc: string;
  serviceType: string;
}

/**
 * Poziom cennika zamieniony na `Offer` w schema.org.
 *
 * Wczesniej bylo tu `t.price.replace(/\D/g, "")`, czyli sklejenie wszystkich
 * cyfr z napisu i podanie ich jako ceny stalej. To zglaszalo "od 490 zl" jako
 * cene 490 zl, abonament "99 zl/mc" jako jednorazowe 99 zl, udzial "25
 * procent" jako 25 zl, a dla poziomu opisanego samymi slowami dalo by pusty
 * napis w polu `price`, czyli znacznik nie do odczytania.
 */
function oferta(t: Tier) {
  const kwota = cenaWejscia(t.price);
  const podstawa = { "@type": "Offer", name: t.name };
  // Poziom bez kwoty w zlotowkach, na przyklad udzial procentowy: lepiej nie
  // podac ceny wcale, niz podac zmyslona.
  if (kwota === null || !/zł/.test(t.price)) return podstawa;

  const widelki = /\bod\b/.test(t.price);
  const miesiecznie = /\/\s?(mc|mies)|miesi/.test(t.price);
  return {
    ...podstawa,
    priceSpecification: {
      "@type": miesiecznie ? "UnitPriceSpecification" : "PriceSpecification",
      [widelki ? "minPrice" : "price"]: kwota,
      priceCurrency: "PLN",
      ...(miesiecznie
        ? {
            referenceQuantity: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "MON",
            },
          }
        : {}),
    },
  };
}

/** Najniższa cena z cennika jako jedno zdanie, np. „Od 1 490 zł netto”. */
function cenaOd(pricing: Tier[]): string | null {
  const kwoty = pricing
    .filter((t) => /zł/.test(t.price) && !/\/\s?(mc|mies)|miesi/.test(t.price))
    .map((t) => cenaWejscia(t.price))
    .filter((k): k is number => k !== null && k > 0);
  if (!kwoty.length) return null;
  return `Od ${String(Math.min(...kwoty)).replace(/\B(?=(\d{3})+$)/g, "\u00a0")} zł netto`;
}

/** Strony z własnym blokiem WebApplication w page.tsx. */
const WLASNA_WEBAPP = new Set(["audyt-strony", "audyt-sklepu", "analiza-lokalizacji", "wdrozenie-n8n-cena"]);

// Końcówka H1 szeryfową kursywą: część po ostatnim przecinku (do 4 słów),
// a bez niej dwa ostatnie słowa (w krótkim nagłówku jedno).
function zSzeryfem(h1: string) {
  const przecinek = h1.lastIndexOf(", ");
  const ogon = przecinek > 0 ? h1.slice(przecinek + 2) : "";
  const slowa = h1.split(" ");
  const podzial =
    ogon && ogon.split(" ").length <= 4
      ? przecinek + 2
      : h1.length - slowa.slice(slowa.length > 4 ? -2 : -1).join(" ").length;
  if (podzial <= 0) return h1;
  return (
    <>
      {h1.slice(0, podzial)}
      <span className="slowo-szeryf">{h1.slice(podzial)}</span>
    </>
  );
}

export default function ProductLanding(p: ProductLandingProps) {
  const typ = p.typ ?? (p.tool ? "narzedzie" : "usluga");
  const etykietaTypu = typ === "narzedzie" ? "Narzędzie" : "Usługa";
  const narzedzieNajpierw = Boolean(p.tool) && (typ === "narzedzie" || Boolean(p.narzedzieWyzej));
  const obok = p.pricing.length === 1 && Boolean(p.tool) && !narzedzieNajpierw;
  // Strona z płatnością online: Kup w nagłówku, w pierwszym ekranie, po FAQ i na końcu.
  const poziomyKup = p.pricing.filter((t) => t.kup && OFERTA[t.kup]);
  const kupId = poziomyKup[0]?.kup;
  // Cena głównej oferty (pierwszy poziom), nie najtańszego dodatku.
  const kupNetto = kupId ? OFERTA[kupId].netto : 0;
  const kupWiele = poziomyKup.length > 1;
  // „od” tylko wtedy, gdy główna oferta jest najtańsza w całym cenniku.
  const kupOd =
    kupWiele &&
    p.pricing.every((t) => {
      const k = cenaWejscia(t.price);
      return k === null || k === 0 || k >= kupNetto;
    });
  const kupEtykieta = kupId
    ? kupWiele
      ? `Kup ${kupOd ? "od" : "za"} ${zl(kupNetto)}${OFERTA[kupId].miesiecznie ? "/mies." : ""} netto`
      : etykietaKup(kupId, OFERTA[kupId])
    : "";
  // `wprost`: przycisk płatności z polem e-mail (tylko jedna oferta); inaczej
  // przycisk przewija do cennika, gdzie klient wybiera i płaci.
  const przyciskKup = (klasa = "btn-primary", wprost = false) =>
    kupId &&
    (wprost && !kupWiele ? (
      <KupOnline id={kupId} className={klasa} />
    ) : (
      <a href="#cennik" className={klasa}>
        {kupEtykieta}
      </a>
    ));
  // Faktura i przebieg po płatności są przy cenie i w bloku dla księgowości.
  const faq = p.faq.filter((f): f is Pytanie => "q" in f);
  const zasady = p.faq.filter((f): f is Zasada => "tytul" in f);
  const formularz = (
    <div id="zamow" className="mt-16 scroll-mt-20">
      <LandingForm
        formId={p.formId}
        heading={p.formHeading}
        intro={p.formIntro}
        submitLabel={p.submitLabel}
        microCopy={p.microCopy}
        pole={p.poleFormularza}
        opis={p.opisFormularza}
      />
      {p.poFormularzu && <div className="mt-8">{p.poFormularzu}</div>}
    </div>
  );
  const narzedzie = p.tool && (
    <div
      id="narzedzie"
      className={`scroll-mt-24 [&>*]:!mx-0 [&>*]:!max-w-none ${obok ? "min-w-0" : "mt-6 md:mt-12"}`}
    >
      {!p.bezNazwyNarzedzia && (
        <NazwaNarzedzia href={`/${p.slug}`} dane={typ === "narzedzie" && !WLASNA_WEBAPP.has(p.slug)} />
      )}
      {p.tool}
    </div>
  );
  return (
    <>
      <Header kup={kupId ? `Kup ${kupOd ? "od" : "za"} ${zl(kupNetto)}${OFERTA[kupId].miesiecznie ? "/mies." : ""}` : undefined} />
      <main>
        <Breadcrumbs items={[{ label: p.breadcrumb }]} href={`/${p.slug}`} />

        <section className="container-wide pt-6 pb-14">
          <div className="mx-auto max-w-3xl text-center">
            <p data-poza-reklama="" className="section-label mb-3">{etykietaTypu}</p>
            <h1 className="h1-strony [html[data-reklama]_&]:!text-[2rem] [html[data-reklama]_&]:!leading-[1.1]" style={{ viewTransitionName: "vt-cel" }}>
              {p.h1Reklama ? (
                <>
                  <span className="[html[data-reklama]_&]:hidden">{zSzeryfem(p.h1)}</span>
                  <span className="hidden [html[data-reklama]_&]:inline">{zSzeryfem(p.h1Reklama)}</span>
                </>
              ) : (
                zSzeryfem(p.h1)
              )}
            </h1>
            <p {...(p.cenyReklama ? { "data-poza-reklama": "" } : {})} className={`mt-5 text-lg text-gray-600 dark:text-gray-300 [html[data-reklama]_&]:mt-3 [html[data-reklama]_&]:text-base [html[data-reklama]_&]:leading-snug${p.krotkiPierwszyEkranTel ? " max-md:hidden" : ""}`}>
              {p.lead}
            </p>
            {p.punktyHero && (
              <ul className="mx-auto mt-3 flex max-w-xl flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
                {p.punktyHero.map((x) => (
                  <li key={x} className="flex items-center gap-1.5">
                    <span aria-hidden className="text-accent">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            )}
            {p.podLeadem && (
              <p data-poza-reklama="" className={`mt-3 text-sm text-gray-600 dark:text-gray-300${p.krotkiPierwszyEkranTel ? " max-md:hidden" : ""}`}>{p.podLeadem}</p>
            )}
            {p.poleHero}
            {(p.cena ?? cenaOd(p.pricing)) && (
              <p
                {...(p.start1zl || p.cenyReklama ? { "data-poza-reklama": "" } : {})}
                className="mt-4 text-base font-semibold text-gray-900 dark:text-white"
              >
                {p.cena ?? cenaOd(p.pricing)}
              </p>
            )}
            {/* Na stronie narzędzia pierwszym krokiem jest narzędzie, na
                stronie usługi zamówienie, a narzędzie stoi pod cennikiem. */}
            {!p.bezPrzyciskowHero && (
            <div data-poza-reklama="" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {kupId && !narzedzieNajpierw ? (
                <div className="max-w-sm">{przyciskKup("btn-primary w-full text-center")}</div>
              ) : (
                <a href={narzedzieNajpierw ? "#narzedzie" : "#zamow"} className="btn-primary">
                  {narzedzieNajpierw ? p.ctaLabel : p.ctaZamow ?? "Napisz do nas"}
                </a>
              )}
              {kupId && !narzedzieNajpierw && !p.tool && (
                <a href="#zamow" className="text-sm font-semibold text-accent hover:underline">
                  {p.ctaZamow ?? "Napisz do nas"} ↓
                </a>
              )}
              {p.tool && (
                <a
                  href={narzedzieNajpierw ? "#zamow" : "#narzedzie"}
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  {narzedzieNajpierw ? p.ctaZamow ?? "Napisz do nas" : p.ctaLabel} ↓
                </a>
              )}
            </div>
            )}
            {p.cenyReklama && (
              <div data-tylko-reklama="">
                <div className="mx-auto mt-3 grid max-w-xl grid-cols-3 gap-2 text-center">
                  {p.cenyReklama.map((c) => (
                    <div key={c.nazwa} className="rounded-xl border border-gray-200 bg-white/70 px-1.5 py-1.5 dark:border-gray-700 dark:bg-gray-900/50">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{c.cena}</p>
                      <p className="text-xs leading-tight text-gray-700 dark:text-gray-300">{c.nazwa}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {p.ctaReklama && (
              <div data-tylko-reklama="" className="mt-3">
                <a href={`#krotki-krotki_${p.formId}`} className="btn-primary btn-lg w-full max-w-xl">
                  {p.ctaReklama}
                </a>
              </div>
            )}
            {!p.bezKrotkiego && !(kupId && !p.krotkiZawsze && !p.krotkiTelefon) && (
            <FormularzKrotki
              formId={`krotki_${p.formId}`}
              {...(p.krotkiTelefon
                ? {
                    zawsze: false,
                    naglowek: p.krotkiTelefon.naglowek,
                    przycisk: p.krotkiTelefon.przycisk,
                    telefon: { pytanie: p.krotkiTelefon.pytanie, opcje: p.krotkiTelefon.opcje },
                  }
                : p.krotkiZawsze
                  ? {
                      zawsze: true,
                      naglowek: p.krotkiZawsze.naglowek,
                      opisPlaceholder: p.krotkiZawsze.opis,
                      przycisk: p.krotkiZawsze.przycisk,
                      kanal: p.krotkiZawsze.kanal,
                      bezTelefonu: p.krotkiZawsze.bezTelefonu,
                      opisOpcjonalny: p.krotkiZawsze.kanal,
                    }
                  : {})}
              opcjeOpisu={p.krotkiZawsze?.kanal ? undefined : p.opisFormularza?.podpowiedzi}
            />
            )}
            {p.krotkiTelefon && p.krotkiZawsze && (
              <div data-poza-reklama="">
                <FormularzKrotki
                  formId={`krotki_mail_${p.formId}`}
                  zawsze
                  naglowek={p.krotkiZawsze.naglowek}
                  opisPlaceholder={p.krotkiZawsze.opis}
                  przycisk={p.krotkiZawsze.przycisk}
                  kanal={p.krotkiZawsze.kanal}
                  bezTelefonu={p.krotkiZawsze.bezTelefonu}
                  opisOpcjonalny={p.krotkiZawsze.kanal}
                />
              </div>
            )}
            {p.krotkiTelefon && (
              <div data-tylko-reklama="" className="mt-3">
                <a
                  href="tel:+48665466565"
                  data-cta="telefon_start_1zl"
                  className="btn-secondary w-full max-w-xl"
                >
                  Telefon 665 466 565
                </a>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  Gdy nie odbieramy, oddzwonimy. Najszybciej przez formularz wyżej.
                </p>
              </div>
            )}
            {p.linkPodFormularzem && (
              <p className="mt-3 text-sm">
                <a href={p.linkPodFormularzem.href} className="font-semibold text-accent underline underline-offset-2">
                  {p.linkPodFormularzem.tekst}
                </a>
              </p>
            )}
          </div>

          {narzedzieNajpierw && narzedzie}
          {p.podNaglowkiem}

          {p.start1zl && (
            <div data-tylko-reklama="">
              <StartZa1Zl />
            </div>
          )}

          {kupId && poziomyKup[0].features.length > 0 && (
            <section aria-labelledby="co-zyskujesz" className="max-md:hidden mx-auto mt-16 max-w-4xl">
              <h2 id="co-zyskujesz" className="h2-sekcji text-center">
                Co zyskujesz
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {poziomyKup[0].features.slice(0, 3).map((f) => (
                  <div
                    key={f}
                    className="rounded-2xl border border-gray-200/80 bg-white/60 p-5 text-sm leading-snug text-gray-800 dark:border-gray-800/80 dark:bg-gray-900/40 dark:text-gray-200"
                  >
                    <span aria-hidden className="mb-2 block text-accent">✓</span>
                    {f}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-center text-sm text-gray-700 dark:text-gray-300">
                <b className="text-2xl text-gray-900 dark:text-white">{zl(kupNetto)}</b>{" "}
                netto, {zlGr(brutto(kupNetto))} z VAT 23%. {poZaplacie(kupId, OFERTA[kupId])}
              </p>
            </section>
          )}

          <div id="cennik" {...(kupId ? { "data-pasek": kupEtykieta } : {})} className="mt-16 scroll-mt-20">
            <h2 className="h2-sekcji text-center">{p.pricing.length === 1 ? "Cena" : "Cennik"}</h2>
            <div
              className={`mt-8 grid gap-6 ${obok ? "lg:grid-cols-[24rem_minmax(0,1fr)] lg:items-start" : p.pricing.length === 1 ? "mx-auto max-w-md" : "md:grid-cols-2"} ${p.pricing.length === 3 ? "lg:grid-cols-3" : ""}`}
            >
              {p.pricing.map((t) => (
                <div
                  key={t.name}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    t.featured
                      ? "border-accent/60 bg-white/80 dark:bg-gray-900/60"
                      : "border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40"
                  }`}
                >
                  {/* Miejsce na plakietkę we wszystkich kartach, żeby ceny stały w jednej linii. */}
                  {p.pricing.some((x) => x.badge) && (
                    <div className="h-7">
                      {t.badge && (
                        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                          {t.badge}
                        </span>
                      )}
                    </div>
                  )}
                  <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {t.name}
                  </h3>
                  <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                    {t.oldPrice && (
                      <s className="mr-3 text-xl font-semibold text-gray-500 dark:text-gray-400">
                        {t.oldPrice}
                      </s>
                    )}
                    {t.price}
                  </p>
                  {t.monthly && (
                    <>
                      <p className="mt-1 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                        wdrożenie jednorazowo
                      </p>
                      <p className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                        + {t.monthly}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                        abonament
                      </p>
                    </>
                  )}
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {t.desc}
                  </p>
                  <ul className="mt-4 space-y-2 flex-1">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <svg
                          className="mt-0.5 flex-shrink-0 text-accent"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2.5 7l3 3 6-6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                  {t.kup ? (
                    <div className="mt-6 flex flex-col gap-2">
                      <KupOnline id={t.kup} className="btn-primary w-full text-center" />
                      <a
                        href={`mailto:pawel@fluxlab.pl?subject=${encodeURIComponent(`Pytanie o ${OFERTA[t.kup].nazwa}`)}`}
                        className="btn-secondary w-full text-center"
                      >
                        Najpierw zapytaj mailem
                      </a>
                    </div>
                  ) : (
                    <a
                      href={t.href ?? (p.tool && t.price === "0 zł" ? "#narzedzie" : "#zamow")}
                      className="btn-primary mt-6 w-full text-center"
                    >
                      {t.cta ?? (p.tool && t.price === "0 zł" ? "Skorzystaj za darmo" : "Zamawiam")}
                    </a>
                  )}
                </div>
              ))}
              {obok && narzedzie}
            </div>
            {p.poCenniku && (
              <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                {p.poCenniku}
              </div>
            )}
          </div>

          {!narzedzieNajpierw && !obok && narzedzie}

          <details className="mt-16 mx-auto max-w-3xl group">
            <summary className="cursor-pointer list-none text-center [&::-webkit-details-marker]:hidden">
              <h2 className="h2-sekcji inline">Jak to działa</h2>
              <span className="ml-3 text-sm font-semibold text-accent group-open:hidden">Rozwiń</span>
            </summary>
          <div className="sierota-md-2 mt-6 grid gap-6 md:grid-cols-2 mx-auto max-w-3xl">
            {[...p.checks, ...zasady.map((z) => ({ title: z.tytul, desc: zLinkami(z.a, z.linki) }))].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40 p-6"
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          {p.powiazane && (
            <div className="mt-8 mx-auto max-w-3xl">
              <h2 className="h2-sekcji">Powiązane</h2>
              <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {p.powiazane.map((z) => (
                <p key={z.href}>
                  {z.przed}{" "}
                  <Link
                    href={z.href}
                    className="font-medium text-accent underline underline-offset-2"
                  >
                    {z.kotwica}
                  </Link>
                  {z.po}
                </p>
              ))}
              </div>
            </div>
          )}
          </details>

          {p.formularzWyzej && formularz}

          <DlaZakupow className="mt-16" harmonogram={p.harmonogram} kup={kupId} />
          <KtoICzego className="mt-6" />

          <div className="mt-16 mx-auto max-w-3xl">
            <h2 className="h2-sekcji text-center">Pytania i odpowiedzi</h2>
            <div className="mt-6 space-y-4">
              {faq.map((item) => (
                <details
                  key={item.q}
                  id={kotwica(item.q)}
                  className="scroll-mt-20 group rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-gray-900/40"
                >
                  <summary className="cursor-pointer p-5 text-sm font-semibold text-gray-900 dark:text-white select-none list-none [&::-webkit-details-marker]:hidden">
                    {item.q}
                  </summary>
                  <div className="px-5 pb-5 text-sm text-gray-600 dark:text-gray-400">
                    {zLinkami(item.a, item.linki)}
                  </div>
                </details>
              ))}
            </div>
            <FaqOtwieracz />
            {kupId && (
              <div className="mx-auto mt-8 max-w-sm">{przyciskKup("btn-primary w-full text-center")}</div>
            )}
          </div>

          <RelatedProducts slug={p.slug} />

          {!p.formularzWyzej && formularz}

          {kupId && (
            <section aria-label="Kup online" className="mx-auto mt-16 max-w-md text-center">
              <h2 className="h2-sekcji">Gotowe na zakup?</h2>
              <div className="mt-6">{przyciskKup("btn-primary btn-lg w-full text-center", true)}</div>
            </section>
          )}
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: p.serviceName,
            description: p.serviceDesc,
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            serviceType: p.serviceType,
            url: `https://fluxlab.pl/${p.slug}`,
            offers: p.pricing.map(oferta),
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              url: `https://fluxlab.pl/${p.slug}#${kotwica(f.q)}`,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <Footer bezCta={Boolean(kupId)} />
    </>
  );
}
