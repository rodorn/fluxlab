import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimacjaWyslania from "@/components/AnimacjaWyslania";
import Konfetti from "@/components/Konfetti";
import DziekujeKup from "@/components/DziekujeKup";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Dziękujemy, zgłoszenie odebrane | Fluxlab",
  description:
    "Twoje zgłoszenie do diagnozy procesu trafiło do nas. Odpowiadamy codziennie w godz. 11–24.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/dziekuje",
  },
};

export default function Dziekuje() {
  return (
    <>
      <Header />
      <Konfetti />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-10 lg:p-14 shadow-sm">
              <div className="flex justify-center">
                <AnimacjaWyslania />
              </div>

              <h1 className="h1-strony mb-4 text-center">
                Mamy Twoje zgłoszenie
              </h1>

              <ol
                className="flex items-start justify-between gap-2 mb-8 max-w-md mx-auto"
                aria-label="Co dalej"
              >
                {[
                  "Dostaliśmy zgłoszenie",
                  "Odpowiedź w godz. 11–24",
                  "Cena i termin mailem",
                ].map((krok, i) => (
                  <li
                    key={krok}
                    className="relative flex-1 flex flex-col items-center text-center"
                  >
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-1/2 w-full h-0.5 bg-accent/30"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        i === 0
                          ? "bg-accent-solid text-white"
                          : "bg-white dark:bg-gray-800 border-2 border-accent/50 text-accent"
                      }`}
                    >
                      {i === 0 ? "✓" : i + 1}
                    </span>
                    <span className="mt-2 text-xs text-gray-700 dark:text-gray-300 leading-snug">
                      {krok}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-center">
                Odpowiadamy codziennie w godz. 11–24. Jeśli widzimy potencjał
                na automatyzację, odpiszemy z konkretnym zakresem i wyceną.
                Jeśli nie, napiszemy wprost, dlaczego nie warto tego
                automatyzować na tym etapie.
              </p>

              <p className="mb-2 text-center text-sm text-gray-600 dark:text-gray-400">
                Odpisuje Paweł Iwanek.
              </p>

              <p className="mb-6 text-center text-base text-gray-800 dark:text-gray-200">
                Najszybciej{" "}
                <a
                  href="https://wa.me/48665466565?text=Dzie%C5%84%20dobry%2C%20wys%C5%82a%C5%82em%20zg%C5%82oszenie%20na%20fluxlab.pl."
                  data-cta="whatsapp_dziekuje"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  napisz na WhatsApp
                </a>
                . Telefon{" "}
                <a
                  href="tel:+48665466565"
                  data-cta="telefon_dziekuje"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  665 466 565
                </a>
                , gdy nie odbieramy, oddzwonimy.
              </p>

              <div className="bg-accent/5 dark:bg-accent/10 border border-accent/20 rounded-xl p-5 mb-8">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  <strong className="text-gray-900 dark:text-white">
                    Tymczasem:
                  </strong>{" "}
                  jeśli chcesz przyspieszyć diagnozę, odpisz na mail z
                  potwierdzeniem trzema rzeczami: skąd dziś wpadają leady, gdzie
                  trafiają i co zespół robi z nimi ręcznie. To zwykle wystarczy,
                  żeby pokazać, od którego kroku zacząć.
                </p>
              </div>

              <Suspense fallback={null}>
                <DziekujeKup />
              </Suspense>

              <div className="space-y-3">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Zanim odpiszemy, zobacz:
                </p>

                <Link
                  href="/automatyzacja-leadow-crm"
                  className="block group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-accent transition-colors"
                >
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                    Jak wygląda typowy proces po wdrożeniu
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Lead → walidacja → CRM → handlowiec → follow-up → raport.
                  </p>
                </Link>

                <Link
                  href="/jak-pracuje"
                  className="block group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-accent transition-colors"
                >
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                    Jak wygląda współpraca
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Diagnoza → audyt → wdrożenie → dokumentacja.
                  </p>
                </Link>

                <Link
                  href="/strefa-wiedzy"
                  className="block group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-accent transition-colors"
                >
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-accent transition-colors">
                    Strefa wiedzy
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Praktyczne artykuły o automatyzacji, CRM i raportowaniu.
                  </p>
                </Link>
              </div>

              <p className="mt-8 text-xs text-gray-600 dark:text-gray-400 text-center">
                Brak maila od nas do końca dnia? Sprawdź spam albo napisz wprost
                na{" "}
                <a
                  href="mailto:pawel@fluxlab.pl"
                  className="text-accent hover:underline"
                >
                  pawel@fluxlab.pl
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
