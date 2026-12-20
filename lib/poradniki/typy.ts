export type Tabela = { naglowki: string[]; wiersze: string[][]; podpis?: string };

export type Sekcja = {
  /** Nagłówek h2, konkretny, bez „Wstęp” i „Podsumowanie”. */
  h: string;
  /** Akapity, zwykły tekst (bez HTML i markdown). */
  p: string[];
  /** Lista punktowana pod akapitami. */
  lista?: string[];
  /** Lista numerowana (kroki). */
  kroki?: string[];
  tabela?: Tabela;
  /** Blok kodu lub konfiguracji (monospace), wiele linii. */
  kod?: string;
  /** Wyróżniona uwaga lub wskazówka praktyczna, jedno–dwa zdania. */
  uwaga?: string;
};

export type Poradnik = {
  /** Adres: /strefa-wiedzy/<slug>. Małe litery, myślniki, bez polskich znaków. */
  slug: string;
  /** Tytuł strony i h1, do 70 znaków. */
  tytul: string;
  /** Jedno słowo lub fraza z tytułu, wyróżniona kolorem w h1. Musi występować w tytule dosłownie. */
  akcent: string;
  /** Meta description 120–160 znaków, z konkretem (liczba, wynik, rozstrzygnięcie). */
  opis: string;
  /** Dwa–trzy zdania pod h1: odpowiedź od razu, bez „w tym artykule”. */
  lead: string;
  klaster: "procesy" | "integracje" | "sklepy" | "chatbot" | "mvp" | "strony" | "wspolpraca-it";
  /** Motyw ilustracji SVG w hero: dobierz najbliższy treści. */
  ilustracja: "przeplyw" | "polaczenia" | "sklep" | "rozmowa" | "kroki" | "strona" | "zespol";
  opublikowano: string;
  sekcje: Sekcja[];
  faq: { q: string; a: string }[];
  /** Adresy powiązanych podstron fluxlab.pl (istniejące narzędzia, usługi, inne teksty). 2–5 sztuk. */
  powiazane: { href: string; tytul: string }[];
  /** Wezwanie na końcu: do narzędzia lub usługi. */
  cta: { tytul: string; opis: string; href: string; przycisk: string };
  oferta?: { tytul: string; tekst: string; href: string; przycisk: string };
};
