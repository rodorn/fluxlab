import Link from "next/link";
import type { ZamowienieCrm } from "@/lib/zamowienie-crm";

const zl = (k: number) => `${k.toLocaleString("pl-PL", { minimumFractionDigits: 2 })}\u00a0zł brutto`;

/** Warunki po zamówieniu FluxCRM, zgodne z mailem potwierdzającym z CRM. */
export default function WarunkiZamowieniaCrm({ z }: { z: ZamowienieCrm | null }) {
  return (
    <div className="mt-6 space-y-3 text-left text-gray-700 dark:text-gray-300">
      {z && (
        <p className="rounded-xl bg-gray-50 px-4 py-3 font-semibold text-gray-900 dark:bg-gray-900/50 dark:text-white">
          FluxCRM, {z.plan}, liczba kont: {z.konta}
          {z.moduly.length > 0 && `, moduły: ${z.moduly.join(", ")}`}
        </p>
      )}
      <p>
        <b>Dostęp:</b> wyślemy w ciągu 1 dnia roboczego na adres z zamówienia.
      </p>
      <p>
        <b>Płatność:</b> dziś nic nie pobraliśmy.{" "}
        {z
          ? `Po 14 dniach próby pobierzemy ${zl(z.pierwszaFaktura)}: abonament za pierwszy miesiąc i jednorazowe wdrożenie. Potem ${zl(z.miesiecznie)} miesięcznie.`
          : "Po 14 dniach próby pobierzemy abonament za pierwszy miesiąc i jednorazowo 1,23\u00a0zł brutto za wdrożenie."}
      </p>
      <p>
        <b>Rezygnacja:</b> w dowolnym dniu, wystarczy mail na{" "}
        <a href="mailto:kontakt@fluxlab.com.pl" className="text-accent underline underline-offset-2">
          kontakt@fluxlab.com.pl
        </a>
        .
      </p>
      <p className="text-sm">
        <Link href="/regulamin" className="text-accent underline underline-offset-2">
          Regulamin
        </Link>{" "}
        ·{" "}
        <Link href="/kontakt" className="text-accent underline underline-offset-2">
          Kontakt
        </Link>
      </p>
    </div>
  );
}
