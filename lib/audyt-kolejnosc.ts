type Pozycja = {
  klucz?: string;
  obszar?: string;
  waga: "krytyczne" | "wazne" | "drobne";
  koszt?: number;
};

const WAGA = { krytyczne: 0, wazne: 1, drobne: 2 } as const;
const WIDZI_KLIENT = new Set(["szybkosc", "mobile", "seo", "dostepnosc", "zapytania", "sklep"]);

/** Brak CRM to sprawa firmy, nie błąd strony, więc stoi za wszystkimi krytycznymi i ważnymi. */
const miejsce = (x: Pozycja) => (x.klucz === "formularz_bez_crm" ? 2 : WAGA[x.waga]);
const niewidoczne = (x: Pozycja) =>
  x.klucz !== "formularz_bez_crm" && WIDZI_KLIENT.has(x.obszar ?? "") ? 0 : 1;

/** Najpierw waga, potem to, co widzi klient firmy, na końcu koszt. */
export function porownajUstalenia(a: Pozycja, b: Pozycja): number {
  return (
    miejsce(a) - miejsce(b) ||
    niewidoczne(a) - niewidoczne(b) ||
    (b.koszt ?? 0) - (a.koszt ?? 0)
  );
}
