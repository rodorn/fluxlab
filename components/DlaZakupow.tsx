import { OFERTA, brutto, maProbe, poZaplacie, zlGr } from "@/lib/sprzedaz";
import { BEZ_PROBY, DNI_PROBY } from "@/lib/stripe-opcje";
import { zl } from "@/lib/wycena";

const PUNKTY = [
  [
    "Płatność",
    "Pierwsze zlecenie przez Useme. Kolejne na fakturę VAT płatną przed startem, usługi miesięczne na początku miesiąca. Bez zaliczek. Usługi ze stałą ceną można też opłacić online w koszyku.",
  ],
  [
    "Umowa i zakres",
    "Zakres, cenę i termin dostajesz na piśmie przed startem. Cena się nie zmienia, nie rozliczamy godzin.",
  ],
  [
    "Dane osobowe",
    "Gdy praca obejmuje dane Twoich klientów albo pracowników, podpisujemy umowę powierzenia przetwarzania danych.",
  ],
  [
    "Harmonogram i odbiór",
    "Termin jest w ofercie, większość wdrożeń kończy się w 2–3 tygodnie. Przez 30 dni po odbiorze poprawki są bezpłatne, a błędy z naszej strony także później.",
  ],
];

/** Punkty dla strony z płatnością online: kwota, faktura i to, co dzieje się po zapłacie. */
function punktyKup(id: string) {
  const o = OFERTA[id];
  const proba = maProbe(o)
    ? ` Pierwsze ${DNI_PROBY} dni za darmo, rezygnujesz jednym mailem.`
    : o.miesiecznie
      ? ` ${BEZ_PROBY}`
      : "";
  return PUNKTY.map(([t, tekst]) => {
    if (t === "Płatność")
      return [
        t,
        `${zl(o.netto)}${o.miesiecznie ? " miesięcznie" : ""} netto, czyli ${zlGr(brutto(o.netto))} z VAT 23%. Płacisz online przez Stripe, a fakturę VAT wystawiamy na dane podane w formularzu płatności.${proba}`,
      ];
    if (t === "Umowa i zakres")
      return [t, "Zakres to dokładnie to, co jest w cenniku wyżej. Cena się nie zmienia, nie rozliczamy godzin."];
    if (t === "Harmonogram i odbiór")
      return [t, `${poZaplacie(id, o)}`];
    return [t, tekst];
  });
}

export default function DlaZakupow({
  className = "",
  harmonogram,
  kup,
}: {
  className?: string;
  harmonogram?: string;
  kup?: string;
}) {
  const punkty = kup && OFERTA[kup] ? punktyKup(kup) : PUNKTY;
  return (
    <section aria-labelledby="dla-zakupow" className={className}>
      <div className="rounded-2xl bg-gray-50 p-6 dark:bg-white/5">
        <h2 id="dla-zakupow" className="text-lg font-bold text-gray-900 dark:text-white">
          Dla księgowości i działu zakupów
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {punkty.map(([t, o0]) => {
            const o = t === "Harmonogram i odbiór" && harmonogram ? harmonogram : o0;
            return (
            <div key={t}>
              <dt className="text-sm font-semibold text-gray-900 dark:text-white">{t}</dt>
              <dd className="text-sm text-gray-600 dark:text-gray-400">{o}</dd>
            </div>
            );
          })}
        </dl>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          Wszystko na jednej stronie do przesłania w firmie:{" "}
          <a href="/dla-zespolu" className="font-medium text-accent underline underline-offset-2">
            fluxlab.pl/dla-zespolu
          </a>
        </p>
      </div>
    </section>
  );
}
