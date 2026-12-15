// Zgloszenie zdarzenia do wlasnego licznika. Powstalo, bo licznik mierzyl
// wylacznie odslony, wiec o narzedziach wiedzielismy tylko tyle, ze ktos
// otworzyl strone. Z tego nie da sie odczytac, czy ktokolwiek nacisnal
// przycisk, a to jest jedyna liczba, na ktorej da sie oprzec decyzje o
// platnej wersji.
export function zglosZdarzenie(zdarzenie: string, sciezka?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("fl:zdarzenie", { detail: zdarzenie }));
  // Przeglądarka sterowana skryptem, czyli moje własne sprawdzenia, nie jest
  // odwiedzającym. Patrz komentarz w LicznikWizyt.
  try {
    if (
      navigator.webdriver ||
      /HeadlessChrome|Puppeteer|Playwright|Lighthouse|InspectionTool|bot|crawler|spider/i.test(
        navigator.userAgent,
      )
    ) {
      return;
    }
  } catch {
    /* brak navigatora: liczymy normalnie */
  }
  try {
    if (/[?&]utm_source=test_fl\b/.test(location.search)) return;
    if (localStorage.getItem("fl_nie_licz") === "1") return;
  } catch {
    /* zablokowana pamięć: liczymy normalnie */
  }
  let sesja = "";
  try {
    const k = "fl_sesja";
    sesja = sessionStorage.getItem(k) ?? "";
    if (!sesja) {
      sesja = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem(k, sesja);
    }
  } catch {
    sesja = "";
  }
  let wejscie: { zrodlo?: string; kampania?: string; tresc?: string; medium?: string } = {};
  try {
    wejscie = JSON.parse(sessionStorage.getItem("fl_wejscie") ?? "{}");
  } catch {
    wejscie = {};
  }
  // Licznik nigdy nie moze popsuc dzialania narzedzia, wiec bledy sa
  // pomijane i nie ma tu zadnego await.
  fetch("/api/wizyta", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sciezka: sciezka ?? window.location.pathname,
      sesja,
      zrodlo: wejscie.zrodlo ?? "",
      kampania: wejscie.kampania ?? "",
      tresc: wejscie.tresc ?? "",
      medium: wejscie.medium ?? "",
      telefon: window.matchMedia("(max-width: 640px)").matches,
      zdarzenie,
    }),
    keepalive: true,
  }).catch(() => {});
}

/** Przedział czasu od wejścia na stronę w tej sesji, do zdarzeń kup_czas_*.
 *  Znacznik fl_t0 ustawia LicznikWizyt przy pierwszej odsłonie. */
export function przedzialOdWejscia(): string {
  try {
    const t0 = Number(sessionStorage.getItem("fl_t0"));
    if (!t0) return "nieznany";
    const s = (Date.now() - t0) / 1000;
    if (s < 30) return "do30s";
    if (s < 120) return "do2m";
    if (s < 300) return "do5m";
    if (s < 900) return "do15m";
    return "ponad15m";
  } catch {
    return "nieznany";
  }
}

/** Wysłany formularz: jedno wspólne zdarzenie do liczenia współczynnika
 *  oraz zdarzenie z typem formularza (lead_<typ>) do rozbicia. */
export function zglosFormularz(typ: string): void {
  zglosZdarzenie("formularz_wyslany");
  zglosZdarzenie(`lead_${typ}`);
}
