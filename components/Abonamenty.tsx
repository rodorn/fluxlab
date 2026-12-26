import Link from "next/link";
import { ABONAMENTY } from "@/lib/abonamenty";
import DoKoszyka from "@/components/DoKoszyka";
import { DNI_PROBY } from "@/lib/stripe-opcje";

export default function Abonamenty() {
  return (
    <section className="container-wide pb-12" aria-labelledby="w-abonamencie">
      <h2 id="w-abonamencie" className="h2-sekcji mb-2 text-center">
        W abonamencie
      </h2>
      <p className="mb-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Stała opłata co miesiąc, bez opłaty za wdrożenie. Rezygnujesz w dowolnym dniu, płacisz za dni korzystania.
      </p>
      <ul className="grid gap-4 lg:grid-cols-3">
        {ABONAMENTY.map((a) => (
          <li
            key={a.id}
            className="flex flex-col rounded-2xl border border-gray-200 p-6 dark:border-white/10"
          >
            <Link href={a.href} className="group">
              <span className="text-lg font-bold text-gray-900 group-hover:text-accent dark:text-white">
                {a.nazwa}
              </span>
              <span className="mt-2 block text-2xl font-bold text-accent">
                {a.miesiecznie}
              </span>
              <span className="mt-1 block text-sm font-semibold text-gray-900 dark:text-white">
                {a.id === "strona" || a.id === "wizytowka"
                  ? "rezygnacja w dowolnym dniu"
                  : `${DNI_PROBY} dni próby`}
              </span>
            </Link>
            <ul className="mt-4 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              {a.wCenie.map((w) => (
                <li key={w} className="flex gap-2">
                  <span aria-hidden className="text-accent">
                    ✓
                  </span>
                  {w}
                </li>
              ))}
            </ul>
            {a.dodatki.length > 0 && (
              <>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Dodatki co miesiąc
                </p>
                <ul className="mt-2 divide-y divide-gray-100 text-sm dark:divide-white/5">
                  {a.dodatki.map((d) => (
                    <li key={d.nazwa} className="flex items-center gap-3">
                      <Link
                        href={d.href}
                        className="flex flex-1 items-baseline justify-between gap-3 py-2 text-gray-700 hover:text-accent dark:text-gray-300"
                      >
                        <span>{d.nazwa}</span>
                        <span className="shrink-0 font-semibold">{d.cena}</span>
                      </Link>
                      <DoKoszyka
                        maly
                        pozycja={{ id: `${a.id}:${d.nazwa}`, nazwa: d.nazwa, cena: d.cena, href: d.href, rodzaj: "dodatek" }}
                      />
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-auto flex flex-col gap-2 pt-5">
              <Link href={a.href} className="btn-primary w-full">
                Szczegóły
              </Link>
              <DoKoszyka
                pozycja={{ id: a.id, nazwa: a.nazwa, cena: a.miesiecznie, href: a.href, rodzaj: "abonament" }}
                className="w-full"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
