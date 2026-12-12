import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PomiarZakupu from "@/components/PomiarZakupu";
import AnimacjaWyslania from "@/components/AnimacjaWyslania";
import CzyscOplacone from "@/components/CzyscOplacone";
import { OFERTA } from "@/lib/sprzedaz";

export const metadata: Metadata = {
  title: "Zamówienie opłacone | Fluxlab",
  description:
    "Płatność przyjęta. Fakturę VAT wyślemy w ciągu 1 dnia roboczego.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/zakup/dziekujemy" },
};

export default async function ZakupDziekujemy({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>;
}) {
  const p = (await searchParams).p ?? "";
  const o = OFERTA[p];
  return (
    <>
      <PomiarZakupu wartosc={o?.miesiecznie ? 0 : (o?.netto ?? 0)} produkt={p} />
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-10 lg:p-14 shadow-sm text-center">
              <div className="flex justify-center">
                <AnimacjaWyslania />
              </div>
              <h1 className="h1-strony mb-4">
                {o?.miesiecznie
                  ? "Dziękujemy, zamówienie przyjęte"
                  : "Dziękujemy, płatność przyjęta"}
              </h1>
              {p === "koszyk" && <CzyscOplacone />}
              {o && (
                <p className="mb-3 font-semibold text-gray-900 dark:text-white">
                  {o.nazwa}
                </p>
              )}
              <p className="text-gray-600 dark:text-gray-300">
                {p === "crm-pakiet"
                  ? "Wyślemy na adres e-mail podany przy płatności krótką listę dostępów, które są potrzebne. Gotowe jest w 5 dni roboczych od ich otrzymania. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                  : p === "omnibus-sklep" ||
                p === "firma-raport" ||
                p === "wcag-raport"
                  ? "Raport robi się sam. W ciągu kilku minut wyślemy go na adres e-mail podany przy płatności. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                  : p === "sprzedaz-stripe-dzien" ||
                      p === "posty-z-artykulow" ||
                      p === "transkrypcja-nagran" ||
                      p === "protokol-spotkania" ||
                      p === "formularz-zgloszenia"
                    ? "Usługa uruchamia się sama. W ciągu kilku minut wyślemy na adres e-mail podany przy płatności wiadomość startową. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                    : p.startsWith("lead-")
                      ? "Usługa uruchamia się sama. W ciągu kilku minut wyślemy na adres e-mail podany przy płatności kod formularza i link do panelu. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                      : "Fakturę VAT wyślemy w ciągu 1 dnia roboczego na adres e-mail podany przy płatności. W tym samym czasie odezwiemy się, żeby zacząć pracę."}
              </p>
              {o?.miesiecznie && (
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                  Masz 14 dni za darmo. Pierwsza opłata abonamentowa dopiero po
                  okresie próbnym, rezygnujesz jednym mailem.
                </p>
              )}
              <Link
                href={o?.strona ?? "/"}
                className="btn-secondary mt-8 inline-block"
              >
                Wróć na stronę
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
