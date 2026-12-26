import { stripe } from "@/lib/stripe";
import { WARIANTY_CRM, abonamentCrm, type WariantCrm } from "@/lib/modulyCrm";

/** Wartości metadata.plan z /api/crm-zakup. */
const PLAN: Record<string, WariantCrm> = { gotowy: "pilotaz", integracje: "integracje" };
const WDROZENIE_NETTO = 1;

export type ZamowienieCrm = {
  plan: string;
  konta: number;
  miesiecznie: number;
  pierwszaFaktura: number;
};

export function zamowienieZMetadanych(m: Record<string, string> | null | undefined): ZamowienieCrm | null {
  const wariant = PLAN[m?.plan ?? ""];
  const konta = Number(m?.uzytkownicy);
  if (!wariant || !Number.isInteger(konta) || konta < 1) return null;
  const { miesiecznie } = abonamentCrm(wariant, konta);
  return {
    plan: WARIANTY_CRM.find((w) => w.id === wariant)!.nazwa,
    konta,
    miesiecznie: Math.round(miesiecznie * 123) / 100,
    pierwszaFaktura: Math.round((miesiecznie + WDROZENIE_NETTO) * 123) / 100,
  };
}

/** Ukończone zamówienie FluxCRM ze Stripe albo null. */
export async function zamowienieCrm(sesja?: string): Promise<ZamowienieCrm | null> {
  if (!sesja || !/^cs_[A-Za-z0-9_]+$/.test(sesja)) return null;
  try {
    const s = await stripe(`checkout/sessions/${sesja}`);
    return s.status === "complete" ? zamowienieZMetadanych(s.metadata) : null;
  } catch {
    return null;
  }
}
