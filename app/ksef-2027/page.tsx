import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import LandingForm from "@/components/LandingForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import { kotwica } from "@/lib/kotwica";
import ListaKsef2027 from "@/components/ListaKsef2027";
import WiadomoscKsefDlaKlientow from "@/components/WiadomoscKsefDlaKlientow";
import RamkaKsefDoWstawienia from "@/components/RamkaKsefDoWstawienia";
import CtaNadNarzedziem from "@/components/CtaNadNarzedziem";
import NazwaNarzedzia from "@/components/NazwaNarzedzia";
import NarzedziaKsef from "@/components/NarzedziaKsef";

export const metadata: Metadata = {
  title: "KSeF od 1 stycznia 2027: lista kontrolna dla firm | Fluxlab",
  description:
    "1 stycznia 2027 kończą się przepisy przejściowe KSeF: znika limit 10 tys. zł, faktury z kas wchodzą do KSeF, a przelew ma zawierać numer KSeF.",
  alternates: { canonical: "/ksef-2027" },
  openGraph: {
    title: "KSeF od 1 stycznia 2027: co musisz mieć domknięte",
    images: [
      "/og?t=KSeF%20od%201%20stycznia%202027%3A%20co%20musisz%20mie%C4%87%20domkni%C4%99te",
    ],
    description:
      "Darmowa lista kontrolna na koniec przepisów przejściowych KSeF. Na końcu wykaz braków gotowy do wysłania księgowej, bez rejestracji.",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/ksef-2027/opengraph-image"],
  },
};

const faq = [
  {
    q: "Co się zmienia w KSeF 1 stycznia 2027?",
    a: "Kończą się wszystkie przepisy przejściowe: znika limit na faktury poza KSeF, faktury z kas wchodzą do KSeF, a przelew między czynnymi podatnikami VAT ma zawierać numer KSeF.",
  },
  {
    q: "Czy kary za fakturę poza KSeF zaczną obowiązywać w 2027?",
    a: "Nie, kary przesunięto na 1 stycznia 2028. Zmianę wprowadza ustawa z 6 listopada 2026 (Dz.U. 2026 poz. 1745), która wchodzi w życie 31 grudnia 2026. Sam obowiązek wystawiania faktur w KSeF nie jest przesunięty.",
  },
  {
    q: "Czy tokeny KSeF wygasają z końcem 2026 roku?",
    a: "Nie. Rozporządzenie z 21 grudnia 2026 r. (Dz.U. 2026 poz. 1771) przedłużyło je: token wygenerowany przed 2027 rokiem działa do 30 listopada 2027 r., a nowe tokeny są ważne do 365 dni. Certyfikat KSeF i tak przyda się jako zapas.",
  },
  {
    q: "Czy po przejściu na KSeF trzeba zmienić numerację faktur?",
    a: "Nie, numer nadajesz jak dotąd. KSeF odrzuca jednak duplikat numeru z ostatnich 10 lat, więc numeracja bez roku w numerze (1, 2, 3) w drugim roku zacznie dawać odrzucenia.",
  },
];

export default function Ksef2027Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs
          href="/ksef-2027"
          items={[
            { label: "Narzędzia", href: "/narzedzia" },
            { label: "KSeF od 1 stycznia 2027" },
          ]}
        />
        <section className="container-wide pb-14 md:pb-20 pt-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-3">Narzędzie</p>
            <h1 className="h1-strony">
              KSeF od 1 stycznia 2027: co musisz mieć domknięte
            </h1>
            <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
              1 stycznia 2027 każda faktura dla firmy przechodzi przez KSeF, a
              przelew zawiera jej{" "}
              <Link href="/numer-ksef" className="text-accent hover:underline">
                numer KSeF
              </Link>
              . Siedem pytań pokazuje, co zostało do zrobienia, a na końcu
              dostajesz wykaz braków dla księgowej.
            </p>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Czy kary za fakturę poza KSeF zaczną działać w 2027? Nie, kary
              przesunięto na 1 stycznia 2028, obowiązek zostaje (stan na
              26.12.2026).
            </p>
          </div>

          <div className="mt-10">
            <CtaNadNarzedziem miejsce="ksef2027" />
          </div>
          <div className="max-w-4xl mx-auto">
            <NazwaNarzedzia href="/ksef-2027" />
            <ListaKsef2027 naglowek={false} />
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <NarzedziaKsef />
          </div>

          <div id="kontakt" className="mt-14 scroll-mt-20">
            <LandingForm
              formId="ksef_2027_wycena"
              heading="Chcesz, żebyśmy zrobili to za Ciebie?"
              intro="Odbiór faktur z KSeF do Twojego systemu 1 900 zł netto, wystawianie i odbiór 3 900 zł. Odpiszemy z ceną i terminem, codziennie w godz. 11–24."
              submitLabel="Poproś o wycenę"
            />
          </div>

          <div className="mt-14 max-w-3xl mx-auto">
            <h2 className="h2-sekcji">Częste pytania o KSeF w 2027</h2>
            <dl className="mt-6 space-y-5">
              {faq.map((f) => (
                <div key={f.q} id={kotwica(f.q)} className="scroll-mt-20">
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {f.q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 max-w-3xl mx-auto rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-gray-50/60 dark:bg-gray-900/40 p-8">
            <h2 className="h2-sekcji">
              Kiedy faktury powstają poza programem księgowym
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Jeżeli faktury powstają w sklepie albo w CRM i ktoś przenosi je
              ręcznie do KSeF, spinamy te systemy automatycznie.
            </p>
            <p className="mt-4">
              <Link
                href="/ksef-integracja"
                className="font-semibold text-accent hover:underline"
              >
                Integracja z KSeF
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/strefa-wiedzy/program-do-faktur-przed-ksef-2027"
                className="font-semibold text-accent hover:underline"
              >
                Pięć rzeczy do sprawdzenia w programie do faktur
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/numer-ksef"
                className="font-semibold text-accent hover:underline"
              >
                Sprawdź numery KSeF z przelewów
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/strefa-wiedzy/ksef-2027-w-malej-firmie"
                className="font-semibold text-accent hover:underline"
              >
                KSeF 2027 w małej firmie
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/strefa-wiedzy/faktura-wewnetrzna-ksef"
                className="font-semibold text-accent hover:underline"
              >
                Faktura wewnętrzna w KSeF
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/strefa-wiedzy/oznaczenia-jpk-ksef"
                className="font-semibold text-accent hover:underline"
              >
                Oznaczenia JPK w fakturze z KSeF
              </Link>
            </p>
            <p className="mt-2">
              <Link
                href="/strefa-wiedzy/numeracja-faktur-ksef-2027"
                className="font-semibold text-accent hover:underline"
              >
                Numeracja faktur w KSeF
              </Link>
            </p>
          </div>

          <div className="mt-14 max-w-4xl mx-auto">
            <WiadomoscKsefDlaKlientow />
          </div>

          <div className="mt-14 max-w-4xl mx-auto">
            <RamkaKsefDoWstawienia />
          </div>
        </section>
      </main>
      <CTA
        naglowek="Sprawdź, czy od 2027 wystarczy Ci arkusz zamiast programu do faktur"
        opis="Wgrywasz arkusz z pozycjami, a my wystawiamy faktury w KSeF i odsyłamy numery na maila. Bez programu fakturującego, 49 zł netto miesięcznie, rezygnacja w dowolnym dniu."
        etykieta="Faktury z Excela do KSeF"
        href="/faktury-z-excela-do-ksef"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Lista kontrolna KSeF na 1 stycznia 2027",
            url: "https://fluxlab.pl/ksef-2027",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Dowolna przeglądarka",
            inLanguage: "pl",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "PLN",
            },
            provider: { "@type": "Organization", name: "Fluxlab" },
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
              url: `https://fluxlab.pl/ksef-2027#${kotwica(f.q)}`,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <Footer />
    </>
  );
}
