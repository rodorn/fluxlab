import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OPIS_STRONY } from "@/lib/podpowiedzi-formularza";
import LandingForm from "@/components/LandingForm";
import KreatorStrony from "@/components/KreatorStrony";
import { STRONY_BRANZOWE, hrefBranzy } from "@/lib/strony-branzowe";

const wspolneFaq = [
  {
    q: "Ile kosztuje i ile trwa?",
    a: "Strona do 5 podstron kosztuje 1 050 zł netto i jest gotowa w 2 dni od rozmowy i dostarczenia materiałów (logo, zdjęcia, dane firmy). Hosting jest w cenie, domenę kupujesz na siebie. Cena jest stała.",
  },
  {
    q: "Jak płacę?",
    a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
  },
];

const kroki = [
  [
    "Piszesz, czym się zajmujesz",
    "Formularz niżej zajmuje minutę. Wystarczy nazwa firmy i adres obecnej strony albo wizytówki Google.",
  ],
  [
    "Dostajesz projekt",
    "Odpisujemy tego samego dnia, codziennie w godz. 11–24. Teksty i zdjęcia przygotowujemy my.",
  ],
  [
    "Strona działa w 2 dni",
    "Poprawki wprowadzamy przed odbiorem. Formularz przychodzi na Twojego maila.",
  ],
];

const slowa = (x: (typeof STRONY_BRANZOWE)[number]) =>
  new Set(
    [x.dla, x.wstep, ...x.musi.flat(), ...x.faq.map((f) => f.q + " " + f.a)]
      .join(" ")
      .toLowerCase()
      .match(/\p{L}{6,}/gu)
      ?.map((w) => w.slice(0, 6)) ?? [],
  );

const czestosc = new Map<string, number>();
const SLOWA = new Map(STRONY_BRANZOWE.map((x) => [x.slug, slowa(x)]));
for (const z of SLOWA.values())
  for (const w of z) czestosc.set(w, (czestosc.get(w) ?? 0) + 1);

const pokrewne = (slug: string) => {
  const moje = SLOWA.get(slug)!;
  return STRONY_BRANZOWE.filter(
    (x) => x.slug !== slug && x.slug !== "malej-firmy",
  )
    .map((x) => {
      let w = 0;
      for (const s of SLOWA.get(x.slug)!)
        if (moje.has(s)) w += 1 / Math.log(1 + czestosc.get(s)!);
      return { x, w };
    })
    .sort((a, b) => b.w - a.w)
    .slice(0, 8)
    .map((a) => a.x);
};

const daj = (slug: string) => {
  const s = STRONY_BRANZOWE.find((x) => x.slug === slug);
  if (!s) throw new Error(slug);
  return s;
};

export function metadataBranzy(slug: string): Metadata {
  const s = daj(slug);
  return {
    title: s.tytul,
    description: s.opis,
    alternates: { canonical: hrefBranzy(slug) },
    openGraph: {
      title: s.tytul,
      description: s.opis,
      locale: "pl_PL",
      type: "website",
      images: [
        `/og?t=${encodeURIComponent(`Strona internetowa dla ${s.dla}`)}`,
      ],
    },
  };
}

export default function StronaBranzowa({ slug }: { slug: string }) {
  const s = daj(slug);
  const href = hrefBranzy(slug);
  const faq = [...s.faq, ...wspolneFaq];
  const inne = pokrewne(slug);
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={href}
          items={[
            { label: "Strony WWW", href: "/strony-www" },
            { label: `Strona dla ${s.dla}` },
          ]}
        />

        <section className="container-wide pt-6 pb-10 md:pb-14">
          <div className="max-w-3xl">
            <p className="section-label">{s.krotko}: strona w 2 dni</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              Strona internetowa dla {s.dla} za 1 050 zł netto
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              {s.wstep}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#kontakt" className="btn-primary text-center">
                Zapytaj o termin
              </a>
              <a href="#kreator" className="btn-secondary text-center">
                Zobacz podgląd swojej strony
              </a>
            </div>
          </div>
        </section>

        <section
          id="kreator"
          className="container-wide scroll-mt-24 pb-14 md:pb-20"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="h2-sekcji text-balance">
              Wpisz nazwę swojej firmy i zobacz stronę
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Podgląd powstaje od razu i nic nie kosztuje.
            </p>
          </div>
          <div className="mt-6">
            <KreatorStrony przyklady={s.przyklady} />
          </div>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <h2 className="h2-sekcji text-balance">
            Co musi mieć strona {s.dla}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {s.musi.map(([t, o]) => (
              <div
                key={t}
                className="rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-700 dark:bg-gray-900/40"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {t}
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{o}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-accent/50 bg-accent/5 p-6 dark:bg-accent/10">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Strona do 5 podstron
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">
                1&nbsp;050&nbsp;zł
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Netto, gotowa w 2 dni. Teksty, zdjęcia, formularz i hosting w
                cenie.
              </p>
            </div>
            <Link
              href="/landing-page-na-zamowienie"
              className="group rounded-2xl border border-gray-200 bg-white/60 p-6 transition-colors hover:border-accent dark:border-gray-700 dark:bg-gray-900/40"
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Jedna podstrona
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                od 490&nbsp;zł
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Landing pod jedną usługę albo reklamę.{" "}
                <span className="font-semibold text-accent group-hover:underline">
                  Zobacz →
                </span>
              </p>
            </Link>
            <Link
              href="/realizacje"
              className="group rounded-2xl border border-gray-200 bg-white/60 p-6 transition-colors hover:border-accent dark:border-gray-700 dark:bg-gray-900/40"
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Realizacja: FINREAL
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">45 → 97</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                punktów w audycie technicznym po przebudowie strony.{" "}
                <span className="font-semibold text-accent group-hover:underline">
                  Zobacz →
                </span>
              </p>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Prowadzisz jednoosobową działalność?{" "}
            <Link
              href="/strona-internetowa-dla-jednoosobowej-dzialalnosci"
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              Policz, ile strona kosztuje Cię po VAT, PIT i składce
            </Link>
          </p>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Masz już stronę?{" "}
            <Link
              href="/opieka-nad-strona"
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              Opieka nad stroną od 300&nbsp;zł miesięcznie
            </Link>{" "}
            albo{" "}
            <Link
              href="/naprawa-wordpress"
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              naprawa WordPressa od 150&nbsp;zł
            </Link>
            .
          </p>

          <h2 className="h2-sekcji mt-14">Jak to wygląda</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {kroki.map(([t, o], i) => (
              <li
                key={t}
                className="rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-700 dark:bg-gray-900/40"
              >
                <p className="text-sm font-bold text-accent">Krok {i + 1}</p>
                <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                  {t}
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{o}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania</h2>
            <dl className="mt-6 space-y-6">
              {faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-400">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-sm font-semibold text-gray-900 dark:text-white">
              Strony dla podobnych branż
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {inne.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={hrefBranzy(x.slug)}
                    className="inline-block rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                  >
                    {x.krotko}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/strony-www#branze"
                  className="inline-block px-3 py-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Wszystkie branże ({STRONY_BRANZOWE.length}) →
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-20 container-wide pb-20">
          <LandingForm
            formId={`strona_${slug}`}
            opis={OPIS_STRONY}
            heading={`Zamów stronę dla ${s.dla}`}
            intro="Odpiszemy z projektem i terminem, codziennie w godz. 11–24."
            submitLabel="Wyślij i sprawdź termin"
          />
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Strona internetowa dla ${s.dla}`,
            serviceType: "Tworzenie stron internetowych",
            url: `https://fluxlab.pl${href}`,
            description: s.opis,
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            offers: {
              "@type": "Offer",
              price: "1050",
              priceCurrency: "PLN",
              priceSpecification: {
                "@type": "PriceSpecification",
                price: "1050",
                priceCurrency: "PLN",
                valueAddedTaxIncluded: false,
              },
            },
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
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <Footer />
    </>
  );
}
