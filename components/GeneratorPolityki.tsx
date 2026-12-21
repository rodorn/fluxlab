"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { USLUGI } from "@/lib/cookies-uslugi";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Kat = "analityka" | "marketing" | "osadzenia" | "ochrona" | "odbiorca";

type Narzedzie = {
  id: string;
  nazwa: string;
  dostawca: string;
  kat: Kat;
  cel: string;
  cookies?: { nazwa: string; czas: string }[];
  pozaEog?: boolean;
  grupa: string;
};

const NARZEDZIA: Narzedzie[] = [
  ...USLUGI.map(
    (u): Narzedzie => ({
      id: u.id,
      nazwa: u.nazwa,
      dostawca: u.dostawca,
      kat: u.kategoria,
      cel: u.cel,
      cookies: u.cookies,
      pozaEog: /USA/.test(u.dostawca) || u.id === "tiktok",
      grupa: u.kategoria === "analityka" ? "Statystyki" : "Reklama",
    }),
  ),
  {
    id: "youtube",
    nazwa: "Filmy YouTube",
    dostawca: "Google Ireland Limited (Irlandia), Google LLC (USA)",
    kat: "osadzenia",
    cel: "Odtwarzanie filmów osadzonych na stronie.",
    cookies: [
      { nazwa: "VISITOR_INFO1_LIVE", czas: "6 miesięcy" },
      { nazwa: "YSC", czas: "do końca sesji" },
    ],
    pozaEog: true,
    grupa: "Treści zewnętrzne",
  },
  {
    id: "vimeo",
    nazwa: "Filmy Vimeo",
    dostawca: "Vimeo.com, Inc. (USA)",
    kat: "osadzenia",
    cel: "Odtwarzanie filmów osadzonych na stronie.",
    cookies: [{ nazwa: "vuid", czas: "2 lata" }],
    pozaEog: true,
    grupa: "Treści zewnętrzne",
  },
  {
    id: "mapy",
    nazwa: "Mapa Google",
    dostawca: "Google Ireland Limited (Irlandia), Google LLC (USA)",
    kat: "osadzenia",
    cel: "Wyświetlenie mapy dojazdu.",
    cookies: [{ nazwa: "NID", czas: "6 miesięcy" }],
    pozaEog: true,
    grupa: "Treści zewnętrzne",
  },
  {
    id: "fbwtyczka",
    nazwa: "Wtyczka Facebooka",
    dostawca: "Meta Platforms Ireland Limited (Irlandia)",
    kat: "osadzenia",
    cel: "Wyświetlenie posts, polubień albo komentarzy z Facebooka.",
    cookies: [{ nazwa: "fr, datr", czas: "do 2 lat" }],
    pozaEog: true,
    grupa: "Treści zewnętrzne",
  },
  {
    id: "recaptcha",
    nazwa: "Google reCAPTCHA",
    dostawca: "Google Ireland Limited (Irlandia), Google LLC (USA)",
    kat: "ochrona",
    cel: "Ochrona formularzy przed spamem i botami.",
    cookies: [{ nazwa: "_GRECAPTCHA", czas: "6 miesięcy" }],
    pozaEog: true,
    grupa: "Bezpieczeństwo",
  },
  {
    id: "smartsupp",
    nazwa: "Czat Smartsupp",
    dostawca: "Smartsupp.com, s.r.o. (Czechy)",
    kat: "osadzenia",
    cel: "Rozmowa z nami na czacie.",
    cookies: [{ nazwa: "ssupp.vid, ssupp.visits", czas: "6 miesięcy" }],
    grupa: "Czat",
  },
  {
    id: "tawk",
    nazwa: "Czat tawk.to",
    dostawca: "tawk.to inc. (USA)",
    kat: "osadzenia",
    cel: "Rozmowa z nami na czacie.",
    cookies: [{ nazwa: "TawkConnectionTime, twk_uuid", czas: "do 6 miesięcy" }],
    pozaEog: true,
    grupa: "Czat",
  },
  {
    id: "livechat",
    nazwa: "Czat LiveChat",
    dostawca: "Text S.A. (Wrocław)",
    kat: "osadzenia",
    cel: "Rozmowa z nami na czacie.",
    cookies: [{ nazwa: "__lc_cid, __lc_cst", czas: "2 lata" }],
    grupa: "Czat",
  },
  {
    id: "tidio",
    nazwa: "Czat Tidio",
    dostawca: "Tidio LLC (USA)",
    kat: "osadzenia",
    cel: "Rozmowa z nami na czacie.",
    cookies: [{ nazwa: "tidio_state_*", czas: "do usunięcia" }],
    pozaEog: true,
    grupa: "Czat",
  },
  ...(
    [
      ["mailchimp", "Mailchimp", "The Rocket Science Group LLC (USA)", true],
      ["mailerlite", "MailerLite", "MailerLite Limited (Irlandia)", false],
      ["getresponse", "GetResponse", "GetResponse S.A. (Gdańsk)", false],
      ["freshmail", "FreshMail", "FreshMail sp. z o.o. (Kraków)", false],
      ["brevo", "Brevo", "Sendinblue SAS (Francja)", false],
    ] as const
  ).map(
    ([id, nazwa, dostawca, pozaEog]): Narzedzie => ({
      id,
      nazwa,
      dostawca,
      kat: "odbiorca",
      cel: "Wysyłka newslettera.",
      pozaEog,
      grupa: "Newsletter",
    }),
  ),
  ...(
    [
      ["p24", "Przelewy24", "PayPro S.A. (Poznań)", false],
      ["payu", "PayU", "PayU S.A. (Poznań)", false],
      ["tpay", "Tpay", "Krajowy Integrator Płatności S.A. (Poznań)", false],
      ["stripe", "Stripe", "Stripe Payments Europe Limited (Irlandia)", true],
      [
        "paypal",
        "PayPal",
        "PayPal (Europe) S.à r.l. et Cie, S.C.A. (Luksemburg)",
        true,
      ],
    ] as const
  ).map(
    ([id, nazwa, dostawca, pozaEog]): Narzedzie => ({
      id,
      nazwa,
      dostawca,
      kat: "odbiorca",
      cel: "Obsługa płatności.",
      pozaEog,
      grupa: "Płatności",
    }),
  ),
  {
    id: "booksy",
    nazwa: "Booksy",
    dostawca: "Booksy International sp. z o.o. (Warszawa)",
    kat: "odbiorca",
    cel: "Rezerwacja wizyt.",
    grupa: "Rezerwacje",
  },
  {
    id: "calendly",
    nazwa: "Calendly",
    dostawca: "Calendly LLC (USA)",
    kat: "odbiorca",
    cel: "Umawianie spotkań.",
    pozaEog: true,
    grupa: "Rezerwacje",
  },
];

const GRUPY = [
  "Statystyki",
  "Reklama",
  "Treści zewnętrzne",
  "Bezpieczeństwo",
  "Czat",
  "Newsletter",
  "Płatności",
  "Rezerwacje",
];

type Cel = {
  id: string;
  n: string;
  wiersze: [string, string, string][];
};

const ROSZCZENIA = "do upływu terminu przedawnienia roszczeń";

const CELE: Cel[] = [
  {
    id: "formularz",
    n: "Formularz kontaktowy, e-mail, telefon",
    wiersze: [
      [
        "Odpowiedź na wiadomość z formularza, e-mail albo telefon",
        "art. 6 ust. 1 lit. f RODO (nasz uzasadniony interes: odpowiedź na pytanie), a gdy pytasz o ofertę przed zawarciem umowy: art. 6 ust. 1 lit. b RODO",
        "do 12 miesięcy od ostatniej wiadomości, a gdy zawrzemy umowę, tak jak dane klientów",
      ],
    ],
  },
  {
    id: "uslugi",
    n: "Zlecenia i umowy z klientami",
    wiersze: [
      [
        "Zawarcie i wykonanie umowy, kontakt w sprawie zlecenia",
        "art. 6 ust. 1 lit. b RODO (umowa)",
        `do wykonania umowy, potem ${ROSZCZENIA}`,
      ],
      [
        "Faktury i rozliczenia podatkowe",
        "art. 6 ust. 1 lit. c RODO w związku z ustawą o rachunkowości i Ordynacją podatkową",
        "5 lat od końca roku, w którym minął termin płatności podatku",
      ],
    ],
  },
  {
    id: "sklep",
    n: "Sklep internetowy",
    wiersze: [
      [
        "Realizacja zamówienia, płatność i dostawa",
        "art. 6 ust. 1 lit. b RODO (umowa sprzedaży)",
        `do realizacji zamówienia, potem ${ROSZCZENIA}`,
      ],
      [
        "Reklamacje, zwroty i odstąpienie od umowy",
        "art. 6 ust. 1 lit. c RODO w związku z ustawą o prawach konsumenta i Kodeksem cywilnym",
        `do rozpatrzenia sprawy, potem ${ROSZCZENIA}`,
      ],
    ],
  },
  {
    id: "konto",
    n: "Konto użytkownika",
    wiersze: [
      [
        "Prowadzenie konta na stronie",
        "art. 6 ust. 1 lit. b RODO (umowa o świadczenie usługi konta)",
        "do usunięcia konta",
      ],
    ],
  },
  {
    id: "newsletter",
    n: "Newsletter",
    wiersze: [
      [
        "Wysyłka newslettera",
        "art. 6 ust. 1 lit. a RODO (zgoda) oraz art. 398 Prawa komunikacji elektronicznej",
        "do wypisania się albo wycofania zgody",
      ],
    ],
  },
  {
    id: "rezerwacje",
    n: "Rezerwacje wizyt",
    wiersze: [
      [
        "Rezerwacja terminu i przypomnienie o wizycie",
        "art. 6 ust. 1 lit. b RODO (umowa)",
        `do wykonania usługi, potem ${ROSZCZENIA}`,
      ],
    ],
  },
  {
    id: "opinie",
    n: "Opinie i komentarze",
    wiersze: [
      [
        "Publikacja opinii i komentarzy",
        "art. 6 ust. 1 lit. f RODO (prezentacja opinii klientów)",
        "do usunięcia opinii, także na Twoją prośbę",
      ],
    ],
  },
  {
    id: "rekrutacja",
    n: "Rekrutacja",
    wiersze: [
      [
        "Rekrutacja na stanowisko",
        "art. 6 ust. 1 lit. b i c RODO w związku z art. 22¹ Kodeksu pracy, dane ponad wymagane przepisami: art. 6 ust. 1 lit. a RODO (zgoda)",
        "do zakończenia rekrutacji, a za zgodą na przyszłe rekrutacje do 12 miesięcy",
      ],
    ],
  },
  {
    id: "social",
    n: "Profile w mediach społecznościowych",
    wiersze: [
      [
        "Prowadzenie profili firmy w mediach społecznościowych i odpowiedzi na komentarze",
        "art. 6 ust. 1 lit. f RODO (komunikacja z obserwującymi)",
        "do usunięcia komentarza lub wiadomości, najpóźniej do usunięcia profilu",
      ],
    ],
  },
];

const NAZWY_SKANU: Record<string, string> = {
  formularz: "formularz",
  newsletter: "newsletter",
  sklep: "sklep",
  konto: "logowanie",
  baner: "baner zgody",
  polityka: "link do polityki",
  gtm: "Google Tag Manager",
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function dzis() {
  return new Date().toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type Dane = {
  firma: string;
  adres: string;
  nip: string;
  email: string;
  telefon: string;
  strona: string;
  hosting: string;
  iod: string;
  ksiegowa: boolean;
  cele: string[];
  narzedzia: string[];
  data: string;
};

function politykaHtml(d: Dane) {
  const firma = esc(d.firma.trim() || "[nazwa firmy]");
  const adres = esc(d.adres.trim() || "[adres]");
  const nip = d.nip.trim() ? `, NIP ${esc(d.nip.trim())}` : "";
  const email = esc(d.email.trim() || "[e-mail]");
  const tel = d.telefon.trim() ? `, tel. ${esc(d.telefon.trim())}` : "";
  const strona = esc(d.strona.trim() || "[adres strony]");
  const wyb = NARZEDZIA.filter((n) => d.narzedzia.includes(n.id));
  const ma = (k: Kat) => wyb.some((n) => n.kat === k);
  const cele = CELE.filter((c) => d.cele.includes(c.id));
  const ksiegowosc =
    d.ksiegowa || d.cele.includes("sklep") || d.cele.includes("uslugi");

  const wiersze: [string, string, string][] = cele.flatMap((c) => c.wiersze);
  if (d.cele.includes("sklep") && !d.cele.includes("uslugi"))
    wiersze.push([
      "Faktury i rozliczenia podatkowe",
      "art. 6 ust. 1 lit. c RODO w związku z ustawą o rachunkowości i Ordynacją podatkową",
      "5 lat od końca roku, w którym minął termin płatności podatku",
    ]);
  if (ma("analityka"))
    wiersze.push([
      "Statystyki odwiedzin strony",
      "art. 6 ust. 1 lit. a RODO (zgoda wyrażona w banerze cookies)",
      "do wycofania zgody, pliki cookies zgodnie z tabelą w punkcie 8",
    ]);
  if (ma("marketing"))
    wiersze.push([
      "Mierzenie skuteczności reklam i remarketing",
      "art. 6 ust. 1 lit. a RODO (zgoda wyrażona w banerze cookies)",
      "do wycofania zgody, pliki cookies zgodnie z tabelą w punkcie 8",
    ]);
  if (ma("osadzenia"))
    wiersze.push([
      "Wyświetlanie treści zewnętrznych (filmy, mapy, czat)",
      "art. 6 ust. 1 lit. a RODO (zgoda)",
      "do wycofania zgody",
    ]);
  if (ma("ochrona"))
    wiersze.push([
      "Ochrona formularzy przed spamem",
      "art. 6 ust. 1 lit. f RODO (bezpieczeństwo strony)",
      "zgodnie z tabelą w punkcie 8",
    ]);
  wiersze.push(
    [
      "Bezpieczeństwo strony i logi serwera (adres IP, przeglądarka, czas wizyty)",
      "art. 6 ust. 1 lit. f RODO (bezpieczeństwo i ciągłość działania strony)",
      "do 90 dni",
    ],
    [
      "Ustalenie, dochodzenie i obrona roszczeń",
      "art. 6 ust. 1 lit. f RODO",
      `${ROSZCZENIA} (co do zasady 6 lat, dla roszczeń związanych z działalnością gospodarczą 3 lata)`,
    ],
  );

  const odbiorcy: string[] = [
    `firma hostingowa${d.hosting.trim() ? `: ${esc(d.hosting.trim())}` : ""}, na której serwerach działa strona i poczta`,
  ];
  if (ksiegowosc)
    odbiorcy.push("biuro rachunkowe, które prowadzi naszą księgowość");
  if (d.cele.includes("sklep"))
    odbiorcy.push(
      "firmy kurierskie, Poczta Polska i operatorzy paczkomatów, którym przekazujemy dane do dostawy",
    );
  for (const g of ["Płatności", "Newsletter", "Rezerwacje"]) {
    const n = wyb.filter((x) => x.grupa === g);
    if (n.length)
      odbiorcy.push(
        `${g === "Płatności" ? "operatorzy płatności" : g === "Newsletter" ? "dostawca systemu newslettera" : "dostawca systemu rezerwacji"}: ${n.map((x) => `${esc(x.nazwa)}, ${esc(x.dostawca)}`).join("; ")}`,
      );
  }
  const reszta = wyb.filter((n) => n.kat !== "odbiorca");
  if (reszta.length)
    odbiorcy.push(
      `dostawcy narzędzi opisanych w punkcie 8: ${[...new Set(reszta.map((n) => n.dostawca.split(" (")[0]))].map(esc).join(", ")}`,
    );
  odbiorcy.push(
    "osoby i firmy, które na nasze zlecenie obsługują stronę i sprzęt IT",
    "organy państwowe, gdy żądają danych na podstawie przepisów",
  );

  const pozaEog = wyb.filter((n) => n.pozaEog);
  const eog = pozaEog.length
    ? `<p>Część dostawców może przetwarzać dane poza Europejskim Obszarem Gospodarczym, w szczególności w USA: ${pozaEog.map((n) => esc(n.nazwa)).join(", ")}. Przekazanie odbywa się na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-US Data Privacy Framework) albo standardowych klauzul umownych zatwierdzonych przez Komisję (art. 46 ust. 2 lit. c RODO). Kopię zabezpieczeń możesz otrzymać, pisząc na ${email}.</p>`
    : "<p>Nie przekazujemy danych poza Europejski Obszar Gospodarczy.</p>";

  const tabela = (kat: Kat) => {
    const n = wyb.filter((x) => x.kat === kat && x.cookies);
    if (!n.length) return "";
    return `<table>
<thead><tr><th>Usługa</th><th>Dostawca</th><th>Cel</th><th>Pliki (czas przechowywania)</th></tr></thead>
<tbody>
${n.map((x) => `<tr><td>${esc(x.nazwa)}</td><td>${esc(x.dostawca)}</td><td>${esc(x.cel)}</td><td>${x.cookies!.map((c) => `${esc(c.nazwa)} (${esc(c.czas)})`).join(", ")}</td></tr>`).join("\n")}
</tbody>
</table>`;
  };
  const kategorie: [Kat, string, string][] = [
    [
      "ochrona",
      "Pliki bezpieczeństwa",
      "Działają bez zgody, bo chronią formularze przed spamem.",
    ],
    [
      "analityka",
      "Pliki analityczne (tylko za zgodą)",
      "Pokazują, jak odwiedzający korzystają ze strony.",
    ],
    [
      "marketing",
      "Pliki marketingowe (tylko za zgodą)",
      "Mierzą skuteczność reklam i pozwalają wyświetlać reklamy osobom, które odwiedziły stronę.",
    ],
    [
      "osadzenia",
      "Treści zewnętrzne (tylko za zgodą)",
      "Zapisują je serwisy, których treści osadzamy na stronie.",
    ],
  ];
  const cookies = kategorie
    .filter(([k]) => wyb.some((x) => x.kat === k && x.cookies))
    .map(([k, t, o]) => `<h3>${t}</h3>\n<p>${o}</p>\n${tabela(k)}`)
    .join("\n");
  const zgody = wyb.some((x) =>
    ["analityka", "marketing", "osadzenia"].includes(x.kat),
  );

  let nr = 0;
  const h = (t: string) => `<h2>${++nr}. ${t}</h2>`;

  return `<h1>Polityka prywatności</h1>
<p>Ta polityka wyjaśnia, jak przetwarzamy dane osobowe osób, które odwiedzają stronę ${strona}, kontaktują się z nami albo korzystają z naszych usług. Obowiązuje od ${esc(d.data)}.</p>

${h("Administrator danych")}
<p>Administratorem Twoich danych osobowych jest ${firma}, ${adres}${nip}. Kontakt w sprawach danych osobowych: ${email}${tel}.</p>
<p>${d.iod.trim() ? `Wyznaczyliśmy inspektora ochrony danych, z którym skontaktujesz się pod adresem ${esc(d.iod.trim())}.` : "Nie wyznaczyliśmy inspektora ochrony danych, bo nie wymagają tego przepisy. We wszystkich sprawach dotyczących danych napisz na adres podany wyżej."}</p>

${h("Cele, podstawy prawne i okres przechowywania")}
<table>
<thead><tr><th>Cel</th><th>Podstawa prawna</th><th>Jak długo</th></tr></thead>
<tbody>
${wiersze.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join("\n")}
</tbody>
</table>

${h("Czy musisz podać dane")}
<p>Podanie danych jest dobrowolne. Bez adresu e-mail albo numeru telefonu nie odpowiemy na wiadomość${d.cele.includes("sklep") || d.cele.includes("uslugi") ? ", a bez danych do umowy nie zawrzemy jej i nie wystawimy faktury" : ""}. Dane, które musimy przechowywać na podstawie przepisów podatkowych, przechowujemy nawet wtedy, gdy poprosisz o ich usunięcie.</p>

${h("Komu przekazujemy dane")}
<p>Przekazujemy tylko dane potrzebne do danego zadania. Firmy, które działają na nasze zlecenie, przetwarzają dane na podstawie umowy powierzenia (art. 28 RODO). Odbiorcy:</p>
<ul>
${odbiorcy.map((o) => `<li>${o}</li>`).join("\n")}
</ul>

${h("Przekazywanie danych poza Europejski Obszar Gospodarczy")}
${eog}

${h("Twoje prawa")}
<p>Masz prawo:</p>
<ul>
<li>dostępu do swoich danych i otrzymania ich kopii (art. 15 RODO),</li>
<li>sprostowania danych (art. 16 RODO),</li>
<li>usunięcia danych (art. 17 RODO),</li>
<li>ograniczenia przetwarzania (art. 18 RODO),</li>
<li>przeniesienia danych przetwarzanych na podstawie zgody albo umowy (art. 20 RODO),</li>
<li>sprzeciwu wobec przetwarzania na podstawie naszego uzasadnionego interesu (art. 21 RODO),</li>
<li>wycofania zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania przed jej wycofaniem (art. 7 ust. 3 RODO),</li>
<li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.</li>
</ul>
<p>Żeby skorzystać z praw, napisz na ${email}. Odpowiemy w ciągu miesiąca.</p>

${h("Zautomatyzowane decyzje i profilowanie")}
<p>Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu (art. 22 RODO).${ma("marketing") ? " Narzędzia reklamowe opisane w punkcie 8 mogą, za Twoją zgodą, tworzyć profil zainteresowań, żeby dopasować wyświetlane reklamy. Nie wywołuje to wobec Ciebie skutków prawnych." : ""}</p>

${h("Pliki cookies")}
<p>Cookies to małe pliki zapisywane w Twoim urządzeniu podczas korzystania ze strony. Ten punkt obejmuje też podobne technologie, np. localStorage. Pliki niezbędne do działania strony i zapamiętania Twojego wyboru w banerze działają bez zgody. Pozostałe zapisujemy tylko po Twojej zgodzie (art. 399 ustawy Prawo komunikacji elektronicznej).</p>
${cookies || "<p>Strona używa wyłącznie plików niezbędnych do działania.</p>"}
${zgody ? "<p>Zgodę zmienisz albo wycofasz w każdej chwili w ustawieniach cookies (link w stopce strony). Pliki możesz też usuwać i blokować w ustawieniach przeglądarki.</p>" : "<p>Pliki możesz usuwać i blokować w ustawieniach przeglądarki.</p>"}
${
  d.cele.includes("social")
    ? `
${h("Profile w mediach społecznościowych")}
<p>Gdy obserwujesz nasz profil, komentujesz albo piszesz do nas na Facebooku, Instagramie lub LinkedInie, przetwarzamy dane widoczne w Twoim profilu i treść wiadomości. W zakresie statystyk profilu jesteśmy współadministratorem razem z operatorem serwisu (art. 26 RODO), np. Meta Platforms Ireland Limited. Operator przetwarza dane także według własnej polityki prywatności.</p>`
    : ""
}

${h("Zmiany polityki")}
<p>Politykę aktualizujemy, gdy zmieniają się przepisy albo sposób działania strony. Aktualna wersja jest zawsze pod tym adresem. Ostatnia aktualizacja: ${esc(d.data)}.</p>`;
}

type Skan = {
  domena: string;
  https: boolean;
  wykryte: string[];
  tytul: string;
  email: string;
  nip: string;
};

const NARZ_IDS = new Set(NARZEDZIA.map((n) => n.id));
const ZGODOWE = NARZEDZIA.filter(
  (n) => n.kat === "analityka" || n.kat === "marketing",
).map((n) => n.id);

export default function GeneratorPolityki() {
  const [adres, setAdres] = useState("");
  const [skan, setSkan] = useState<Skan | null>(null);
  const [skanuje, setSkanuje] = useState(false);
  const [blad, setBlad] = useState("");
  const [firma, setFirma] = useState("");
  const [adresFirmy, setAdresFirmy] = useState("");
  const [nip, setNip] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [hosting, setHosting] = useState("");
  const [iod, setIod] = useState("");
  const [ksiegowa, setKsiegowa] = useState(true);
  const [cele, setCele] = useState<string[]>(["formularz", "uslugi"]);
  const [narzedzia, setNarzedzia] = useState<string[]>(["ga4"]);
  const [skopiowano, setSkopiowano] = useState("");
  const podglad = useRef<HTMLDivElement>(null);
  const start = useRef(false);
  const [data, setData] = useState("");
  useEffect(() => setData(dzis()), []);

  function ruszyl() {
    if (start.current) return;
    start.current = true;
    zglosZdarzenie("narzedzie_start");
  }

  async function skanuj() {
    ruszyl();
    setBlad("");
    setSkanuje(true);
    try {
      const r = await fetch("/api/skan-polityki", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adres }),
      });
      const j = await r.json();
      if (!r.ok) {
        setBlad(j.blad || "Nie udało się sprawdzić strony.");
        setSkan(null);
        return;
      }
      const s = j as Skan;
      setSkan(s);
      zglosZdarzenie("polityka_skan");
      setNarzedzia(s.wykryte.filter((id) => NARZ_IDS.has(id)));
      setCele((c) => {
        const n = new Set(c);
        for (const id of ["formularz", "newsletter", "sklep", "konto"])
          if (s.wykryte.includes(id)) n.add(id);
        if (s.wykryte.some((id) => ["booksy", "calendly"].includes(id)))
          n.add("rezerwacje");
        return [...n];
      });
      if (s.email && !email) setEmail(s.email);
      if (s.nip && !nip) setNip(s.nip);
    } catch {
      setBlad("Brak połączenia. Spróbuj jeszcze raz.");
    } finally {
      setSkanuje(false);
    }
  }

  const strona =
    skan?.domena ??
    adres
      .trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "");

  const html = useMemo(
    () =>
      politykaHtml({
        firma,
        adres: adresFirmy,
        nip,
        email,
        telefon,
        strona,
        hosting,
        iod,
        ksiegowa,
        cele,
        narzedzia,
        data,
      }),
    [
      firma,
      adresFirmy,
      nip,
      email,
      telefon,
      strona,
      hosting,
      iod,
      ksiegowa,
      cele,
      narzedzia,
      data,
    ],
  );

  const uwagi = useMemo(() => {
    if (!skan) return [];
    const w = skan.wykryte;
    const u: {
      ton: "zle" | "uwaga" | "ok";
      t: string;
      link?: [string, string];
    }[] = [];
    const sledzace = NARZEDZIA.filter(
      (n) => ZGODOWE.includes(n.id) && w.includes(n.id),
    ).map((n) => n.nazwa);
    if (!skan.https)
      u.push({
        ton: "zle",
        t: "Strona działa bez HTTPS. Dane z formularza idą otwartym tekstem, a RODO (art. 32) wymaga zabezpieczenia.",
        link: [
          "/strony-www?utm_source=narzedzie&utm_campaign=generator-polityki",
          "Nowa strona z HTTPS w 2 dni, 1 050 zł",
        ],
      });
    if (sledzace.length && !w.includes("baner"))
      u.push({
        ton: "zle",
        t: `Działa ${sledzace.join(", ")}, a nie widzimy banera zgody. Te pliki wolno zapisać dopiero po zgodzie (art. 399 Prawa komunikacji elektronicznej).`,
        link: [
          "/baner-cookies?utm_source=narzedzie&utm_campaign=generator-polityki",
          "Baner z Consent Mode v2, 29 zł/mies.",
        ],
      });
    if (sledzace.length && w.includes("baner"))
      u.push({
        ton: "uwaga",
        t: "Baner zgody jest. Sprawdź, czy narzędzia naprawdę czekają na kliknięcie: częsty błąd to Piksel albo Analytics ładowane od razu.",
        link: [
          "/kontrola-banera-cookies?utm_source=narzedzie&utm_campaign=generator-polityki",
          "Kontrola banera za 19 zł",
        ],
      });
    if (w.includes("gtm"))
      u.push({
        ton: "uwaga",
        t: "Google Tag Manager może ładować narzędzia, których nie widać w kodzie strony. Zaznacz niżej wszystko, co masz w kontenerze GTM.",
      });
    if (!w.includes("polityka"))
      u.push({
        ton: "uwaga",
        t: "W kodzie strony głównej nie znaleźliśmy linku do polityki prywatności. Jeśli go nie ma, dodaj go do stopki i przy formularzu.",
      });
    if (
      w.includes("polityka") &&
      (w.includes("baner") || !sledzace.length) &&
      skan.https
    )
      u.push({
        ton: "ok",
        t: "Link do polityki jest. Porównaj ją z tą niżej, szczególnie listę narzędzi i okresy przechowywania.",
      });
    return u;
  }, [skan]);

  function przelacz(lista: string[], set: (v: string[]) => void, id: string) {
    ruszyl();
    set(lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id]);
  }

  async function kopiuj(jak: "tekst" | "html") {
    const t = jak === "html" ? html : (podglad.current?.innerText ?? "");
    try {
      await navigator.clipboard.writeText(t);
      setSkopiowano(jak);
      setTimeout(() => setSkopiowano(""), 1800);
    } catch {}
    zglosZdarzenie("polityka_kopiuj");
  }

  function pobierz() {
    const plik = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><title>Polityka prywatności${strona ? ` ${esc(strona)}` : ""}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:860px;margin:40px auto;padding:0 20px;color:#111}table{border-collapse:collapse;width:100%;margin:12px 0;font-size:14px}th,td{border:1px solid #ddd;padding:8px;text-align:left;vertical-align:top}th{background:#f5f5f5}</style>
</head><body>
${html}
</body></html>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([plik], { type: "text/html" }));
    a.download = "polityka-prywatnosci.html";
    a.click();
    URL.revokeObjectURL(a.href);
    zglosZdarzenie("polityka_pobierz");
  }

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none";
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      on
        ? "border-accent bg-accent/10 text-accent"
        : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
    }`;
  const kolorUwagi = {
    zle: "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-100",
    uwaga:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100",
    ok: "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100",
  };

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 space-y-6">
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-4">
          <label className="block text-sm font-medium text-gray-900 dark:text-white">
            Adres Twojej strony
            <span className="mt-1 flex gap-2">
              <input
                value={adres}
                onChange={(e) => setAdres(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && adres.trim() && skanuj()}
                placeholder="np. mojafirma.pl"
                inputMode="url"
                autoCapitalize="none"
                className={`${pole} mt-0`}
              />
              <button
                type="button"
                onClick={skanuj}
                disabled={!adres.trim() || skanuje}
                className="btn-primary shrink-0 px-4 py-2 text-sm disabled:opacity-50"
              >
                {skanuje ? "Sprawdzam…" : "Sprawdź"}
              </button>
            </span>
          </label>
          <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            Wykryjemy Analytics, Piksel Meta, filmy, mapy, czat, płatności i
            formularze, a polityka sama się uzupełni. Bez strony? Zaznacz
            wszystko ręcznie niżej.
          </p>
          {blad && <p className="mt-2 text-sm text-rose-600">{blad}</p>}
          {skan && (
            <div className="mt-3 animate-[fade-up_.4s_ease-out] space-y-2">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                Na {skan.domena} znaleźliśmy:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skan.wykryte.length ? (
                  skan.wykryte.map((id) => (
                    <span
                      key={id}
                      className="rounded-full bg-white px-2.5 py-1 text-xs text-gray-800 shadow-sm dark:bg-gray-900 dark:text-gray-200"
                    >
                      {NARZEDZIA.find((n) => n.id === id)?.nazwa ??
                        NAZWY_SKANU[id] ??
                        id}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-600">
                    nic, co wymaga opisu poza podstawami
                  </span>
                )}
              </div>
              {uwagi.map((u) => (
                <div
                  key={u.t}
                  className={`rounded-xl border p-3 text-sm ${kolorUwagi[u.ton]}`}
                >
                  {u.t}
                  {u.link && (
                    <Link
                      href={u.link[0]}
                      onClick={() => zglosZdarzenie("klik_po_wyniku")}
                      className="mt-1 block font-semibold underline"
                    >
                      {u.link[1]}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Dane firmy
          </legend>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Nazwa firmy
            <input
              value={firma}
              onChange={(e) => (ruszyl(), setFirma(e.target.value))}
              placeholder="np. Anna Kowalska Studio Mila"
              className={pole}
            />
          </label>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Adres siedziby
            <input
              value={adresFirmy}
              onChange={(e) => setAdresFirmy(e.target.value)}
              placeholder="ul. Polna 5, 00-001 Warszawa"
              className={pole}
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              NIP
              <input
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                inputMode="numeric"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              E-mail do spraw danych
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Telefon (opcjonalnie)
              <input
                value={telefon}
                onChange={(e) => setTelefon(e.target.value)}
                type="tel"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Hosting (opcjonalnie)
              <input
                value={hosting}
                onChange={(e) => setHosting(e.target.value)}
                placeholder="np. OVH, home.pl, cyber_Folks"
                className={pole}
              />
            </label>
          </div>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            E-mail inspektora ochrony danych (tylko jeśli go masz)
            <input
              value={iod}
              onChange={(e) => setIod(e.target.value)}
              type="email"
              className={pole}
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={ksiegowa}
              onChange={(e) => setKsiegowa(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-accent,#4f46e5)]"
            />
            Księgowość prowadzi biuro rachunkowe
          </label>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Po co zbierasz dane
          </legend>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {CELE.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cele.includes(c.id)}
                onClick={() => przelacz(cele, setCele, c.id)}
                className={chip(cele.includes(c.id))}
              >
                {c.n}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Narzędzia na stronie
          </legend>
          {GRUPY.map((g) => (
            <div key={g}>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                {g}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {NARZEDZIA.filter((n) => n.grupa === g).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    aria-pressed={narzedzia.includes(n.id)}
                    onClick={() => przelacz(narzedzia, setNarzedzia, n.id)}
                    className={chip(narzedzia.includes(n.id))}
                  >
                    {n.nazwa}
                    {skan?.wykryte.includes(n.id) && (
                      <span className="ml-1 text-[10px] font-semibold uppercase text-emerald-600">
                        wykryte
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </fieldset>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-2xl shadow-gray-900/10 dark:border-gray-800">
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
            <span className="mr-auto text-xs text-gray-500">
              {strona
                ? `${strona}/polityka-prywatnosci`
                : "polityka-prywatnosci"}
            </span>
            <button
              type="button"
              onClick={() => kopiuj("tekst")}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-accent dark:border-gray-700 dark:bg-gray-950"
            >
              {skopiowano === "tekst" ? "Skopiowano" : "Kopiuj tekst"}
            </button>
            <button
              type="button"
              onClick={() => kopiuj("html")}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-accent dark:border-gray-700 dark:bg-gray-950"
            >
              {skopiowano === "html" ? "Skopiowano" : "Kopiuj HTML"}
            </button>
            <button
              type="button"
              onClick={pobierz}
              className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white"
            >
              Pobierz plik
            </button>
          </div>
          <div
            ref={podglad}
            className="bez-szeryfu max-h-[75vh] overflow-auto bg-white p-5 text-sm leading-relaxed text-gray-800 dark:bg-gray-950 dark:text-gray-200 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-gray-900 dark:[&_h1]:text-white [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-gray-900 dark:[&_h2]:text-white [&_h3]:mt-4 [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-2 [&_table]:mt-2 [&_table]:w-full [&_table]:text-xs [&_td]:border [&_td]:border-gray-200 [&_td]:p-2 [&_td]:align-top dark:[&_td]:border-gray-800 [&_th]:border [&_th]:border-gray-200 [&_th]:bg-gray-50 [&_th]:p-2 [&_th]:text-left dark:[&_th]:border-gray-800 dark:[&_th]:bg-gray-900 [&_ul]:mt-2"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Wzór na podstawie RODO i Prawa komunikacji elektronicznej, stan na{" "}
          {data}. Generator nie zastępuje porady prawnej przy nietypowym
          przetwarzaniu, np. danych o zdrowiu.
        </p>
        <Link
          href="/regulamin-sklepu-z-ankiety?utm_source=narzedzie&utm_campaign=generator-polityki"
          onClick={() => zglosZdarzenie("regulamin99_klik")}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-gray-200 p-4 text-sm transition hover:border-accent dark:border-gray-800"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-gray-900 dark:text-white">
              Prowadzisz sklep? Potrzebny też regulamin
            </span>
            <span className="mt-0.5 block text-gray-600 dark:text-gray-400">
              Regulamin i polityka prywatności razem, z 15 pytań, pliki w mailu.
            </span>
          </span>
          <span className="shrink-0 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-white">
            99&nbsp;zł
          </span>
        </Link>
        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">
            Polityka gotowa. Brakuje strony, która ją pokaże?
          </p>
          <p className="mt-1 text-sm text-white/75">
            Strona z polityką, banerem cookies, formularzem i HTTPS w 2 dni za 1
            050 zł netto. Hosting w cenie.
          </p>
          <Link
            href="/strony-www?utm_source=narzedzie&utm_campaign=generator-polityki"
            onClick={() => zglosZdarzenie("klik_po_wyniku")}
            className="btn-primary mt-3 inline-block px-5 py-2.5 text-sm"
          >
            Zobacz, jak wyglądałaby Twoja strona
          </Link>
        </div>
      </div>
    </div>
  );
}
