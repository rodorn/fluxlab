import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PomiarZakupu from "@/components/PomiarZakupu";
import AnimacjaWyslania from "@/components/AnimacjaWyslania";
import CzyscOplacone from "@/components/CzyscOplacone";
import KupOnline from "@/components/KupOnline";
import { OFERTA, START_OD_RAZU, WYNIK_OD_RAZU, maProbe } from "@/lib/sprzedaz";
import { BEZ_PROBY } from "@/lib/stripe-opcje";
import { kwotaBruttoSesji } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Zamówienie opłacone | Fluxlab",
  description:
    "Płatność przyjęta. Fakturę VAT wyślemy w ciągu 1 dnia roboczego.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/zakup/dziekujemy" },
};

const ABONAMENT_AUTO = [
  ...START_OD_RAZU,
  "sprzedaz-stripe-dzien",
  "posty-z-artykulow",
  "transkrypcja-nagran",
  "protokol-spotkania",
  "formularz-zgloszenia",
];
const STRONA_WWW = [
  "wizytowka-strona",
  "landing-kampania",
  "landing-platnosc",
  "landing-kolejna",
];

export default async function ZakupDziekujemy({
  searchParams,
}: {
  searchParams: Promise<{ p?: string; sesja?: string }>;
}) {
  const sp = await searchParams;
  const p = sp.p ?? "";
  const kwota = await kwotaBruttoSesji(sp.sesja);
  const o = OFERTA[p];
  return (
    <>
      <PomiarZakupu
        wartosc={kwota ?? Math.round((o?.netto ?? 0) * 123) / 100}
        produkt={p}
        nazwa={o?.nazwa}
      />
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
                    : WYNIK_OD_RAZU.includes(p)
                      ? `${p === "wizytowka-strona" ? "Adres strony" : "Wynik"} w ciągu kilku minut wyślemy na adres e-mail podany przy płatności. Fakturę VAT wyślemy w ciągu 1 dnia roboczego.`
                      : ABONAMENT_AUTO.includes(p)
                        ? "Usługa uruchamia się sama. W ciągu kilku minut wyślemy na adres e-mail podany przy płatności wiadomość startową. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                        : p.startsWith("lead-")
                          ? "Usługa uruchamia się sama. W ciągu kilku minut wyślemy na adres e-mail podany przy płatności kod formularza i link do panelu. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."
                          : "W ciągu 1 dnia roboczego napiszemy na adres e-mail podany przy płatności: z pytaniami i listą rzeczy potrzebnych do startu (adres strony, dostępy, pliki, jeśli są potrzebne). Odpowiedz na tę wiadomość, a ruszamy z pracą. Fakturę VAT wyślemy w ciągu 1 dnia roboczego."}
              </p>
              {o?.miesiecznie && (
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                  {maProbe(o)
                    ? "Masz 14 dni za darmo. Pierwsza opłata abonamentowa dopiero po okresie próbnym, rezygnujesz jednym mailem."
                    : BEZ_PROBY}
                </p>
              )}
              {o?.miesiecznie && (
                <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-5 text-left dark:border-gray-700 dark:bg-gray-900">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Co zrobić w pierwszych 15 minutach
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-300">
                    <li>
                      Sprawdź skrzynkę e-mail podaną przy płatności, także
                      folder ze spamem: tam przychodzi potwierdzenie.
                    </li>
                    <li>
                      {ABONAMENT_AUTO.includes(p) || p.startsWith("lead-")
                        ? "Otwórz wiadomość startową i wykonaj opisany w niej krok, zwykle zajmuje kilka minut."
                        : "Odpowiedz na naszą wiadomość z listą rzeczy do startu (adres strony, dostępy), a ruszamy z pracą."}
                    </li>
                    <li>
                      Rezygnujesz w dowolnym momencie jednym mailem na
                      pawel@fluxlab.pl
                      {maProbe(o)
                        ? ", przed końcem okresu próbnego bez żadnej opłaty."
                        : ". Za niewykorzystane dni zwracamy pieniądze."}
                    </li>
                  </ol>
                </div>
              )}
              {p === "wlamanie-diagnoza" && (
                <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-5 text-left dark:border-gray-700 dark:bg-gray-900">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Następny krok: czyszczenie strony od 299 zł
                  </p>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                    Gdy diagnoza potwierdzi infekcję, usuwamy backdoory i
                    zabezpieczamy stronę.
                  </p>
                  <Link
                    href="/strona-po-wlamaniu"
                    className="btn-primary mt-3 inline-block"
                  >
                    Zobacz czyszczenie od 299 zł
                  </Link>
                </div>
              )}
              {STRONA_WWW.includes(p) && (
                <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-5 text-left dark:border-gray-700 dark:bg-gray-900">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Dołóż opiekę nad stroną
                  </p>
                  <p className="mt-1 mb-3 text-sm text-gray-600 dark:text-gray-300">
                    {OFERTA["opieka-300"].nazwa}.
                  </p>
                  <KupOnline id="opieka-300" />
                </div>
              )}
              <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-5 text-left dark:border-gray-700 dark:bg-gray-900">
                <p className="font-semibold text-gray-900 dark:text-white">
                  Poleć znajomemu: 10% rabatu na pierwszy zakup
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  Znajoma firma wpisuje kod POLECAM10 przy płatności i płaci o
                  10% mniej.
                </p>
                <a
                  href={`mailto:?subject=${encodeURIComponent("Polecam FluxLab")}&body=${encodeURIComponent("Korzystam z FluxLab i polecam. Przy płatności na https://fluxlab.pl wpisz kod POLECAM10, a zapłacisz o 10% mniej.")}`}
                  className="btn-secondary mt-3 inline-block"
                >
                  Wyślij polecenie mailem
                </a>
              </div>
              <p className="mt-8 text-sm text-gray-600 dark:text-gray-300">
                Pytania odsyłaj wprost na{" "}
                <a
                  href="mailto:pawel@fluxlab.pl"
                  className="text-accent hover:underline"
                >
                  pawel@fluxlab.pl
                </a>
                , odpisuję osobiście.
                <br />
                Paweł Iwanek, FluxLab
              </p>
              <Link
                href={o?.strona ?? "/"}
                className="btn-secondary mt-6 inline-block"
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
