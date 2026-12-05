export type UslugaCookies = {
  id: string;
  nazwa: string;
  dostawca: string;
  kategoria: "analityka" | "marketing";
  cel: string;
  cookies: { nazwa: string; czas: string }[];
  polityka: string;
};

/** Dane według dokumentacji dostawców, stan na dzień DATA_USLUG. */
export const DATA_USLUG = "5 grudnia 2026";

export const USLUGI: UslugaCookies[] = [
  {
    id: "ga4",
    nazwa: "Google Analytics 4",
    dostawca: "Google Ireland Limited (Irlandia), Google LLC (USA)",
    kategoria: "analityka",
    cel: "Statystyki odwiedzin: liczba użytkowników, źródła ruchu, popularne podstrony.",
    cookies: [
      { nazwa: "_ga", czas: "2 lata" },
      { nazwa: "_ga_<ID>", czas: "2 lata" },
    ],
    polityka: "https://policies.google.com/privacy",
  },
  {
    id: "clarity",
    nazwa: "Microsoft Clarity",
    dostawca: "Microsoft Corporation (USA)",
    kategoria: "analityka",
    cel: "Mapy kliknięć i anonimizowane nagrania sesji, które pokazują, jak korzystasz ze strony.",
    cookies: [
      { nazwa: "_clck", czas: "1 rok" },
      { nazwa: "_clsk", czas: "1 dzień" },
      { nazwa: "MUID", czas: "13 miesięcy" },
    ],
    polityka: "https://privacy.microsoft.com/pl-pl/privacystatement",
  },
  {
    id: "hotjar",
    nazwa: "Hotjar",
    dostawca: "Hotjar Limited (Malta)",
    kategoria: "analityka",
    cel: "Mapy cieplne i analiza zachowania użytkowników na stronie.",
    cookies: [
      { nazwa: "_hjSessionUser_<ID>", czas: "1 rok" },
      { nazwa: "_hjSession_<ID>", czas: "30 minut" },
      { nazwa: "_hjFirstSeen", czas: "30 minut" },
    ],
    polityka: "https://www.hotjar.com/legal/policies/privacy/",
  },
  {
    id: "gads",
    nazwa: "Google Ads",
    dostawca: "Google Ireland Limited (Irlandia), Google LLC (USA)",
    kategoria: "marketing",
    cel: "Mierzenie skuteczności reklam Google i remarketing, czyli reklamy dopasowane do wcześniejszej wizyty.",
    cookies: [
      { nazwa: "_gcl_au", czas: "90 dni" },
      { nazwa: "_gcl_aw", czas: "90 dni" },
      { nazwa: "IDE (domena doubleclick.net)", czas: "13 miesięcy" },
    ],
    polityka: "https://policies.google.com/technologies/ads",
  },
  {
    id: "meta",
    nazwa: "Piksel Meta (Facebook, Instagram)",
    dostawca:
      "Meta Platforms Ireland Limited (Irlandia), Meta Platforms, Inc. (USA)",
    kategoria: "marketing",
    cel: "Mierzenie skuteczności reklam na Facebooku i Instagramie oraz remarketing.",
    cookies: [
      { nazwa: "_fbp", czas: "90 dni" },
      { nazwa: "_fbc", czas: "90 dni" },
    ],
    polityka: "https://www.facebook.com/privacy/policy/",
  },
  {
    id: "linkedin",
    nazwa: "LinkedIn Insight Tag",
    dostawca:
      "LinkedIn Ireland Unlimited Company (Irlandia), LinkedIn Corporation (USA)",
    kategoria: "marketing",
    cel: "Mierzenie skuteczności reklam na LinkedIn i remarketing.",
    cookies: [
      { nazwa: "bcookie", czas: "1 rok" },
      { nazwa: "lidc", czas: "1 dzień" },
      { nazwa: "UserMatchHistory", czas: "30 dni" },
    ],
    polityka: "https://www.linkedin.com/legal/privacy-policy",
  },
  {
    id: "tiktok",
    nazwa: "Piksel TikTok",
    dostawca: "TikTok Technology Limited (Irlandia)",
    kategoria: "marketing",
    cel: "Mierzenie skuteczności reklam na TikToku i remarketing.",
    cookies: [{ nazwa: "_ttp", czas: "13 miesięcy" }],
    polityka: "https://www.tiktok.com/legal/page/eea/privacy-policy/pl",
  },
];

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export type DanePolityki = {
  firma: string;
  adres: string;
  nip: string;
  email: string;
  adresStrony: string;
  uslugi: string[];
};

/** Gotowa polityka cookies do wklejenia na stronę klienta (HTML bez stylów). */
export function politykaCookiesHtml(d: DanePolityki): string {
  const firma = esc(d.firma.trim() || "[nazwa firmy]");
  const adres = esc(d.adres.trim() || "[adres firmy]");
  const nip = d.nip.trim() ? `, NIP ${esc(d.nip.trim())}` : "";
  const email = esc(d.email.trim() || "[adres e-mail]");
  const strona = esc(d.adresStrony.trim() || "[adres strony]");
  const wybrane = USLUGI.filter((u) => d.uslugi.includes(u.id));
  const wiersze = (kat: "analityka" | "marketing") =>
    wybrane
      .filter((u) => u.kategoria === kat)
      .map(
        (u) =>
          `<tr><td>${esc(u.nazwa)}</td><td>${esc(u.dostawca)}</td><td>${esc(u.cel)}</td><td>${u.cookies.map((c) => `${esc(c.nazwa)} (${esc(c.czas)})`).join(", ")}</td><td><a href="${esc(u.polityka)}" rel="noopener noreferrer">polityka dostawcy</a></td></tr>`,
      )
      .join("\n");
  const tabela = (kat: "analityka" | "marketing") => {
    const w = wiersze(kat);
    return w
      ? `<table>\n<thead><tr><th>Usługa</th><th>Dostawca</th><th>Cel</th><th>Pliki cookies (czas przechowywania)</th><th>Informacje</th></tr></thead>\n<tbody>\n${w}\n</tbody>\n</table>`
      : "<p>Nie używamy cookies tej kategorii.</p>";
  };
  const usa = wybrane.length
    ? `<p>Dostawcy wymienionych usług mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, w szczególności w Stanach Zjednoczonych. Przekazanie odbywa się na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-US Data Privacy Framework) albo standardowych klauzul umownych, zgodnie z polityką prywatności danego dostawcy.</p>`
    : "";

  return `<h1>Polityka cookies</h1>
<p>Serwis ${strona} prowadzi ${firma}, ${adres}${nip}. Kontakt w sprawach danych osobowych i cookies: ${email}. Ostatnia aktualizacja: ${DATA_USLUG}.</p>

<h2>1. Czym są cookies</h2>
<p>Cookies to małe pliki zapisywane w Twoim urządzeniu podczas korzystania ze strony. Ta polityka obejmuje także podobne technologie, na przykład localStorage w przeglądarce.</p>

<h2>2. Podstawa prawna</h2>
<p>Zapisywanie informacji w Twoim urządzeniu i uzyskiwanie do nich dostępu wymaga Twojej zgody (art. 399 ustawy z dnia 12 lipca 2024 r. Prawo komunikacji elektronicznej), z wyjątkiem plików niezbędnych do działania strony. Dane osobowe przetwarzamy na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO), a zapis Twojego wyboru w cookies niezbędnych na podstawie prawnie uzasadnionego interesu administratora, czyli możliwości wykazania, że zgoda została udzielona lub odmówiona (art. 6 ust. 1 lit. f RODO w związku z art. 7 ust. 1 RODO).</p>

<h2>3. Cookies niezbędne</h2>
<p>Działają zawsze i nie wymagają zgody. Zapamiętują Twój wybór dotyczący cookies (localStorage, klucz fl_cookies_*, 12 miesięcy) i są potrzebne do działania strony.</p>

<h2>4. Cookies analityczne (tylko za zgodą)</h2>
<p>Pomagają zrozumieć, jak odwiedzający korzystają ze strony.</p>
${tabela("analityka")}

<h2>5. Cookies marketingowe (tylko za zgodą)</h2>
<p>Służą do mierzenia skuteczności reklam i do wyświetlania reklam dopasowanych do wcześniejszej wizyty.</p>
${tabela("marketing")}
${usa}

<h2>6. Twoja zgoda</h2>
<p>Przy pierwszej wizycie pytamy o zgodę. Przyciski „Akceptuję wszystkie” i „Odrzucam wszystkie” są równorzędne, a w ustawieniach szczegółowych możesz wybrać kategorie. Brak zgody nie ogranicza korzystania ze strony. Zgodę możesz zmienić lub wycofać w każdej chwili: <a href="#" data-fl-cookies-otworz>Ustawienia cookies</a>. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem. Po wycofaniu usuwamy cookies analityczne i marketingowe zapisane przez naszą stronę; cookies innych domen usuniesz w ustawieniach przeglądarki. Zgodę odnawiamy po 12 miesiącach albo po zmianie kategorii cookies na stronie.</p>

<h2>7. Dowód zgody</h2>
<p>Żeby wykazać, że zgoda została udzielona lub odmówiona, zapisujemy: losowy identyfikator przeglądarki (nie jest powiązany z Twoimi danymi), wybór, datę i godzinę, wersję baneru oraz adres podstrony. Nie zapisujemy adresu IP. Dane te przechowujemy do 3 lat. Narzędzie do zarządzania zgodami dostarcza nam Fluxlab (Paweł Iwanek, fluxlab.pl) jako podmiot przetwarzający na podstawie umowy powierzenia.</p>

<h2>8. Twoje prawa</h2>
<p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz prawo wycofania zgody w dowolnym momencie. Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa). W tych sprawach napisz na ${email}.</p>

<h2>9. Ustawienia przeglądarki</h2>
<p>Cookies możesz też usuwać i blokować w ustawieniach przeglądarki. Zablokowanie cookies niezbędnych może utrudnić korzystanie ze strony.</p>`;
}
