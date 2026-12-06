export const WARIANTY_HAKA = ["strony", "audyt", "telefon"] as const;
export type WariantHaka = (typeof WARIANTY_HAKA)[number];

/** Hak na stronie głównej zależny od źródła i urządzenia: firmy z mailingu B2B
 *  i LinkedIna mają już stronę (audyt z ceną naprawy), ruch z mediów
 *  społecznościowych na telefonie dostaje krótką ofertę z polem na numer,
 *  reszta (Google, wejścia bezpośrednie) ofertę strony z ceną. */
export function wybierzWariant(utm: string, referer: string, ua: string): WariantHaka {
  const z = `${utm} ${referer}`.toLowerCase();
  if (/b2b|linkedin|lnkd\.in|mail|newsletter|com\.google\.android\.gm/.test(z)) return "audyt";
  const telefon = /Mobile|Android|iPhone/i.test(ua);
  if (telefon && /facebook|fb|instagram|threads|youtube|tiktok|meta|\bx\b|t\.co/.test(z)) return "telefon";
  return "strony";
}
