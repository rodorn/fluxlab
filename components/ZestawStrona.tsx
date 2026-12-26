"use client";

import { useRouter } from "next/navigation";
import { dodaj } from "@/lib/koszyk";
import { OFERTA, brutto, zlGr } from "@/lib/sprzedaz";
import { zl } from "@/lib/wycena";
import KupOnline from "@/components/KupOnline";

const STRONA = OFERTA["strona-3-dni"]!;
const OPIEKA = OFERTA["opieka-300"]!;

export default function ZestawStrona() {
  const router = useRouter();
  return (
    <section id="kup-strone" className="scroll-mt-20 container-wide py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="h2-sekcji mb-3 text-center">Zamów stronę od razu</h2>
        <p className="mx-auto mb-8 max-w-2xl text-center text-gray-600 dark:text-gray-300">
          Strona w 2 dni, do 5 podstron, formularz i kalendarz spotkań. Cena
          stała, bez wyceny i bez rozmowy.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {STRONA.nazwa}
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              {zl(STRONA.netto)} netto, czyli {zlGr(brutto(STRONA.netto))} z VAT
              23%.
            </p>
            <div className="mt-4">
              <KupOnline id="strona-3-dni" className="btn-primary w-full" />
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Strona + opieka
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              {zl(STRONA.netto)} netto za stronę oraz {zl(OPIEKA.netto)} netto
              miesięcznie za opiekę: 2 poprawki na kwartał i monitoring.
              Pierwszy miesiąc opieki płacisz razem ze stroną, rezygnujesz w
              dowolnym dniu.
            </p>
            <button
              type="button"
              className="btn-primary mt-4 w-full"
              onClick={() => {
                dodaj({
                  id: "zestaw:strona-3-dni",
                  nazwa: STRONA.nazwa,
                  cena: `${zl(STRONA.netto)} netto`,
                  href: STRONA.strona,
                  rodzaj: "usluga",
                  oferta: "strona-3-dni",
                });
                dodaj({
                  id: "zestaw:opieka-300",
                  nazwa: OPIEKA.nazwa,
                  cena: `${zl(OPIEKA.netto)}/mies. netto`,
                  href: OPIEKA.strona,
                  rodzaj: "abonament",
                  oferta: "opieka-300",
                });
                router.push("/koszyk");
              }}
            >
              Zamów zestaw
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
