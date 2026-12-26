import { stripe } from "@/lib/stripe";
import { MODULY_CRM, WARIANTY_CRM, abonamentCrm, type WariantCrm } from "@/lib/modulyCrm";

/** Wartości metadata.plan z /api/crm-zakup. */
const PLAN: Record<string, WariantCrm> = { gotowy: "pilotaz", integracje: "integracje" };
const WDROZENIE_NETTO = 1;

export type ZamowienieCrm = {
  plan: string;
  konta: number;
  moduly: string[];
  miesiecznie: number;
  pierwszaFaktura: number;
};

export function zamowienieZMetadanych(m: Record<string, string> | null | undefined): ZamowienieCrm | null {
  const wariant = PLAN[m?.plan ?? ""];
  const konta = Number(m?.uzytkownicy);
  if (!wariant || !Number.isInteger(konta) || konta < 1) return null;
  const ids = (m?.dodatki ?? "").split(",").filter((id) => MODULY_CRM.some((x) => x.id === id));
  const { miesiecznie } = abonamentCrm(wariant, konta, ids);
  return {
    plan: WARIANTY_CRM.find((w) => w.id === wariant)!.nazwa,
    konta,
    moduly: MODULY_CRM.filter((x) => ids.includes(x.id)).map((x) => x.nazwa),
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
