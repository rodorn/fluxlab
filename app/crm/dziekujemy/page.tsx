import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PomiarZakupu from "@/components/PomiarZakupu";
import AnimacjaWyslania from "@/components/AnimacjaWyslania";
import { kwotaBruttoSesji } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Dziękujemy, zamówienie przyjęte | Fluxlab",
  description:
    "Zamówienie FluxCRM przyjęte. Dostęp wyślemy w ciągu 1 dnia roboczego.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/crm/dziekujemy" },
};

export default async function CrmDziekujemy({
  searchParams,
}: {
  searchParams: Promise<{ sesja?: string }>;
}) {
  const kwota = await kwotaBruttoSesji((await searchParams).sesja);
  return (
    <>
      {kwota !== null && <PomiarZakupu wartosc={kwota} produkt="crm" />}
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-10 lg:p-14 shadow-sm text-center">
              <div className="flex justify-center">
                <AnimacjaWyslania />
              </div>
              <h1 className="h1-strony mb-4">Dziękujemy, zamówienie przyjęte</h1>
              <p className="text-gray-600 dark:text-gray-300">
                Dostęp do CRM wyślemy w ciągu 1 dnia roboczego na adres e-mail
                podany w zamówieniu. Dziś nic nie pobraliśmy, pierwsza płatność
                jest po 14 dniach próby. Fakturę VAT dostaniesz mailem.
              </p>
              <Link
                href="/wlasny-crm"
                className="btn-secondary mt-8 inline-block"
              >
                Wróć do strony CRM
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
