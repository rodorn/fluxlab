import type { Category } from "@/lib/categories";
import type { Poradnik } from "./typy";
import { poradnikiChatbot } from "./chatbot";
import { poradnikiIntegracje } from "./integracje";
import { poradnikiMvp } from "./mvp";
import { poradnikiProcesy } from "./procesy";
import { poradnikiSklepy } from "./sklepy";
import { poradnikiStrony } from "./strony";
import { poradnikiWspolpracaIt } from "./wspolpraca-it";

export const wszystkiePoradniki: Poradnik[] = [
  ...poradnikiProcesy,
  ...poradnikiIntegracje,
  ...poradnikiSklepy,
  ...poradnikiChatbot,
  ...poradnikiMvp,
  ...poradnikiStrony,
  ...poradnikiWspolpracaIt,
];

export const poradnikPoSlugu = (slug: string) => wszystkiePoradniki.find((p) => p.slug === slug);

const KLASTRY: Record<Poradnik["klaster"], { name: string; description: string }> = {
  procesy: { name: "Poradniki: procesy", description: "Które procesy automatyzować, jak je mapować i ile to kosztuje." },
  integracje: { name: "Poradniki: integracje", description: "Webhooki, API, n8n, Make i monitoring automatyzacji." },
  sklepy: { name: "Poradniki: sklepy online", description: "Integracje sklepu z hurtowniami, kurierami, Allegro i fakturami." },
  chatbot: { name: "Poradniki: chatbot AI", description: "Chatbot w firmie: baza wiedzy, RODO, leady i mierzenie skuteczności." },
  mvp: { name: "Poradniki: MVP aplikacji", description: "Jak zaplanować, wycenić i zbudować pierwszą wersję aplikacji." },
  strony: { name: "Poradniki: strony internetowe", description: "Strona firmowa: zakres, koszt, SEO i szybkość." },
  "wspolpraca-it": { name: "Poradniki: współpraca z IT", description: "Etat, B2B czy software house: jak wybrać wykonawcę i rozliczać pracę." },
};

export const poradnikiKategorie: Category[] = (Object.keys(KLASTRY) as Poradnik["klaster"][]).map((k) => ({
  name: KLASTRY[k].name,
  slug: `poradniki-${k}`,
  description: KLASTRY[k].description,
  articles: wszystkiePoradniki
    .filter((p) => p.klaster === k)
    .map((p) => ({ href: `/strefa-wiedzy/${p.slug}`, title: p.tytul, description: p.opis, bezOkladki: true as const })),
}));
