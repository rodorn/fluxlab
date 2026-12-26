import { odmien } from "./odmiana";

export type Terminy = {
  dniRobocze: number;
  /** Krytyczne i ważne. Brak w wynikach sprzed 26.12.2026: tam obowiązuje jeden termin. */
  dniWazne?: number;
};

export const dniRoboczych = (n: number) =>
  `${n} ${odmien(n, "dzień roboczy", "dni robocze", "dni roboczych")}`;

export const dwaTerminy = (t: Terminy): t is Required<Terminy> =>
  !!t.dniWazne && t.dniWazne < t.dniRobocze;

/** Termin naprawy jednym zdaniem, wszędzie tak samo. */
export function zdanieTerminu(t: Terminy): string {
  if (dwaTerminy(t))
    return `krytyczne i ważne błędy w ${dniRoboczych(t.dniWazne)}, całość z drobnymi poprawkami w ${dniRoboczych(t.dniRobocze)}`;
  return `całość w ${t.dniWazne === undefined ? "około " : ""}${dniRoboczych(t.dniRobocze)}`;
}

/** Formularz idzie do skrzynki, nie do CRM: osobna propozycja, poza ceną naprawy.
 *  Wyniki sprzed 26.12.2026 mają CRM na liście i w cenie, więc jej nie dostają. */
export function propozycjaCrm(
  z: { formularz: boolean; doSkrzynki: boolean; crm: unknown[] } | null | undefined,
  ustalenia: { klucz: string }[],
): boolean {
  return (
    !!z?.formularz &&
    z.doSkrzynki &&
    !z.crm.length &&
    !ustalenia.some((u) => u.klucz === "formularz_bez_crm")
  );
}
