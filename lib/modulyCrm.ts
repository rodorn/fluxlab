/** Warianty FluxCRM, wspólne dla konfiguratora /wlasny-crm i wyceny PDF.
 *  Wdrożenie 1 zł, CRM zarabia na abonamencie (Paweł 25.10.2026). Moduły AI zdjęte
 *  ze sprzedaży 26.12.2026: nie działały na żadnym koncie klienta. */

export type WariantCrm = "pilotaz" | "integracje";

export const WARIANTY_CRM: {
  id: WariantCrm;
  nazwa: string;
  opis: string;
  abonament: number;
}[] = [
  {
    id: "pilotaz",
    nazwa: "Gotowy CRM",
    opis: "lejek, leady z formularza i poczty",
    abonament: 499,
  },
  {
    id: "integracje",
    nazwa: "Z integracjami",
    opis: "integracje i automatyzacje, jakich potrzebujesz",
    abonament: 1490,
  },
];

export const W_ABONAMENCIE = 3;
export const OSOBA_DODATKOWA = 99;


export function abonamentCrm(wariant: WariantCrm, osoby: number) {
  const baza = WARIANTY_CRM.find((w) => w.id === wariant)!.abonament;
  return {
    baza,
    miesiecznie: baza + Math.max(0, osoby - W_ABONAMENCIE) * OSOBA_DODATKOWA,
  };
}
