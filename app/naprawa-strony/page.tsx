import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzNaprawaStrony from "@/components/FormularzNaprawaStrony";
import BledyStronyZMaila from "@/components/BledyStronyZMaila";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Bezpłatny audyt strony, poprawki od 150 zł netto | Fluxlab",
  description:
    "Sprawdzamy Twoją stronę za darmo: szybkość na telefonie, błędy techniczne i widoczność w Google. Poprawki tylko jeśli chcesz, od 150 zł netto.",
  alternates: { canonical: "/naprawa-strony" },
  robots: { index: false, follow: true },
};

const punkty = [
  {
    t: "Wolna strona na telefonie",
    d: "Mierzymy, jak długo ładuje się u kogoś na komórce i co ją spowalnia: obrazy, skrypty, wtyczki.",
  },
  {
    t: "Błędy obniżające widoczność w Google",
    d: "Niedziałające linki, brak lub zły certyfikat, kłopoty z indeksowaniem, braki w tytułach i opisach.",
  },
  {
    t: "Lista: co naprawić i w jakiej kolejności",
    d: "Dostajesz konkretne punkty, bez żargonu. Decydujesz, czy naprawiamy my, czy ktoś inny.",
  },
];

type Parametry = Promise<Record<string, string | string[] | undefined>>;

export default async function Page({
  searchParams,
}: {
  searchParams: Parametry;
}) {
  const q = await searchParams;
  const jeden = (k: string) =>
    typeof q[k] === "string" ? (q[k] as string) : "";
  const wynik = /^\d{1,3}$/.test(jeden("w")) ? Number(jeden("w")) : null;
  const czas = /^\d{1,2}([.,]\d)?$/.test(jeden("t"))
    ? jeden("t").replace(".", ",")
    : "";
  const domena = /^[a-z0-9.-]{3,80}\.[a-z]{2,}$/.test(jeden("s"))
    ? jeden("s")
    : "";
  const zMaila = wynik !== null && wynik <= 100;
  const kody = jeden("p")
    .split(",")
    .filter((k) => /^[a-z_]{3,20}$/.test(k));
  const kolor =
    wynik !== null && wynik >= 90
      ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/40"
      : wynik !== null && wynik >= 50
        ? "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/40"
        : "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/40";
  const kolorLiczby =
    wynik !== null && wynik >= 90
      ? "text-green-700 dark:text-green-400"
      : wynik !== null && wynik >= 50
        ? "text-amber-700 dark:text-amber-400"
        : "text-red-700 dark:text-red-400";
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <div
            className={
              zMaila
                ? "lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-start lg:gap-12"
                : ""
            }
          >
            {zMaila ? (
              <section className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">
                  Wynik audytu{domena ? `: ${domena}` : ""}
                </p>
                <div
                  className={`mx-auto mb-6 grid gap-3 lg:mx-0 ${czas ? "max-w-md grid-cols-2" : "max-w-[14rem] grid-cols-1"}`}
                >
                  <div className={`rounded-2xl border p-4 ${kolor}`}>
                    <p className={`text-4xl font-bold ${kolorLiczby}`}>
                      {wynik}/100
                    </p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                      PageSpeed na telefonie, dobry od 90
                    </p>
                  </div>
                  {czas && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
                      <p className="text-4xl font-bold text-red-700 dark:text-red-400">
                        {czas} s
                      </p>
                      <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                        do pokazania treści, Google zaleca 2,5 s
                      </p>
                    </div>
                  )}
                </div>
                {domena && (
                  <Suspense fallback={null}>
                    <BledyStronyZMaila domena={domena} kody={kody} />
                  </Suspense>
                )}
                <h1 className="h1-strony mb-4">Naprawimy to od 150 zł netto</h1>
                <p className="mb-8 text-lg lg:mb-0 leading-relaxed text-gray-700 dark:text-gray-300">
                  Zostaw e-mail. Odeślemy listę poprawek z ceną, zanim
                  cokolwiek zrobimy. Lista jest bezpłatna.
                </p>
              </section>
            ) : (
              <section className="mx-auto max-w-2xl text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">
                  Audyt strony
                </p>
                <h1 className="h1-strony mb-4">Bezpłatny audyt strony</h1>
                <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  Pokażemy, co nie działa. Poprawki od 150 zł netto, tylko gdy
                  chcesz.
                </p>
              </section>
            )}
            <div className={zMaila ? "lg:sticky lg:top-24" : ""}>
              <FormularzNaprawaStrony adres={domena} />
              {zMaila && (
                <p className="mt-4 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-left text-sm text-gray-800 dark:bg-accent/10 dark:text-gray-200">
                  <b>Możesz też po prostu odpisać na naszego maila,</b> wystarczy
                  „tak”. Znamy już stronę i adres, odeślemy listę z ceną.{" "}
                  <Link
                    href="/realizacje"
                    className="font-semibold text-accent underline underline-offset-2"
                  >
                    Nasza realizacja: nowa strona finreal.pl, audyt 45 → 97
                  </Link>
                </p>
              )}
            </div>
          </div>

          <section className="mx-auto mt-14 max-w-3xl">
            <h2 className="mb-6 text-center text-2xl font-bold">
              Ile to kosztuje
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="font-semibold">Naprawa jednej rzeczy</h3>
                <p className="mt-1 text-2xl font-bold text-accent">
                  150, 290 albo 490 zł netto
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  Kwotę dostajesz przed startem. Naprawa trwa zwykle do
                  następnego dnia.
                </p>
              </li>
              <li className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="font-semibold">Nowa strona zamiast naprawy</h3>
                <p className="mt-1 text-2xl font-bold text-accent">
                  1 050 zł netto, 2 dni
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  Przy starym systemie i kilku usterkach naraz bywa tańsza niż
                  naprawy. Do 5 podstron.{" "}
                  <Link
                    href="/strony-www"
                    className="text-accent hover:underline"
                  >
                    Zobacz, co zawiera
                  </Link>
                </p>
              </li>
            </ul>
          </section>

          <section className="mx-auto mt-14 max-w-3xl">
            <h2 className="mb-6 text-center text-2xl font-bold">
              Co sprawdzamy
            </h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {punkty.map((p) => (
                <li
                  key={p.t}
                  className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
                >
                  <h3 className="mb-1 font-semibold">{p.t}</h3>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {p.d}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto mt-12 max-w-2xl text-center">
            <h2 className="mb-3 text-2xl font-bold">Jak to działa</h2>
            <ol className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>1. Podajesz adres strony i e-mail albo telefon.</li>
              <li>2. Sprawdzamy stronę i odsyłamy listę poprawek z ceną.</li>
              <li>
                3. Jeśli chcesz, naprawiamy. Jeśli nie, lista zostaje u Ciebie.
              </li>
            </ol>
            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              Nie obiecujemy konkretnej pozycji w Google ani wyniku w testach
              szybkości: pokazujemy, co jest zepsute i co da się poprawić. Wolisz wynik od razu,
              bez rozmowy?{" "}
              <Link href="/audyt-strony" className="underline">
                Automatyczny raport w kilkanaście sekund
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
