// Kontrola spojnosci fluxlab.pl. Uruchamiac przed kazdym commitem:
//   node scripts/spojnosc.mjs            (bez sieci)
//   node scripts/spojnosc.mjs --live     (dokłada sprawdzenie kodow HTTP)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LIVE = process.argv.includes("--live");
const problems = [];
const add = (kind, msg) => problems.push({ kind, msg });

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const exists = (p) => fs.existsSync(path.join(ROOT, p));

// --- 1. ceny z katalogu maja pokrycie na stronie docelowej ---
const products = read("lib/products.ts");
const blocks = products.split(/\n  \{\n/).slice(1);
const catalog = [];
for (const b of blocks) {
  const href = b.match(/href:\s*"([^"]+)"/)?.[1];
  const price = b.match(/price:\s*"([^"]+)"/)?.[1];
  const name = b.match(/name:\s*"([^"]+)"/)?.[1];
  const bullets = [
    ...(b.match(/bullets:\s*\[([^\]]*)\]/s)?.[1] ?? "").matchAll(/"([^"]*)"/g),
  ].map((m) => m[1]);
  if (href && price && name) catalog.push({ href, price, name, bullets });
}

// Tysiace w tresciach pisze sie ze spacja ("3 900 zl"), w kodzie bywa bez niej.
// Bez tego kroku kwota z katalogu nigdy nie zgodzilaby sie ze strona.
const scisnij = (s) => s.replace(/(\d)[\s\u00a0\u202f](?=\d)/g, "$1");
// Kwoty, czyli liczby stojace przed "zl". Sama liczba nie wystarczy: w
// bulletach sa tez ilosci ("kilkanascie rekordow") i wersje protokolow.
const kwoty = (text) =>
  [...scisnij(text).matchAll(/(\d+)\s*zł/g)].map((m) => m[1]);
// Zapisy ceny, ktore rozumie `cenaWejscia` z lib/products.ts. Nowy format
// wpadlby po cichu do zlego przedzialu na filtrze /produkty.
const ZNANA_CENA =
  /^(od\s)?\d[\d\s]*\szł(\/mies\.)?$|^diagnoza\s\d+\szł$|^sprawdzenie za darmo$|^wycena po diagnozie$/;
for (const c of catalog) {
  const adres = c.href.split("#")[0];
  const page = `app${adres}/page.tsx`;
  if (!exists(page)) {
    add("brak-strony", `${c.name} wskazuje na ${c.href}, a strony nie ma`);
    continue;
  }
  // Strona moze byc cienkim opakowaniem na komponent kliencki, bo "use client"
  // wyklucza eksport metadanych. Wtedy ceny szukamy takze w sasiednich plikach
  // tego katalogu, inaczej rozdzielenie strony wyglada jak znikniecie ceny.
  let body = read(page);
  const katalog = path.join(ROOT, `app${adres}`);
  if (fs.existsSync(katalog)) {
    for (const f of fs.readdirSync(katalog)) {
      if (f !== "page.tsx" && /\.tsx?$/.test(f)) {
        body += fs.readFileSync(path.join(katalog, f), "utf8");
      }
    }
  }
  if (!ZNANA_CENA.test(c.price)) {
    add(
      "cena",
      `${c.href}: cena "${c.price}" jest w formacie, ktorego nie czyta cenaWejscia`,
    );
  }
  // Kazda kwota widoczna w katalogu, tak z pola ceny jak i z bulletow, musi
  // padac na stronie docelowej. Rozjazd 900 kontra 490 zl na panelu zwrotow
  // siedzial wlasnie w bullecie, poza zasiegiem starszej wersji tej reguly.
  const scisniete = scisnij(body);
  for (const zrodlo of [c.price, ...c.bullets]) {
    for (const kwota of kwoty(zrodlo)) {
      if (!scisniete.includes(kwota)) {
        add(
          "cena",
          `${c.href}: katalog mowi "${zrodlo}" (${c.name}), a strona kwoty ${kwota} zl nie podaje`,
        );
      }
    }
  }
}

// --- 1d. kazda pozycja katalogu podaje kwote ---
// Audyt tresci: przy trzydziestu jeden pozycjach z podana cena te bez zadnej
// liczby wygladaly jak ukrywanie kosztu. Cena nie musi byc jedna liczba,
// widelki i "od" sa w porzadku, ale rzad wielkosci ma byc widoczny przed
// napisaniem wiadomosci. Pozycja, ktorej ceny nie da sie odczytac jako
// kwoty, nie wchodzi do katalogu.
for (const c of catalog) {
  if (/darmo|bezpłatn/i.test(c.price)) continue;
  if (!/\d/.test(scisnij(c.price))) {
    add(
      "cena",
      `${c.href}: cena "${c.price}" (${c.name}) nie podaje zadnej kwoty`,
    );
  }
}

// --- 1b. lista narzedzi zgadza sie z katalogiem ---
// Kazdy produkt oznaczony jako majacy darmowe sprawdzenie musi byc do
// znalezienia z /narzedzia: albo wlasnym kafelkiem, albo przez wskazanie,
// ze uruchamia to samo narzedzie co inna pozycja.
const narzedzia = read("lib/narzedzia.ts");
const sekcjaB2B = narzedzia.slice(
  narzedzia.indexOf("export const businessTools"),
  narzedzia.indexOf("export const otherTools"),
);
const kafelki = [...sekcjaB2B.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
const wspolne = [
  ...narzedzia
    .slice(narzedzia.indexOf("export const NARZEDZIE_WSPOLNE"))
    .matchAll(/"([^"]+)":\s*"([^"]+)"/g),
].map((m) => [m[1], m[2]]);
const wspolneOd = new Map(wspolne);

for (const b of blocks) {
  const href = b.match(/href:\s*"([^"]+)"/)?.[1];
  if (!href || !/narzedzie:\s*true/.test(b)) continue;
  if (kafelki.includes(href)) continue;
  const zamiast = wspolneOd.get(href);
  if (!zamiast) {
    add(
      "narzedzia",
      `${href}: produkt ma narzedzie: true, a nie ma go na /narzedzia ani w NARZEDZIE_WSPOLNE`,
    );
  } else if (!kafelki.includes(zamiast)) {
    add(
      "narzedzia",
      `${href}: wskazuje na ${zamiast}, a tej pozycji nie ma na /narzedzia`,
    );
  }
}
// Kafelek moze wskazywac konkretna zakladke strony, np. kalkulator wbudowany
// w artykul, wiec przed sprawdzeniem pliku odcinam kotwice.
for (const h of kafelki) {
  const sciezka = h.split("#")[0];
  if (!exists(`app${sciezka}/page.tsx`)) {
    add(
      "narzedzia",
      `${h}: kafelek na /narzedzia wskazuje na nieistniejaca strone`,
    );
  }
}
// Kazde narzedzie musi dac sie wskazac w wyborze po sytuacji, inaczej
// przyciski na gorze listy pomijaja czesc oferty.
const wybor = read("components/WyborNarzedzia.tsx");
for (const h of kafelki) {
  if (!wybor.includes(`href: "${h}"`)) {
    add(
      "narzedzia",
      `${h}: zadna sytuacja w WyborNarzedzia.tsx nie wskazuje tego narzedzia`,
    );
  }
}

// --- 1c. kazda pozycja katalogu ma grupe, kazda grupa ma pozycje ---
// Filtr na /produkty i naglowki na stronach filarow biora sie wylacznie z
// pola `grupa`. Pozycja bez grupy wypadlaby z katalogu po cichu, a grupa bez
// pozycji zostawilaby przycisk, ktory niczego nie pokazuje.
const grupyTypu = [
  ...products
    .slice(
      products.indexOf("export type ProductGroup"),
      products.indexOf("export interface Product"),
    )
    .matchAll(/\|\s*"([a-z]+)"/g),
].map((m) => m[1]);
const grupyUzyte = new Set();
for (const b of blocks) {
  const href = b.match(/href:\s*"([^"]+)"/)?.[1];
  const grupa = b.match(/grupa:\s*"([a-z]+)"/)?.[1];
  if (!href) continue;
  if (!grupa) {
    add("grupa", `${href}: pozycja katalogu bez pola grupa`);
    continue;
  }
  if (!grupyTypu.includes(grupa)) {
    add("grupa", `${href}: grupa "${grupa}" spoza typu ProductGroup`);
    continue;
  }
  grupyUzyte.add(grupa);
}
for (const g of grupyTypu) {
  if (!grupyUzyte.has(g)) {
    add(
      "grupa",
      `grupa "${g}" nie ma ani jednej pozycji, a ma przycisk w katalogu`,
    );
  }
}
// Kolejnosc filarow i grup trzymana w jednym miejscu, zeby katalog i strony
// filarow nie rozjechaly sie po dodaniu grupy.
const blokKolejnosci = products.slice(
  products.indexOf("export const GROUP_ORDER"),
  products.indexOf("export const GROUP_ORDER") +
    products.slice(products.indexOf("export const GROUP_ORDER")).indexOf("];"),
);
for (const g of grupyTypu) {
  if (!blokKolejnosci.includes(`"${g}"`)) {
    add("grupa", `grupa "${g}" nie wystepuje w GROUP_ORDER`);
  }
}

// --- 1e. sprawdzenia filarow wskazuja na istniejace pozycje katalogu ---
// Sprawdzenia na filarach ("czy da sie to spiac", "poprawiac czy budowac")
// wypisuja w werdykcie nazwe i cene pozycji z katalogu, wyszukana po adresie.
// Literowka w adresie albo usuniety produkt nie wywalaja builda, tylko po
// cichu kasuja z wyniku cale zdanie o tym, co to kosztuje.
const adresyKatalogu = new Set(catalog.map((c) => c.href));
for (const plik of ["lib/spiecie-danych.ts", "lib/stan-strony.ts"]) {
  if (!exists(plik)) continue;
  const tresc = read(plik);
  const wskazania = new Set([
    ...[...tresc.matchAll(/produkt\??:\s*"([^"]+)"/g)].map((m) => m[1]),
    ...[...tresc.matchAll(/^\s*"(\/[a-z0-9-]+)",$/gm)].map((m) => m[1]),
  ]);
  for (const href of wskazania) {
    if (!adresyKatalogu.has(href)) {
      add("filar", `${plik}: wskazuje na ${href}, czego nie ma w katalogu`);
    }
  }
}

// --- 1f. filary nazywaja sie wszedzie tak samo ---
// Ten sam adres potrafil nazywac sie na cztery sposoby naraz: /strony-www bylo
// w menu "Systemy i strony", w stopce "Strony WWW" i na 404 znowu "Strony
// WWW", a /scraping-danych kolejno "Integracje i dane", "Dane" i "Scraping
// danych". Wchodzacy dostawal trzy rozne firmy zamiast jednej. Nazwa
// kanoniczna stoi od teraz wylacznie w lib/filary.ts, a cztery powierzchnie
// nawigacyjne, po ktorych wchodzacy sklada sobie obraz oferty, maja ja stamtad
// brac, a nie przepisywac. Listy linkow powiazanych wewnatrz artykulow celowo
// nie sa tu sprawdzane: tam adres filaru wystepuje jako jedna z uslug obok
// innych i opisowa nazwa jest na miejscu.
const filaryTresc = exists("lib/filary.ts") ? read("lib/filary.ts") : "";
const FILARY_HREFY = [...filaryTresc.matchAll(/href:\s*"([^"]+)"/g)].map(
  (m) => m[1],
);
if (FILARY_HREFY.length !== 3) {
  add(
    "filar",
    `lib/filary.ts: oczekiwane 3 filary, jest ${FILARY_HREFY.length}`,
  );
}
for (const href of FILARY_HREFY) {
  if (!exists(`app${href}/page.tsx`)) {
    add("filar", `lib/filary.ts: filar ${href} nie ma strony`);
  }
}
const POWIERZCHNIE_NAWIGACJI = [
  "components/Header.tsx",
  "components/Footer.tsx",
  "components/StronaGlowna.tsx",
  "components/Strona404.tsx",
  "lib/menu.ts",
];
for (const plik of POWIERZCHNIE_NAWIGACJI) {
  if (!exists(plik)) continue;
  const tresc = read(plik);
  // Header bierze całe menu z lib/menu.ts, które samo jest tu sprawdzane.
  if (!tresc.includes("@/lib/filary") && !tresc.includes("@/lib/sekcje") && !tresc.includes("@/lib/menu")) {
    add("filar", `${plik}: nazywa filary, nie biorac ich z lib/filary.ts ani lib/sekcje.ts`);
    continue;
  }
  for (const href of FILARY_HREFY) {
    let od = tresc.indexOf(`"${href}"`);
    while (od !== -1) {
      const okno = tresc.slice(Math.max(0, od - 160), od + 160);
      const etykieta = okno.match(/(?:label|title|nazwa):\s*"([^"]+)"/);
      if (etykieta) {
        add(
          "filar",
          `${plik}: filar ${href} dostaje nazwe "${etykieta[1]}" na miejscu, zamiast z lib/filary.ts`,
        );
      }
      od = tresc.indexOf(`"${href}"`, od + 1);
    }
  }
}

// --- 1g. strona narzedzia pokazuje nazwe z kafelka ---
// Naglowek strony narzedzia jest haczykiem ("Twoja strona dziala, tylko nikt
// jej nie widzi"), wiec 15 z 25 kafelkow prowadzilo na strone, na ktorej nazwa
// kliknietego narzedzia nie padala ani razu. Etykieta NazwaNarzedzia bierze
// nazwe z lib/narzedzia.ts; ProductLanding wstawia ja sam nad `tool`.
const wszystkieKafelki = [
  ...narzedzia
    .slice(
      narzedzia.indexOf("export const businessTools"),
      narzedzia.indexOf("export const LICZBA_NARZEDZI"),
    )
    .matchAll(/href: "([^"]+)"/g),
].map((m) => m[1].split("#")[0]);
for (const h of [...wszystkieKafelki, ...wspolneOd.keys()]) {
  const plik = `app${h}/page.tsx`;
  if (!exists(plik)) continue;
  const src = read(plik);
  const przezLanding =
    src.includes("<ProductLanding") &&
    /\btool=\{/.test(src) &&
    src.includes(`slug="${h.slice(1)}"`);
  if (!przezLanding && !src.includes(`<NazwaNarzedzia href="${h}"`)) {
    add(
      "narzedzia",
      `${plik}: brak etykiety <NazwaNarzedzia href="${h}" />, nazwa z kafelka nie pada na stronie`,
    );
  }
}

// --- 2. dlugie myslniki w widocznej tresci ---
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(path.join(ROOT, dir), {
    withFileTypes: true,
  })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name === ".next") continue;
      walk(rel, out);
    } else if (/\.(tsx|ts)$/.test(e.name)) out.push(rel);
  }
  return out;
};
const sourceFiles = [...walk("app"), ...walk("components"), ...walk("lib")];
const stripComments = (s) =>
  s
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\/\/[^\n]*/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");
for (const f of sourceFiles) {
  const clean = stripComments(read(f));
  if (clean.includes("—")) {
    const lines = clean.split("\n").filter((l) => l.includes("—")).length;
    add("em-dash", `${f}: dlugi myslnik w widocznej tresci, linii: ${lines}`);
  }
}

// --- 1h. kazda strona ma ten sam naglowek i te sama stopke ---
// Strona glowna miala wlasny pasek zamiast components/Footer.tsx, bez
// regulaminu, polityki prywatnosci i danych firmy, a /audyt-poczty nie miala
// ani menu, ani stopki. Wchodzacy z Google na te dwa adresy nie widzial, kto
// stoi za strona. /cv jest osobnym dokumentem, nie czescia oferty.
const BEZ_RAMY = new Set([
  "app/cv/page.tsx",
  "app/en/n8n-automation/page.tsx",
  "app/wycena/page.tsx",
  "app/demo/nu-nrg/page.tsx",
  "app/demo/project-d/page.tsx",
  "app/demo/k3n/page.tsx",
  "app/leady/formularz/[token]/page.tsx",
  "app/leady/kalkulator/[token]/page.tsx",
  "app/leady/rezerwacje/[token]/page.tsx",
  "app/leady/czat/[token]/page.tsx",
  "app/ankieta/[token]/page.tsx",
  "app/embed/rata/page.tsx",
  "app/embed/zdolnosc/page.tsx",
  "app/embed/pv/page.tsx",
  "app/embed/newsletter/page.tsx",
  "app/embed/landing/page.tsx",
  "app/l/[slug]/page.tsx",
  "app/w/[slug]/page.tsx",
]);
for (const plik of walk("app").filter(
  (f) => f.endsWith("/page.tsx") && !BEZ_RAMY.has(f),
)) {
  const src = read(plik);
  if (src.includes("<ProductLanding") || src.includes("<ArtykulWideo") || src.includes("<KalkulatorBranzowy")) continue;
  if (!src.includes("<Header")) add("rama", `${plik}: brak <Header />`);
  if (!src.includes("<Footer")) add("rama", `${plik}: brak <Footer />`);
  if (src.includes("<footer"))
    add("rama", `${plik}: wlasna stopka zamiast components/Footer.tsx`);
}

// --- 2b. deklaracje klientow i wynikow, ktorych nie ma ---
// Fluxlab nie ma ani jednego wdrozenia u firmy. Kazde zdanie mowiace o
// klientach, referencjach albo o tym, ile razy cos zrobiono, jest wiec
// nieprawda, a jednoczesnie podwaza te czesc strony, ktora jest prawdziwa:
// otwarty kod i dzialajace narzedzia. Audyt tresci znalazl takie zdania w
// czterech miejscach, wpisywane w roznych momentach i roznymi slowami, wiec
// pilnuje ich teraz kontrola, a nie pamiec.
const DEKLARACJE = [
  // Slowo "klient" samo w sobie jest w porzadku: na wiekszosci stron chodzi o
  // klientow firmy, ktora czyta. Falszem jest dopiero zdanie, w ktorym to ja
  // cos robie u swoich klientow, albo w ktorym oni cos o mnie mowia.
  [
    /\b(wdraza|wdraża|robi|pracuj|ustawia|konfiguruj|spina|buduj|uruchamia|mierz|widzia)\w*\s+(to\s+|je\s+)?u\s+klient/i,
    "praca u klientow, ktorych nie ma",
  ],
  [
    /\b(sciezka|ścieżka|doswiadczenie|doświadczenie|praktyka|wdrozeni|wdrożeni|wdrozen|wdrożeń|projekty|projektow|projektów)\w*\s+u\s+klient/i,
    "doswiadczenie u klientow, ktorego nie ma",
  ],
  [/\b(moi|nasi)\s+klienci\b/i, "wlasni klienci"],
  [/\bzaufa(li|lo|ło)\s+(nam|mi)\b/i, "zaufanie klientow"],
  [/\bzadowolon(i|ych)\s+klient/i, "zadowoleni klienci"],
  [
    /\b(opinie|referencje)\s+(moich|naszych)\s+klient/i,
    "opinie i referencje klientow",
  ],
  [
    /\b(wdrozeni|wdrożeni|wdrozen|wdrożeń|projektow|projektów)\s+dla\s+klient/i,
    "wdrozenia dla klientow",
  ],
  [/\bklienci\s+(mowia|mówią|chwal)/i, "cytaty od klientow"],
  [
    /\b(ponad|juz|już|blisko)\s+\d+\s*\+?\s*(wdroz|wdroż|zrealizowan|realizacj)/i,
    "liczba wdrozen bez pokrycia",
  ],
  [
    /\b\d+\s*\+\s*(wdrozen|wdrożeń|projektow|projektów|realizacji)\b/i,
    "liczba wdrozen bez pokrycia",
  ],
  [
    /\b\d+\s+lat\s+(doswiadczenia|doświadczenia)/i,
    "lata doswiadczenia bez pokrycia",
  ],
  // Obietnica wyniku z gory, zanim ktokolwiek zobaczyl proces. Stala w CTA
  // czterech stron branzowych.
  [/\bzwr[oó]ci\s+si[eę]\s+w\s+(\d|pierwsz)/i, "obietnica czasu zwrotu"],
  [/\bwraca\s+w\s+\d/i, "obietnica czasu zwrotu"],
  [/\bzwraca\s+si[eę]\s+w\s+(\d|pierwsz)/i, "obietnica czasu zwrotu"],
  [/\bzwrot\s+w\s+\d/i, "obietnica czasu zwrotu"],
  [
    /\bodda\s+(zespo[lł]owi|ci|firmie)\s+[\d\wąćęłńóśźż–-]*\s*godzin/i,
    "obietnica odzyskanych godzin",
  ],
];
for (const f of sourceFiles) {
  const clean = stripComments(read(f));
  for (const [wzor, opis] of DEKLARACJE) {
    const trafienie = clean.match(wzor);
    if (trafienie) {
      add("klienci", `${f}: ${opis}, fragment "${trafienie[0].trim()}"`);
    }
  }
}

// --- 3. metadata na kazdej stronie ---
const TYTUL_MAX = 60;
const OPIS_MAX = 160;
// Duplikat tytulu znaczy, ze dwie strony walcza w wyszukiwarce o to samo.
const znaneTytuly = new Map();
const pages = sourceFiles.filter(
  (f) =>
    (/^app\/.*\/page\.tsx$/.test(f) && !/\/_/.test(f)) || f === "app/page.tsx",
);
for (const f of pages) {
  const body = read(f);
  if (body.startsWith('"use client"')) continue; // metadata siedzi w layout albo rodzicu
  if (f === "app/page.tsx") continue; // strona glowna dziedziczy metadata z layoutu
  if (f === "app/embed/rata/page.tsx" || f === "app/embed/zdolnosc/page.tsx" || f === "app/embed/pv/page.tsx" || f === "app/embed/newsletter/page.tsx" || f === "app/embed/landing/page.tsx") continue; // wstawka iframe, noindex
  if (f === "app/panel/page.tsx") continue; // chroniony haslem, poza indeksem
  if (/export async function generateMetadata/.test(body)) continue; // trasy dynamiczne
  if (!/export const metadata/.test(body))
    add("metadata", `${f}: brak metadata`);
  else {
    const tytul = body
      .slice(body.indexOf("export const metadata"))
      .match(/\btitle:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
    const opis = body
      .slice(body.indexOf("export const metadata"))
      .match(/\bdescription:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
    if (!tytul) add("metadata", `${f}: brak title`);
    // Wyszukiwarka ucina tytul okolo 60 znakow, a opis okolo 160, zwykle w
    // polowie zdania. Kontrola stoi tutaj, bo raz poprawione dlugosci wracaja
    // przy kazdej nowej stronie pisanej z glowy.
    else if (tytul.length > TYTUL_MAX)
      add(
        "metadata",
        `${f}: title ma ${tytul.length} znakow, limit ${TYTUL_MAX}`,
      );
    if (!opis) add("metadata", `${f}: brak description`);
    else if (opis.length > OPIS_MAX)
      add(
        "metadata",
        `${f}: description ma ${opis.length} znakow, limit ${OPIS_MAX}`,
      );
    if (tytul && !znaneTytuly.has(tytul)) znaneTytuly.set(tytul, f);
    else if (tytul)
      add("metadata", `${f}: title powtarza sie z ${znaneTytuly.get(tytul)}`);
    if (!/alternates:\s*\{[\s\S]{0,120}canonical/.test(body))
      add("metadata", `${f}: brak canonical`);
  }
}

// --- 4. strony sieroty: brak linku wewnetrznego ---
const allSource = sourceFiles.map((f) => read(f)).join("\n");
const routeOf = (f) =>
  "/" +
  f
    .replace(/^app\//, "")
    .replace(/\/page\.tsx$/, "")
    .replace(/^page\.tsx$/, "");
for (const f of pages) {
  const route = routeOf(f);
  if (route === "/" || /\[/.test(route)) continue;
  const linked =
    allSource.includes(`href="${route}"`) ||
    allSource.includes(`href: "${route}"`) ||
    allSource.includes(`"${route}"`) ||
    allSource.includes(`\`${route}?`);
  if (!linked) add("sierota", `${route}: zadna strona do niej nie linkuje`);
}

// --- 5. sitemap zawiera kazda strone i odwrotnie ---
const sitemap = read("app/sitemap.ts");
for (const f of pages) {
  const route = routeOf(f);
  if (route === "/") continue;
  if (/\[/.test(route)) continue; // trasy dynamiczne
  // artykuly wchodza do sitemap petla po tablicy articles, nie literalem
  if (route.startsWith("/strefa-wiedzy/")) continue;
  // Strony celowo poza indeksem. Zamiast trzymac reczna liste, czytamy
  // deklaracje ze zrodla: jesli strona sama mowi wyszukiwarce, ze nie chce
  // byc indeksowana, to jej brak w mapie jest zgodny z zamiarem.
  const zrodlo = read(f);
  if (/robots:\s*\{[^}]*index:\s*false/.test(zrodlo)) continue;
  if (["/cv", "/dziekuje", "/panel"].includes(route)) continue;
  if (!sitemap.includes(route)) add("sitemap", `${route}: brak w sitemap`);
}

// --- 6. kody HTTP na produkcji ---
if (LIVE) {
  const urls = [...sitemap.matchAll(/\$\{baseUrl\}(\/[a-z0-9\-/]*)/g)].map(
    (m) => m[1],
  );
  const uniq = [...new Set(urls)];
  const results = await Promise.all(
    uniq.map(async (u) => {
      try {
        const r = await fetch(`https://www.fluxlab.pl${u}`, {
          redirect: "follow",
        });
        return { u, status: r.status };
      } catch {
        return { u, status: 0 };
      }
    }),
  );
  for (const r of results)
    if (r.status !== 200) add("http", `${r.u}: kod ${r.status}`);
  console.log(`Sprawdzono ${uniq.length} adresow na produkcji.`);
}

// --- 7. llms.txt linkuje tylko do stron, ktore istnieja ---
// Ten plik czytaja asystenci AI, nie ludzie klikajacy po menu, wiec zly link
// nie ujawni sie jako "strona sierota" ani zepsuty przycisk, tylko jako cicha
// zla odpowiedz udzielona gdzies poza nasza strona.
const llms = read("public/llms.txt");
const routySet = new Set(pages.map(routeOf));
routySet.add("/");
for (const plik of fs.readdirSync(path.join(ROOT, "lib/poradniki")))
  for (const m of read(`lib/poradniki/${plik}`).matchAll(/\bslug:\s*"([^"]+)"/g))
    routySet.add(`/strefa-wiedzy/${m[1]}`);
for (const m of llms.matchAll(/https:\/\/fluxlab\.pl(\/[a-z0-9-/]*)(\.[a-z]+\b)?/g)) {
  const route = m[1].replace(/\/$/, "") || "/";
  if (m[2] ? !fs.existsSync(path.join(ROOT, "public", route + m[2])) : !routySet.has(route))
    add("llms.txt", `${route}: link w llms.txt, takiej strony nie ma`);
}

// --- 8. Sankcje z art. 106ni: data przesuniecia spojna wszedzie, gdzie pada ---
// Ten rozjazd juz raz sie zdarzyl (KsefCheck.tsx mial 2027, ListaKsef2027.tsx
// i llms.txt mialy juz poprawione 2028) i nikt by go nie zauwazyl, bo obie
// strony wygladaja osobno spojnie, dopiero porownanie ze soba to pokazuje.
const MIESIACE = {
  stycznia: "01",
  lutego: "02",
  marca: "03",
  kwietnia: "04",
  maja: "05",
  czerwca: "06",
  lipca: "07",
  sierpnia: "08",
  wrzesnia: "09",
  pazdziernika: "10",
  listopada: "11",
  grudnia: "12",
};
const znormalizuj = (dzien, miesiac, rok) => {
  const mm = /^\d+$/.test(miesiac)
    ? miesiac.padStart(2, "0")
    : MIESIACE[miesiac.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")];
  if (!mm) return null;
  return `${rok}-${mm}-${dzien.padStart(2, "0")}`;
};
const SANKCJE_PLIKI = [
  "lib/terminy-ksef.ts",
  "components/KsefCheck.tsx",
  "components/ListaKsef2027.tsx",
  "public/llms.txt",
];
const sankcjeDaty = new Map();
for (const plik of SANKCJE_PLIKI) {
  if (!exists(plik)) continue;
  const tresc = read(plik);
  for (const m of tresc.matchAll(
    /106ni[\s\S]{0,400}?przesun\S*[\s\S]{0,80}?(\d{1,2})[.\s](\d{1,2}|\w+)\.?\s?(\d{4})/g,
  )) {
    const data = znormalizuj(m[1], m[2], m[3]);
    if (!data) continue;
    const zbior = sankcjeDaty.get(data) ?? new Set();
    zbior.add(plik);
    sankcjeDaty.set(data, zbior);
  }
}
if (sankcjeDaty.size > 1) {
  const opis = [...sankcjeDaty.entries()]
    .map(([data, pliki]) => `${data} w ${[...pliki].join(", ")}`)
    .join(" vs ");
  add("106ni", `data przesuniecia sankcji niespojna: ${opis}`);
} else if (sankcjeDaty.size === 0) {
  add(
    "106ni",
    "nie znaleziono zadnej daty przesuniecia sankcji przy wzmiance o 106ni",
  );
}

// Pierwsza osoba liczby pojedynczej. Fluxlab wystepuje jako firma, wiec
// "sprawdzam" i "moje" nie moga wrocic do tresci. Kontrola jest tu dlatego,
// ze przy 150 plikach nikt tego nie wypatrzy okiem, a jeden cykl pisany w
// starej konwencji rozjezdza cala strone. Wyjatki: dane rejestrowe, CV,
// przelacznik licznika dotyczacy jednej przegladarki i cytaty cudzych slow.
{
  // Nie lista slow, tylko koncowki. Poprzednia wersja wyliczala kilkanascie
  // czasownikow i przepuscila 191 innych, w tym "porzadkuje" i "zamieniam" w
  // jednym zdaniu na stronie glownej, co wytknal ktos z zewnatrz. Koncowka
  // -uje i -am to w polszczyznie niemal zawsze pierwsza osoba liczby
  // pojedynczej, wiec sprawdzamy je wprost, a rzeczowniki na -am trzymamy na
  // krotkiej liscie wyjatkow.
  const RZECZOWNIKI_AM = new Set([
    "zamawiam",
    "zgadzam", // klauzula zgody wypowiadana przez klienta
    "diagram",
    "bram", // dopełniacz l.mn. od „brama”
    "program",
    "harmonogram",
    "spam",
    "stream",
    "team",
    "reklam",
    "gram",
    "telegram",
    "instagram",
    "caterham",
    "sam",
    "tam",
    "mam",
  ]);
  const NIEREGULARNE = new Set([
    "pomogę",
    "wskażę",
    "zobaczę",
    "podchodzę",
    "dobiorę",
    "dostanę",
    "stracę",
    "przechodzę",
    "ważę",
    "mylę",
    "zdążę",
    "poproszę",
    "usunę",
    "zważę",
    "zlecę",
    "zadaję",
    "uznaję",
    "zechcę",
    "wejdę",
    "rozbiję",
    "otworzę",
    "zestawię",
    "pobiorę",
    "wyciągnę",
    "sprzedaję",
    "dokończę",
    "oddzwonię",
    "znajdę",
    "wyślę",
    "odeślę",
    "pokażę",
    "zmierzę",
    "sprawdzę",
    "piszę",
    "robię",
    "liczę",
    "widzę",
    "jestem",
    "zamknę",
    "moje",
    "mojego",
    "moją",
    "mój",
  ]);
  const SLOWO = /[a-ząćęłńóśźż]{4,}/gi;
  const pierwszaOsoba = (w) => {
    const l = w.toLowerCase();
    if (RZECZOWNIKI_AM.has(l)) return false;
    if (NIEREGULARNE.has(l)) return true;
    if (l.endsWith("uję")) return true;
    if (l.endsWith("am")) return true;
    return false;
  };
  const POMIN = [
    "app/cv/",
    "app/nie-licz-mnie/",
    "components/WylaczLicznik.tsx",
  ];
  const CYTAT = /„[^”]*”/g;
  const katalogi = ["app", "components", "lib"];
  const stos = [...katalogi];
  while (stos.length) {
    const biezacy = stos.pop();
    const pelna = path.join(ROOT, biezacy);
    if (!fs.existsSync(pelna)) continue;
    for (const wpis of fs.readdirSync(pelna, { withFileTypes: true })) {
      const wzgledna = path.join(biezacy, wpis.name);
      if (wpis.isDirectory()) {
        stos.push(wzgledna);
        continue;
      }
      if (!/\.(tsx|ts)$/.test(wpis.name)) continue;
      if (POMIN.some((x) => wzgledna.replace(/\\/g, "/").includes(x))) continue;
      const linie = read(wzgledna).split("\n");
      linie.forEach((l, i) => {
        const t = l.trim();
        if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*"))
          return;
        // Zdanie wpisywane przez odwiedzającego, oznaczone na końcu linii.
        if (l.includes("// głos klienta")) return;
        // Identyfikatory zdarzen licznika (audyt_klik_zlecam) nie sa tekstem
        // dla czytelnika, a ich zmiana zerwalaby ciaglosc danych w statystykach.
        const bezCytatow = l
          .replace(CYTAT, "")
          .replace(/[a-z]+_[a-z_]+/gi, " ")
          // Typy i nazwy w camelCase (MediaStream) to kod, nie tekst.
          .replace(/\b[A-Za-z]*[a-z][A-Z][A-Za-z]*/g, " ");
        const slowa = bezCytatow.match(SLOWO) ?? [];
        const trafione = slowa.find(pierwszaOsoba);
        if (trafione)
          add("liczba pojedyncza", `${wzgledna}:${i + 1}: "${trafione}"`);
      });
    }
  }
}

// --- 1g2. do odwiedzającego na „ty” ---
// Paweł 16.10.2026: strona mówi do klienta w liczbie pojedynczej („Twoja
// strona”, „sprawdź”, „Wyślij”). Formy „Wy” („Wasza”, „sprawdźcie”) wracały.
{
  const ZAIMKI = /^(wasz|wasza|wasze|waszego|waszej|waszym|waszą|wasi|waszych|waszymi|wam|wami)$/i;
  // Sama końcówka -cie to za mało („etacie”, „czacie”, „Śródmieście”), więc
  // łapiemy tylko końcówki czasownikowe i znane czasowniki.
  const CZASOWNIK = [
    /(ujecie|jcie|źcie|ńcie|wcie|bcie|szcie|czcie|rzcie)$/,
    /(ali|ili|yli|eli)ście$/,
    /^(ma|pomaga|ustala|wystawia|sprząta|usuwa|wraca|porówna|odpowiada|rozlicza|wycenia|czeka|szuka|dzwoni|prowadzi|sprzeda|wysyła|korzysta|działa|zamawia|wypełnia|zarządza|przyjmuje|obsługuje)cie$/,
    /(robi|widzi|dzi|wozi|radzi|lubi|woli|płaci|mówi|tworzy|liczy|cieszy|zdąży|zobaczy|prosi)cie$/,
    /^(chce|może|pomoże|będzie|wie|idzie|pisze|napisze|podpisze|odbierze|dowiezie|rozumie|znacie|dajecie)cie$|^(chcecie|możecie|pomożecie|będziecie|wiecie|piszecie|podpiszecie|odbierzecie|dowieziecie|rozumiecie|znacie|dajecie|jesteście|idziecie)$/,
  ];
  const NIE_WY = new Set(["koszcie", "poczcie", "specjaliście"]);
  const WY = (w) => {
    const m = w.toLowerCase();
    return ZAIMKI.test(w) || (!NIE_WY.has(m) && CZASOWNIK.some((r) => r.test(m)));
  };
  // Pytanie klienta do nas w treści („Czy robicie sklepy?”).
  const PYTANIE_KLIENTA =
    /\bczy\s+(\p{L}+\s+){0,3}(robicie|pomagacie|gwarantujecie|zajmujecie|tworzycie|prowadzicie|wyceniacie|przyjmujecie|obsługujecie)[^?.!"]*\?/giu;
  const POMIN = [
    "app/api/",
    "lib/audyt-raport.ts",
    "components/WylaczLicznik.tsx",
    "app/nie-licz-mnie/",
    "app/cv/",
  ];
  const CYTAT = /„[^”]*”/g;
  const stos = ["app", "components", "lib"];
  while (stos.length) {
    const biezacy = stos.pop();
    const pelna = path.join(ROOT, biezacy);
    if (!fs.existsSync(pelna)) continue;
    for (const wpis of fs.readdirSync(pelna, { withFileTypes: true })) {
      const wzgledna = path.join(biezacy, wpis.name);
      if (wpis.isDirectory()) {
        stos.push(wzgledna);
        continue;
      }
      if (!/\.(tsx|ts)$/.test(wpis.name)) continue;
      if (POMIN.some((x) => wzgledna.replace(/\\/g, "/").includes(x))) continue;
      read(wzgledna)
        .split("\n")
        .forEach((l, i) => {
          const t = l.trim();
          if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*"))
            return;
          // Pytanie FAQ zadaje klient do nas („Czy robicie sklepy?”).
          if (/^(q|question|pytanie):/.test(t)) return;
          if (l.includes("// głos klienta")) return;
          const tekst = l
            .replace(CYTAT, "")
            .replace(PYTANIE_KLIENTA, " ")
            .replace(/[\p{L}\w]+\s*[(:]/gu, " ")
            .replace(/\.[\p{L}\w]+/gu, " ")
            .replace(/\b(const|let|function|import|from)\s+[\p{L}\w{}, ]+/gu, " ");
          const trafione = (tekst.match(/[\p{L}]+/gu) ?? []).find(WY);
          if (trafione)
            add("forma wy", `${wzgledna}:${i + 1}: "${trafione}"`);
        });
    }
  }
}

// --- 1h. jeden adres, jedna nazwa ---
// Ten sam adres nazywal sie na kaflu narzedzi, w katalogu produktow i w menu
// trzema roznymi zdaniami. Nazwa kanoniczna stoi w lib/sekcje.ts; kafle
// narzedzi (pole title) i pozycje katalogu (pole name) maja ja powtarzac,
// a pytanie z kafla trafia do osobnego pola `pytanie`. Nazwy filarow maja
// byc nazwami grup uslug.
{
  const sekcjeSrc = read("lib/sekcje.ts");
  const nazwy = new Map(
    [...sekcjeSrc.matchAll(/\bs\("([^"]+)",\s*"([^"]+)"\)/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
  const sprawdz = (zrodlo, href, nazwa) => {
    const kanon = nazwy.get(href.split("#")[0]);
    if (kanon === undefined) {
      add("nazwa", `${zrodlo}: ${href} nie ma wpisu w lib/sekcje.ts`);
    } else if (kanon !== nazwa) {
      add(
        "nazwa",
        `${zrodlo}: ${href} nazywa sie "${nazwa}", w lib/sekcje.ts "${kanon}"`,
      );
    }
  };
  // Adres z kotwica to osobna pozycja cennika na stronie uslugi (naprawa
  // obok budowy strony), wiec ma wlasna nazwe.
  for (const c of catalog)
    if (!c.href.includes("#")) sprawdz("lib/products.ts", c.href, c.name);
  for (const wpis of narzedzia.split(/\n  \{\n/).slice(1)) {
    const href = wpis.match(/\n    href: "([^"]+)"/)?.[1];
    const title = wpis.match(/^    title: "([^"]+)"/)?.[1];
    if (href && title) sprawdz("lib/narzedzia.ts", href, title);
  }
  const grupyUslug = new Set(
    [...sekcjeSrc.matchAll(/nazwa: "([^"]+)",\n\s+hub: "\/[^"]+"/g)].map(
      (m) => m[1],
    ),
  );
  for (const m of filaryTresc.matchAll(/nazwa: "([^"]+)"/g)) {
    if (!grupyUslug.has(m[1])) {
      add("nazwa", `lib/filary.ts: filar "${m[1]}" nie jest grupa z lib/sekcje.ts`);
    }
  }
}

// --- 98. odstepy, promienie i cienie tylko ze skali ---
// Wartosci w nawiasach kwadratowych omijaja skale Tailwinda. Dozwolone sa
// te, ktore wpisano swiadomie (ramka realizacji, poswiata tla); nowa wymaga
// decyzji i dopisania tutaj.
const DOZWOLONE_ARBITRALNE = new Set([
  "rounded-[2.6rem]",
  "rounded-[1.75rem]",
  "rounded-[1.6rem]",
  "shadow-[0_0_14px_4px_rgba(99,102,241,0.55)]",
  "shadow-[0_0_14px_4px_rgba(107,114,128,0.5)]",
  "shadow-[0_0_12px_rgba(0,0,0,0.35)]",
  "px-[max(1.5rem,calc((100%-72rem)/2+1.5rem))]",
  "p-[3px]",
  "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
  "pt-[12vh]",
]);
for (const f of sourceFiles) {
  for (const m of read(f).matchAll(/\b(?:rounded|shadow|[pm][xytblr]?|gap(?:-[xy])?|space-[xy])-\[[^\]\s"'`]*\]/g)) {
    if (!DOZWOLONE_ARBITRALNE.has(m[0]))
      add("skala", `${f}: wartosc spoza skali ${m[0]}`);
  }
}

const byKind = {};
for (const p of problems) (byKind[p.kind] ||= []).push(p.msg);

if (!problems.length) {
  console.log("SPOJNOSC OK: brak rozjazdow.");
  process.exit(0);
}
console.log(`ROZJAZDY: ${problems.length}`);
for (const [kind, msgs] of Object.entries(byKind)) {
  console.log(`\n[${kind}] ${msgs.length}`);
  for (const m of msgs.slice(0, Number(process.env.SPOJNOSC_ILE ?? 40))) console.log("  - " + m);
  if (msgs.length > 40) console.log(`  ... i ${msgs.length - 40} wiecej`);
}
process.exit(1);
