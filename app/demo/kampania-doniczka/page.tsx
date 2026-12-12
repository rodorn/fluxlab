import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import DemoKampanii from "./DemoKampanii";

export const metadata: Metadata = {
  title: "Demo kampanii reklamowej dla produktu | Fluxlab",
  description:
    "Wersja demonstracyjna: strona produktu, podgląd reklam Google i Instagram, kalkulator budżetu i plan kampanii na 4 tygodnie dla inteligentnej doniczki.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/kampania-doniczka" },
};

const KROKI = [
  "Robimy prostą stronę produktu, na którą prowadzą wszystkie reklamy: zdjęcie, trzy korzyści, cena, przycisk zakupu. Bez niej reklama płaci za kliknięcia, które nie kupują.",
  "Ustawiamy kampanie w Google (wyszukiwarka i Zakupy) oraz na Instagramie i Facebooku z krótkim filmem pokazującym powiadomienie z doniczki.",
  "Mierzymy sprzedaż, a nie kliknięcia: każde zamówienie jest przypisane do reklamy, która je przyniosła.",
  "Co tydzień raport: wydane złotówki, sprzedane sztuki, koszt jednej sprzedaży i co zmieniamy.",
  "Budżet reklamowy klient płaci bezpośrednio do Google i Meta, bez naszej prowizji od wydatków.",
];

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-24 pb-6">
          <div className="container-wide max-w-5xl mx-auto">
            <p className="section-label mb-3">Wersja demonstracyjna</p>
            <h1 className="h1-strony">Kampania reklamowa dla inteligentnej doniczki</h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
              Zobacz stronę produktu, reklamy i ile sprzedaży może dać budżet.
            </p>
            <Link href="/kontakt?temat=Kampania%20reklamowa" className="btn-primary mt-4 inline-block">
              Chcę taką kampanię
            </Link>
          </div>
        </section>
        <section className="pb-8">
          <div className="container-wide max-w-5xl mx-auto">
            <DemoKampanii />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Liczby są szacunkami do potwierdzenia po pierwszym tygodniu kampanii. Nazwa i cena produktu są przykładowe.
            </p>
          </div>
        </section>
        <section className="py-8 pb-16">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold">Jak to działa</h2>
            <ol className="mt-3 space-y-2 text-gray-600 dark:text-gray-400 list-decimal pl-5">
              {KROKI.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}
