// Zrodlo wejscia z kampanii (link partnera, reklama) trzeba pamietac dluzej
// niz jedna odslone: widz z YouTube wchodzi na strone glowna, czyta oferte i
// dopiero na /kontakt wypelnia formularz, a wtedy w adresie nie ma juz utm.
// Bez tego nie da sie policzyc prowizji partnera. Zapamietujemy wejscia z utm_medium albo
// z utm_source spoza listy oznaczen wewnetrznych (narzedzie, bramka itp.), bo
// te nie moga nadpisac zrodla zewnetrznego. Waznosc 90 dni = okno
// prowizji w umowach z partnerami.

export interface UtmFields {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landing_page: string;
  referrer: string;
  gclid: string;
  gbraid: string;
  fbclid: string;
  wbraid: string;
}

const KLUCZ = "fl_zrodlo";
// Oznaczenia linków wewnętrznych strony: nie są źródłem wejścia.
const WEWNETRZNE = new Set([
  "narzedzie",
  "bramka",
  "czat",
  "wycena_ai",
  "produkty",
  "lista-ksef-2027",
  "abonament-ceny",
  "wiedza",
]);
const WAZNOSC_MS = 90 * 24 * 60 * 60 * 1000;

export const PUSTE_UTM: UtmFields = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  landing_page: "",
  referrer: "",
  gclid: "",
  gbraid: "",
  fbclid: "",
  wbraid: "",
};

function zAdresu(): UtmFields {
  const p = new URLSearchParams(window.location.search);
  return {
    utm_source: p.get("utm_source") ?? "",
    utm_medium: p.get("utm_medium") ?? "",
    utm_campaign: p.get("utm_campaign") ?? "",
    utm_term: p.get("utm_term") ?? "",
    utm_content: p.get("utm_content") ?? "",
    landing_page: window.location.pathname,
    referrer: document.referrer ?? "",
    gclid: p.get("gclid") ?? "",
    gbraid: p.get("gbraid") ?? "",
    fbclid: p.get("fbclid") ?? "",
    wbraid: p.get("wbraid") ?? "",
  };
}

export function zapamietajZrodlo(): void {
  if (typeof window === "undefined") return;
  const teraz = zAdresu();
  if (!teraz.utm_source) {
    if (teraz.gclid || teraz.gbraid || teraz.wbraid || teraz.fbclid)
      try {
        const z = JSON.parse(localStorage.getItem(KLUCZ) ?? "{}");
        localStorage.setItem(
          KLUCZ,
          JSON.stringify({
            ...z,
            gclid: teraz.gclid,
            gbraid: teraz.gbraid,
            fbclid: teraz.fbclid,
            wbraid: teraz.wbraid,
            czas: z.czas ?? Date.now(),
          }),
        );
      } catch {}
    else if (teraz.referrer)
      // Wejscie z wynikow Google i innych stron bez utm: bez tego po
      // przejsciu na druga strone formularz widzi tylko odsylacz fluxlab.pl.
      // Nie nadpisuje zrodla z utm ani z reklamy.
      try {
        const z = zapamietane();
        if (
          new URL(teraz.referrer).hostname !== window.location.hostname &&
          !(z && (z.utm_source || z.gclid || z.gbraid || z.wbraid || z.fbclid))
        )
          localStorage.setItem(
            KLUCZ,
            JSON.stringify({ ...teraz, czas: Date.now() }),
          );
      } catch {}
    return;
  }
  if (!teraz.utm_medium && WEWNETRZNE.has(teraz.utm_source)) return;
  // Kopia w ciasteczku dla formularzy, ktore nie wysylaja utm w tresci
  // (narzedzia, koszyk): /api/contact czyta ja, gdy body nie ma zrodla.
  document.cookie = `${KLUCZ}=${encodeURIComponent(
    JSON.stringify({
      utm_source: teraz.utm_source,
      utm_medium: teraz.utm_medium,
      utm_campaign: teraz.utm_campaign,
      landing_page: teraz.landing_page,
    }),
  )}; path=/; max-age=${WAZNOSC_MS / 1000}; samesite=lax`;
  try {
    localStorage.setItem(KLUCZ, JSON.stringify({ ...teraz, czas: Date.now() }));
  } catch {
    /* zablokowana pamiec: zostaje atrybucja z biezacego adresu */
  }
}

function zapamietane(): UtmFields | null {
  try {
    const z = JSON.parse(localStorage.getItem(KLUCZ) ?? "null");
    if (!z || Date.now() - Number(z.czas) > WAZNOSC_MS) return null;
    return { ...PUSTE_UTM, ...z };
  } catch {
    return null;
  }
}

export function readUtm(): UtmFields {
  if (typeof window === "undefined") return { ...PUSTE_UTM };
  zapamietajZrodlo();
  const teraz = zAdresu();
  const z = zapamietane();
  if (!z) return teraz;
  // Zrodlo zewnetrzne wygrywa, a wewnetrzne oznaczenie biezacej strony
  // (np. utm_source=narzedzie) zostaje w utm_content, zeby nie zniknelo.
  const wewn =
    teraz.utm_source && teraz.utm_source !== z.utm_source
      ? `wewn:${teraz.utm_source}${teraz.utm_campaign ? "/" + teraz.utm_campaign : ""}`
      : "";
  return {
    ...z,
    utm_content: [z.utm_content, wewn].filter(Boolean).join(" "),
    referrer: z.referrer || teraz.referrer,
    gclid: teraz.gclid || z.gclid,
    gbraid: teraz.gbraid || z.gbraid,
    fbclid: teraz.fbclid || z.fbclid,
    wbraid: teraz.wbraid || z.wbraid,
  };
}
