import Link from "next/link";
import { PRODUCTS as PRODUCTS_ALL } from "@/lib/products";

const cenaProduktu = (href: string) =>
  PRODUCTS_ALL.find((p) => p.href === href)?.price ?? "";

const CO_CHCESZ = [
  { cel: "Zamówić stronę firmową", href: "/strony-www", cena: "1 050 zł" },
  { cel: "Zamówić landing page", href: "/landing-page-na-zamowienie", cena: "od 490 zł" },
  { cel: "Naprawić obecną stronę", href: "/naprawa-strony", cena: "od 150 zł" },
  { cel: "Zautomatyzować proces", href: "/automatyzacja-procesow-biznesowych", cena: "od 900 zł" },
  { cel: "Połączyć dwa programy", href: "/integracje-api", cena: "od 299 zł" },
  { cel: "Przygotować małą firmę na KSeF", href: "/ksef-2027", cena: "od 29 zł/mies." },
  { cel: "Połączyć swój program z KSeF", href: "/ksef-integracja", cena: cenaProduktu("/ksef-integracja") },
];

/** Najczęstsze zlecenia z ceną netto i linkiem do oferty. */
export default function CenyWSkrocie() {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3">
      {CO_CHCESZ.map(({ cel, href, cena }) => (
        <li key={href}>
          <Link
            href={href}
            className="flex h-full items-center justify-between gap-3 rounded-2xl border border-gray-200 px-4 py-3 sm:py-4 transition-colors hover:border-accent dark:border-white/10"
          >
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {cel}
            </span>
            <span className="shrink-0 text-sm font-bold text-accent">
              {cena}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
