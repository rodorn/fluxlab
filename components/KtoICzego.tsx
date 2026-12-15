import Image from "next/image";
import Link from "next/link";
import { WDROZENIA } from "@/lib/wdrozenia";

const W = WDROZENIA[0];

/** Pod cennikiem produktu: kto wykonuje zlecenie, czego nie robimy i gdzie są zasady. */
export default function KtoICzego({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Kto wykonuje i czego nie robimy" className={className}>
      <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white/60 p-6 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-start">
        <Image
          src="/pawel-96.webp"
          alt="Paweł Iwanek"
          width={72}
          height={72}
          className="h-[72px] w-[72px] shrink-0 rounded-full object-cover ring-1 ring-gray-200 dark:ring-white/10"
        />
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p className="font-semibold text-gray-900 dark:text-white">
            Paweł Iwanek prowadzi każde zlecenie osobiście
          </p>
          <p className="mt-1">
            Odpisujesz bezpośrednio do niego:{" "}
            <a
              href="mailto:pawel@fluxlab.pl"
              className="font-medium text-accent underline underline-offset-2"
            >
              pawel@fluxlab.pl
            </a>
            .
          </p>
          <p className="mt-3">
            <b className="text-gray-900 dark:text-white">Przykład wyniku:</b>{" "}
            strona FINREAL, audyt techniczny z {W.liczba} punktów, strona
            główna 6,4 raza lżejsza, na produkcji w 12 dni.{" "}
            <Link
              href="/realizacje"
              className="font-medium text-accent underline underline-offset-2"
            >
              Więcej realizacji
            </Link>
          </p>
          <p className="mt-3">
            <b className="text-gray-900 dark:text-white">Czego nie robimy:</b>{" "}
            kampanii reklamowych, grafiki, mediów społecznościowych ani
            dyżuru 24/7.
          </p>
          <p className="mt-3">
            <b className="text-gray-900 dark:text-white">Dane osobowe:</b> gdy
            praca obejmuje dane Twoich klientów, zawieramy umowę powierzenia
            przetwarzania danych (art. 28 RODO), zasady w{" "}
            <Link
              href="/regulamin"
              className="font-medium text-accent underline underline-offset-2"
            >
              Regulaminie, §6
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
