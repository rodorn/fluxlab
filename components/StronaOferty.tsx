import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { OPIS_STRONY } from "@/lib/podpowiedzi-formularza";
import LandingForm from "@/components/LandingForm";
import KreatorStrony from "@/components/KreatorStrony";
import FormularzKrotki from "@/components/FormularzKrotki";

type Karta = { t: string; liczba: string; o: string; href?: string };

export type Oferta = {
  href: string;
  okruszek: string;
  etykieta: string;
  h1: string;
  wstep: string;
  opis: string;
  usluga: string;
  cena: string;
  karty: [Karta, Karta];
  wCenie: [string, string][];
  kroki?: [string, string][];
  faq: { q: string; a: string }[];
  form: {
    id: string;
    heading: string;
    intro: string;
    pole?: { etykieta: string; placeholder: string };
  };
};

const KARTA =
  "rounded-2xl border border-gray-200 bg-white/60 p-6 dark:border-gray-700 dark:bg-gray-900/40";
const POLE =
  "rounded-xl border border-gray-200 bg-white/60 p-5 dark:border-gray-700 dark:bg-gray-900/40";

export default function StronaOferty({
  o,
  children,
  formularzGora = true,
}: {
  o: Oferta;
  formularzGora?: boolean;
  children?: React.ReactNode;
}) {
  const [pierwsza, druga] = o.karty;
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href={o.href}
          items={[
            { label: "Strony WWW", href: "/strony-www" },
            { label: o.okruszek },
          ]}
        />

        <section className="container-wide pt-6 pb-14 md:pb-20">
          <div className="max-w-3xl">
            <p className="section-label">{o.etykieta}</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance">
              {o.h1}
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              {o.wstep}
            </p>
            {formularzGora ? (
              <div className="max-w-xl">
                <FormularzKrotki
                  formId={`${o.form.id}_gora`}
                  zawsze
                  bezTelefonu
                  naglowek={`${o.cena === "490" ? "Od 490 zł" : "Od 1 050 zł"} netto, gotowa w 2 dni robocze`}
                  opisPlaceholder="Czym zajmuje się firma?"
                  przycisk="Wyślij, odpiszemy z ceną i terminem"
                />
                <p className="mt-3 text-center text-xs text-gray-600 dark:text-gray-400">
                  2 dni liczymy od rozmowy i dostarczenia materiałów: logo,
                  zdjęć i danych firmy.
                </p>
                <p className="mt-2 text-center text-sm">
                  <a
                    href="#kreator"
                    className="text-accent underline underline-offset-2"
                  >
                    Najpierw zobacz podgląd swojej strony
                  </a>
                </p>
              </div>
            ) : (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#kontakt" className="btn-primary text-center">
                  Zapytaj o termin
                </a>
                <a href="#kreator" className="btn-secondary text-center">
                  Zobacz podgląd swojej strony
                </a>
              </div>
            )}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-accent/50 bg-accent/5 p-6 dark:bg-accent/10">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {pierwsza.t}
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">
                {pierwsza.liczba}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {pierwsza.o}
              </p>
            </div>
            {druga.href ? (
              <Link
                href={druga.href}
                className={`group ${KARTA} transition-colors hover:border-accent`}
              >
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {druga.t}
                </p>
                <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                  {druga.liczba}
                </p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {druga.o}{" "}
                  <span className="font-semibold text-accent group-hover:underline">
                    Zobacz →
                  </span>
                </p>
              </Link>
            ) : (
              <div className={KARTA}>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {druga.t}
                </p>
                <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                  {druga.liczba}
                </p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {druga.o}
                </p>
              </div>
            )}
            <Link
              href="/realizacje"
              className={`group ${KARTA} transition-colors hover:border-accent`}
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
        </section>

        {children}

        <section className="container-wide pb-14 md:pb-20">
          <h2 className="h2-sekcji">Co jest w cenie</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {o.wCenie.map(([t, opis]) => (
              <div key={t} className={POLE}>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {t}
                </h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{opis}</p>
              </div>
            ))}
          </div>

          {o.kroki && (
            <>
              <h2 className="h2-sekcji mt-14">Jak to wygląda</h2>
              <ol className="mt-6 grid gap-5 md:grid-cols-3">
                {o.kroki.map(([t, opis], i) => (
                  <li key={t} className={POLE}>
                    <p className="text-sm font-bold text-accent">
                      Krok {i + 1}
                    </p>
                    <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {t}
                    </h3>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">
                      {opis}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>

        <section
          id="kreator"
          className="container-wide scroll-mt-24 pb-14 md:pb-20"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="h2-sekcji text-balance">
              Wpisz nazwę firmy i zobacz swoją stronę
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Podgląd powstaje od razu i nic nie kosztuje.
            </p>
          </div>
          <div className="mt-6">
            <KreatorStrony landing={o.cena === "490"} />
          </div>
        </section>

        <section className="container-wide pb-14 md:pb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania</h2>
            <dl className="mt-6 space-y-6">
              {o.faq.map((f) => (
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
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-20 container-wide pb-20">
          <LandingForm
            formId={o.form.id}
            heading={o.form.heading}
            intro={o.form.intro}
            pole={o.form.pole}
            opis={OPIS_STRONY}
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
            name: o.usluga,
            serviceType: o.usluga,
            url: `https://fluxlab.pl${o.href}`,
            description: o.opis,
            provider: { "@id": "https://fluxlab.pl/#organization" },
            areaServed: { "@type": "Country", name: "Polska" },
            offers: {
              "@type": "Offer",
              price: o.cena,
              priceCurrency: "PLN",
              priceSpecification: {
                "@type": "PriceSpecification",
                price: o.cena,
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
            mainEntity: o.faq.map((f) => ({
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
