import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KupOnline from "@/components/KupOnline";

export const metadata: Metadata = {
  title: "Naprawa krytycznych błędów strony od 150 zł | Fluxlab",
  description:
    "Poprawiamy to, co w raporcie z audytu jest oznaczone jako krytyczne. Płatność online, od 150 zł netto.",
  alternates: { canonical: "/audyt-strony/naprawa" },
  robots: { index: false, follow: true },
};

export default function NaprawaKrytyczna() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:p-12">
            <h1 className="h1-strony">Naprawa warstwy krytycznej, od 150 zł netto</h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Poprawiamy tylko to, co w raporcie z audytu jest oznaczone jako
              krytyczne, a po zmianach mierzymy stronę jeszcze raz.
            </p>
            <div className="mx-auto mt-6 flex max-w-sm justify-center">
              <KupOnline
                id="naprawa-krytyczna"
                etykieta="Napraw krytyczne od 150 zł netto"
              />
            </div>
            <p className="mt-6 text-sm text-gray-700 dark:text-gray-300">
              W formularzu płatności podajesz adres strony. Nie masz jeszcze
              raportu?{" "}
              <Link
                href="/audyt-strony"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Zrób darmowy audyt
              </Link>
              . Wolisz najpierw wycenę?{" "}
              <Link
                href="/kontakt"
                className="font-semibold text-accent underline underline-offset-2"
              >
                Napisz do nas
              </Link>
              , odpisujemy codziennie w godz. 11–24.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
