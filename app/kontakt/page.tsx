import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import CenyWSkrocie from "@/components/CenyWSkrocie";
import KtoZaTymStoi from "@/components/KtoZaTymStoi";
import LiveDiagnosis from "@/components/LiveDiagnosis";
import FaqSekcja from "@/components/FaqSekcja";

export const metadata: Metadata = {
  title: "Kontakt | Fluxlab",
  description:
    "Napisz, z czym potrzebujesz pomocy, strony WWW, automatyzacja, dane. Bezpłatna diagnoza, odpowiedź w godz. 11–24.",
  alternates: { canonical: "/kontakt" },
  openGraph: {
    title: "Kontakt | Fluxlab",
    description:
      "Napisz, z czym potrzebujesz pomocy. Bezpłatna diagnoza, odpowiedź w godz. 11–24.",
    locale: "pl_PL",
    type: "website",
    images: ["/og?t=Kontakt%20%7C%20Fluxlab"],
  },
};

const PYTANIA_KONTAKT = [
  { q: "Co się dzieje po wysłaniu formularza?", a: "Od razu dostajesz potwierdzenie mailem. Odpisujemy mailem z ceną i terminem, codziennie w godz. 11–24, bez rozmowy, chyba że sam o nią poprosisz. Wycena kosztuje 0 zł i do niczego nie zobowiązuje." },
  { q: "Czy możemy porozmawiać na żywo?", a: "Tak. Zadzwoń albo napisz na WhatsApp pod numer 665 466 565. Gdy nie odbieramy, oddzwonimy." },
];

export default function KontaktPage() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs href="/kontakt" items={[{ label: "Kontakt" }]} />
        <CTA />
        <section className="container-wide space-y-10 pb-10" aria-labelledby="ceny-kontakt">
          <div className="mx-auto max-w-3xl">
            <h2 id="ceny-kontakt" className="mb-4 text-center text-2xl font-bold text-gray-900 dark:text-white">
              Ceny netto, znane przed startem
            </h2>
            <CenyWSkrocie />
          </div>
          <KtoZaTymStoi />
        </section>
        <section className="container-wide pb-4" aria-labelledby="dane-firmy">
          <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 px-6 py-5 text-sm text-gray-700 dark:border-white/10 dark:text-white/75">
            <h2 id="dane-firmy" className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
              Dane firmy
            </h2>
            <p>Paweł Iwanek (FluxLab)</p>
            <p>ul. Żołnierska 10/36, 20-801 Lublin</p>
            <p>NIP 7123336008, REGON 366862577</p>
            <p className="mt-2 text-xs text-gray-500 dark:text-white/50">
              Jednoosobowa działalność gospodarcza wpisana do CEIDG.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
              <a
                href="https://aplikacja.ceidg.gov.pl/ceidg/ceidg.public.ui/search.aspx"
                target="_blank"
                rel="noopener"
                className="text-accent hover:underline"
              >
                Sprawdź wpis w CEIDG
              </a>
              <a
                href="https://www.podatki.gov.pl/wykaz-podatnikow-vat-wyszukiwarka"
                target="_blank"
                rel="noopener"
                className="text-accent hover:underline"
              >
                Sprawdź na białej liście VAT
              </a>
            </p>
            <p className="mt-3">
              <a href="mailto:pawel@fluxlab.pl" className="font-semibold text-accent hover:underline">
                pawel@fluxlab.pl
              </a>
              {" "}albo{" "}
              <a href="https://wa.me/48665466565?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20fluxlab.pl.%20" target="_blank" rel="noopener" className="font-semibold text-accent hover:underline">
                WhatsApp
              </a>
            </p>
          </div>
        </section>
        <div className="pt-8 lg:pt-12">
          <LiveDiagnosis />
        </div>
        <FaqSekcja pytania={PYTANIA_KONTAKT} sciezka="/kontakt" className="container-wide py-14" />
      </main>
      <Footer />
    </>
  );
}
