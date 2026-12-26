import { createHash } from "node:crypto";
import { dane } from "@/lib/fl-dane";

const baza = dane("limity");

/** Dobowy limit wywołań modelu w darmowym narzędziu, na osobę i łącznie. Zwraca komunikat
 *  odmowy albo null. Zapis idzie przed ostatnim liczeniem, żeby równoległe zapytania nie
 *  przekroczyły progu. Gdy licznik nie działa, narzędzie odmawia. */
export async function odmowaDobowa(
  req: Request,
  narzedzie: string,
  progi: { osoba: number; razem: number },
  wywolan = 1,
): Promise<string | null> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "nieznany";
  const od = new Date().toISOString().slice(0, 10);
  const klucz = createHash("sha256")
    .update(`${od}|${ip}|${process.env.DANE_SEKRET ?? ""}`)
    .digest("hex")
    .slice(0, 32);
  const przekroczony = async (dodatkowo: number) => {
    const [osoba, razem] = await Promise.all([
      baza.licz(narzedzie, { od, klucz }),
      baza.licz(narzedzie, { od }),
    ]);
    if (osoba + dodatkowo > progi.osoba) {
      return "To już dzienny limit w tym narzędziu. Napisz do nas, pokażemy więcej.";
    }
    if (razem + dodatkowo > progi.razem) {
      return "Narzędzie wyczerpało dzisiejszy limit. Napisz do nas, zrobimy to dla Ciebie ręcznie.";
    }
    return null;
  };
  try {
    const przed = await przekroczony(wywolan);
    if (przed) return przed;
    for (let i = 0; i < wywolan; i++) await baza.dodaj(narzedzie, { klucz, dane: {} });
    return await przekroczony(0);
  } catch (e) {
    console.error("limit-dobowy", narzedzie, e);
    return "Narzędzie jest chwilowo niedostępne. Spróbuj za chwilę.";
  }
}
