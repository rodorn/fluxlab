import { OFERTA, poZaplacie } from "@/lib/sprzedaz";

/** Zdania zaufania pod przyciskiem Kup: kto przyjmuje płatność i co z poprawkami. */
export default function ZaufanieZakupu({ id }: { id: string }) {
  const o = OFERTA[id];
  const wdrozenie = poZaplacie(id, o).startsWith("Dostajesz potwierdzenie mailem");
  return (
    <>
      {wdrozenie && " 30 dni poprawek po wdrożeniu bez opłat."}
      <span className="mt-1 block">
        Płatność przez Stripe, dane karty nie trafiają do FluxLab.
      </span>
    </>
  );
}
