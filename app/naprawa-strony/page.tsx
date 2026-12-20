import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FormularzNaprawaStrony from "@/components/FormularzNaprawaStrony";

export const metadata: Metadata = {
  title: "Bezpłatny audyt strony, poprawki od 250 zł netto | Fluxlab",
  description:
    "Sprawdzamy Twoją stronę za darmo: szybkość na telefonie, błędy techniczne i widoczność w Google. Poprawki tylko jeśli chcesz, od 250 zł netto.",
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

export default async function Page({ searchParams }: { searchParams: Parametry }) {
  const q = await searchParams;
  const jeden = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : "");
  const wynik = /^\d{1,3}$/.test(jeden("w")) ? Number(jeden("w")) : null;
  const czas = /^\d{1,2}([.,]\d)?$/.test(jeden("t")) ? jeden("t").replace(".", ",") : "";
  const domena = /^[a-z0-9.-]{3,80}\.[a-z]{2,}$/.test(jeden("s")) ? jeden("s") : "";
  const zMaila = wynik !== null && wynik <= 100;
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          {zMaila ? (
            <section className="mx-auto max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">
                Wynik audytu{domena ? `: ${domena}` : ""}
              </p>
              <div className="mx-auto mb-6 grid max-w-md grid-cols-2 gap-3">
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
                  <p className="text-4xl font-bold text-red-700 dark:text-red-400">{wynik}/100</p>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">PageSpeed na telefonie, dobry od 90</p>
                </div>
                {czas && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
                    <p className="text-4xl font-bold text-red-700 dark:text-red-400">{czas} s</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">do pokazania treści, Google zaleca 2,5 s</p>
                  </div>
                )}
              </div>
              <h1 className="h1-strony mb-4">Naprawimy to od 250 zł netto</h1>
              <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                Zostaw telefon albo e-mail. Odeślemy listę poprawek z ceną, zanim cokolwiek zrobimy.
                Płacisz dopiero po akceptacji zakresu.
              </p>
            </section>
          ) : (
          <section className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">
              Audyt strony
            </p>
            <h1 className="h1-strony mb-4">Bezpłatny audyt strony</h1>
            <p className="mb-8 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Sprawdzamy Twoją stronę za darmo i pokazujemy, co na niej nie działa. Poprawki robimy
              tylko wtedy, gdy chcesz: od 250 zł netto, a ostateczną cenę i zakres ustalamy z Tobą
              przed startem.
            </p>
          </section>
          )}
          <FormularzNaprawaStrony adres={domena} />

          <section className="mx-auto mt-14 max-w-3xl">
            <h2 className="mb-6 text-center text-2xl font-bold">Co sprawdzamy</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {punkty.map((p) => (
                <li
                  key={p.t}
                  className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
                >
                  <h3 className="mb-1 font-semibold">{p.t}</h3>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{p.d}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto mt-12 max-w-2xl text-center">
            <h2 className="mb-3 text-2xl font-bold">Jak to działa</h2>
            <ol className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>1. Podajesz adres strony i telefon.</li>
              <li>2. Sprawdzamy stronę i odzywamy się z listą poprawek.</li>
              <li>3. Jeśli chcesz, naprawiamy. Jeśli nie, lista zostaje u Ciebie.</li>
            </ol>
            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              Nie obiecujemy konkretnej pozycji w Google ani wyniku w testach szybkości: pokazujemy,
              co jest zepsute i co da się poprawić. Cena poprawek jest umowna i zależy od zakresu.
              Wolisz wynik od razu, bez rozmowy?{" "}
              <Link href="/audyt-strony" className="underline">
                Automatyczny raport w minutę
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
