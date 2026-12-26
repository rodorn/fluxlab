/** Wycena strony w konfiguratorze /strony-www i w wycenie PDF. Jedno źródło cen,
 *  żeby konfigurator i dokument liczyły tak samo. Ceny netto, orientacyjne.
 *  Podstrona ponad pakiet: 150 zł, bo kolejne powstają z szablonu w CMS. Strona
 *  jak FINREAL (35 podstron, blog, kalkulator, przeniesienie treści) wychodzi
 *  ok. 9 900 zł (decyzja Pawła 25.10.2026). Płatności jak dodatek na /landing-z-platnoscia
 *  (790 zł), każdy język 30% strony, bo to tłumaczenie i kopia każdej podstrony.
 *  Opieka jak w cenniku /strony-www: 300, 600 albo 1 280 zł miesięcznie.
 *  Chatbot: tylko opłata miesięczna, bez wdrożenia (decyzja Pawła 25.10.2026).
 *  Dodatki AI do sklepu na wzór Luigi's Box, tylko co miesiąc (Paweł 25.10.2026).
 *  Strona z CMS start 3 900 zł, do 8 podstron, 4 dni (decyzja Pawła 15.11.2026, karta b84231b1). */

export type Rodzaj = {
  id: string;
  nazwa: string;
  opis: string;
  cena: number;
  podstron: number;
  dni: number;
  /** Ile podstron ma teksty w cenie (decyzja 26.12.2026); brak (sklep) = teksty płatne od pierwszej. */
  tekstyWCenie?: number;
  /** Co zwykle wchodzi w pakiet podstron. */
  przyklad: string;
};

export const RODZAJE: Rodzaj[] = [
  {
    id: "lp",
    nazwa: "Landing page",
    opis: "Jedna podstrona, formularz podpięty do CRM, hosting w cenie wdrożenia.",
    cena: 490,
    podstron: 1,
    tekstyWCenie: 1,
    dni: 2,
    przyklad: "jedna strona: oferta, argumenty, formularz kontaktowy",
  },
  {
    id: "landing",
    nazwa: "Strona w 2 dni, do 5 podstron",
    opis: "Formularz i kalendarz spotkań.",
    cena: 1050,
    podstron: 5,
    tekstyWCenie: 5,
    dni: 2,
    przyklad: "strona główna, oferta, o nas, realizacje, kontakt",
  },
  {
    id: "cmsstart",
    nazwa: "Strona z CMS start",
    opis: "Do 8 podstron, panel edycji tekstów. Bez bloga i Profilu Google. Teksty na 5 podstron w cenie, każda następna 150 zł netto.",
    cena: 3900,
    podstron: 8,
    tekstyWCenie: 5,
    dni: 4,
    przyklad: "do tego osobne podstrony trzech głównych usług",
  },
  {
    id: "firmowa",
    nazwa: "Strona firmowa z CMS",
    opis: "Do 15 podstron, blog, panel edycji, Profil Google. Teksty na 5 podstron w cenie, każda następna 150 zł netto.",
    cena: 5900,
    podstron: 15,
    tekstyWCenie: 5,
    dni: 5,
    przyklad: "do tego osobna podstrona każdej usługi, cennik, pytania, zespół",
  },
  {
    id: "sklep",
    nazwa: "Sklep z integracją",
    opis: "Katalog, płatności, kurier i faktury.",
    cena: 9900,
    podstron: 15,
    dni: 7,
    przyklad: "kategorie, koszyk, konto klienta, regulamin; produkty nie są liczone",
  },
];

export const ZA_PODSTRONE = 150;
export const MAX_PODSTRON = 50;

export type OpcjaStrony = {
  nazwa: string;
  /** Rodzaje strony, w których opcja jest już w cenie. */
  wCenie: string[];
  cena: number;
  /** Rodzaje strony, w których opcję można wybrać; brak = wszystkie. */
  tylko?: string[];
  /** Opłata co miesiąc, poza sumą wdrożenia. */
  miesiecznie?: number;
};

export const OPCJE_STRONY: Record<string, OpcjaStrony> = {
  crm: {
    nazwa: "Formularz podpięty do CRM",
    wCenie: ["lp", "landing", "cmsstart", "firmowa", "sklep"],
    cena: 0,
  },
  rezerwacje: {
    nazwa: "Kalendarz spotkań i rezerwacje",
    wCenie: ["landing", "cmsstart", "firmowa", "sklep"],
    tylko: ["landing", "cmsstart", "firmowa", "sklep"],
    cena: 0,
  },
  cms: {
    nazwa: "Panel do edycji treści (CMS)",
    wCenie: ["cmsstart", "firmowa", "sklep"],
    tylko: ["landing", "cmsstart", "firmowa", "sklep"],
    cena: 1500,
  },
  blog: { nazwa: "Blog", wCenie: ["firmowa"], tylko: ["landing", "cmsstart", "firmowa", "sklep"], cena: 1200 },
  platnosci: { nazwa: "Płatności online", wCenie: ["sklep"], cena: 790 },
  projekt: { nazwa: "Indywidualny projekt graficzny", wCenie: [], cena: 1500 },
  migracja: {
    nazwa: "Przeniesienie treści ze starej strony z przekierowaniami",
    wCenie: [],
    cena: 290,
  },
  kalkulator: {
    nazwa: "Kalkulator lub konfigurator dla klienta",
    wCenie: [],
    cena: 690,
  },
  chatbot: {
    nazwa: "Chatbot AI na bazie wiedzy o firmie",
    wCenie: [],
    cena: 0,
    miesiecznie: 199,
  },
  szukaj: {
    nazwa: "Wyszukiwarka AI: literówki, synonimy, podpowiedzi",
    wCenie: [],
    tylko: ["sklep"],
    cena: 0,
    miesiecznie: 149,
  },
  polecane: {
    nazwa: "Polecane produkty i kolejność w kategoriach",
    wCenie: [],
    tylko: ["sklep"],
    cena: 0,
    miesiecznie: 149,
  },
  asystent: {
    nazwa: "Asystent zakupowy AI na bazie katalogu",
    wCenie: [],
    tylko: ["sklep"],
    cena: 0,
    miesiecznie: 199,
  },
};

/** Przykład dla liczby podstron na suwaku konfiguratora. */
export const przykladPodstron = (n: number) =>
  n <= 5
    ? RODZAJE[1].przyklad
    : n <= 15
      ? `strona główna, kontakt i ${n - 2} podstron z usługami, cennikiem i pytaniami`
      : `jak FINREAL: 35 podstron, w tym 21 z ofertą kredytów, zespół, kalkulator i regulaminy`;

export const TRESCI = [
  { id: "mam", nazwa: "Mam gotowe teksty", zaPodstrone: 0 },
  { id: "poprawki", nazwa: "Teksty do poprawy", zaPodstrone: 60 },
  { id: "piszemy", nazwa: "Teksty piszemy od zera", zaPodstrone: 150 },
] as const;

export const TEKSTY_ZAKRES =
  "Krótkie teksty o firmie i usługach piszemy po 15 minutach rozmowy albo na podstawie wizytówki Google. Artykuły na blog i tłumaczenia liczymy osobno.";

export const PRODUKTY = [
  { id: "do100", nazwa: "do 100", cena: 0 },
  { id: "do1000", nazwa: "do 1 000 (import z pliku)", cena: 1500 },
  { id: "hurtownia", nazwa: "ponad 1 000 albo z hurtowni", cena: 3900 },
] as const;

export const OPIEKA = [
  { cena: 0, nazwa: "Bez opieki" },
  {
    cena: 300,
    nazwa: "Opieka 300 zł/mies.",
    opis: "2 poprawki na kwartał, monitoring",
  },
  {
    cena: 600,
    nazwa: "Opieka 600 zł/mies.",
    opis: "5 poprawek na kwartał, monitoring",
  },
  {
    cena: 1280,
    nazwa: "Opieka 1 280 zł/mies.",
    opis: "10 poprawek na kwartał, monitoring",
  },
] as const;

export const JEZYK_PROCENT = 0.3;
export const MAX_JEZYKOW = 3;

export type KonfiguracjaStrony = {
  r: string;
  o: string[];
  /** Liczba podstron, języki dodatkowe, treści, produkty, opieka miesięczna. */
  p?: number;
  j?: number;
  tr?: string;
  pr?: string;
  op?: number;
};

export type PozycjaWyceny = { nazwa: string; opis?: string; netto: number };

export type WynikWyceny = {
  rodzaj: Rodzaj;
  pozycje: PozycjaWyceny[];
  wCenie: string[];
  suma: number;
  miesiecznie: number;
  abonamenty: PozycjaWyceny[];
  dni: number;
};

const sto = (n: number) => Math.round(n / 100) * 100;

export function wycenStrone(k: KonfiguracjaStrony): WynikWyceny | null {
  const rodzaj = RODZAJE.find((r) => r.id === k.r);
  if (!rodzaj) return null;
  const p =
    rodzaj.id === "lp"
      ? 1
      : Math.min(MAX_PODSTRON, Math.max(1, Math.round(k.p ?? rodzaj.podstron)));
  const j = Math.min(MAX_JEZYKOW, Math.max(0, Math.round(k.j ?? 0)));
  const tresci = TRESCI.find((t) => t.id === k.tr) ?? TRESCI[0];
  const produkty =
    rodzaj.id === "sklep"
      ? (PRODUKTY.find((x) => x.id === k.pr) ?? PRODUKTY[0])
      : null;
  const opieka = OPIEKA.find((o) => o.cena === k.op) ?? OPIEKA[0];
  const ponad = Math.max(0, p - rodzaj.podstron);

  const pozycje: PozycjaWyceny[] = [
    {
      nazwa: rodzaj.nazwa,
      opis: `Wdrożenie do ${rodzaj.podstron} podstron, hosting w cenie`,
      netto: rodzaj.cena,
    },
  ];
  if (ponad)
    pozycje.push({
      nazwa: `Dodatkowe podstrony: ${ponad}`,
      opis: `${ponad} × ${ZA_PODSTRONE} zł`,
      netto: ponad * ZA_PODSTRONE,
    });
  const strona = rodzaj.cena + ponad * ZA_PODSTRONE;
  if (j)
    pozycje.push({
      nazwa: `Dodatkowe języki: ${j}`,
      opis: `tłumaczenie i kopia ${p} podstron, ${JEZYK_PROCENT * 100}% strony za język`,
      netto: j * sto(strona * JEZYK_PROCENT),
    });
  const tekstyWCenie = Math.min(p, rodzaj.tekstyWCenie ?? 0);
  const tekstyPlatne = tresci.zaPodstrone ? p - tekstyWCenie : 0;
  if (tekstyPlatne)
    pozycje.push({
      nazwa: tresci.nazwa,
      opis: `${tekstyPlatne} × ${tresci.zaPodstrone} zł${tekstyWCenie ? `, pierwsze ${tekstyWCenie} podstron w cenie` : ""}`,
      netto: tekstyPlatne * tresci.zaPodstrone,
    });
  if (produkty?.cena)
    pozycje.push({
      nazwa: `Produkty: ${produkty.nazwa}`,
      netto: produkty.cena,
    });

  const wCenie = Object.values(OPCJE_STRONY)
    .filter((o) => o.wCenie.includes(rodzaj.id))
    .map((o) => o.nazwa);
  if (tresci.zaPodstrone && tekstyWCenie)
    wCenie.push(
      `Krótkie teksty o firmie i usługach${tekstyPlatne ? ` na ${tekstyWCenie} podstron` : ""}`,
    );
  const abonamenty: PozycjaWyceny[] = opieka.cena
    ? [{ nazwa: "Opieka nad stroną", netto: opieka.cena }]
    : [];
  for (const id of new Set(k.o)) {
    const o = OPCJE_STRONY[id];
    if (!o || o.wCenie.includes(rodzaj.id) || (o.tylko && !o.tylko.includes(rodzaj.id))) continue;
    if (o.cena) pozycje.push({ nazwa: o.nazwa, netto: o.cena });
    if (o.miesiecznie) abonamenty.push({ nazwa: o.nazwa, netto: o.miesiecznie });
  }

  const dni =
    rodzaj.dni +
    5 * (
    Math.ceil(ponad / 10) +
    (tresci.id === "piszemy" && tekstyPlatne ? 1 : 0) +
    (j ? 1 : 0) +
    (k.o.includes("projekt") ? 1 : 0) +
    (k.o.includes("chatbot") ? 1 : 0) +
    (produkty && produkty.cena ? 1 : 0));

  return {
    rodzaj,
    pozycje,
    wCenie,
    suma: pozycje.reduce((s, x) => s + x.netto, 0),
    miesiecznie: abonamenty.reduce((s, x) => s + x.netto, 0),
    abonamenty,
    dni,
  };
}

export const terminTekst = (dni: number) => `${dni} dni`;
