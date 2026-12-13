/**
 * Kontrole typowe dla sklepu internetowego, dokładane do zwykłego audytu
 * strony w /api/audyt-sklepu. Nic tu nie składa zamówienia ani nie loguje:
 * czytamy publiczne strony (główna, kategoria, karta produktu, koszyk).
 */

import { MNOZNIK_WYCENY, type Ustalenie, type Waga } from "./audyt-ocena";
import { zmierzLighthouse, type WynikLighthouse } from "./audyt-lighthouse";
import { pobierzPrzezZyte } from "./zyte";

type Tryb = boolean | "zyte";

const UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 (compatible; FluxlabAudyt/1.0; +https://fluxlab.pl/audyt)";

export type Platforma = { id: string; nazwa: string; wersja: string | null };

export type StronaSklepu = {
  rola: "glowna" | "kategoria" | "produkt";
  adres: string;
  status: number | null;
  ttfbMs: number | null;
  htmlKB: number | null;
  lighthouse: WynikLighthouse | null;
};

export type WynikSklepu = {
  platforma: Platforma | null;
  strony: StronaSklepu[];
  koszyk: { adres: string | null; status: number | null; ok: boolean | null };
  platnosci: string[];
  dostawy: string[];
};

type Odp = {
  status: number;
  html: string;
  naglowki: Headers;
  ms: number;
  adres: string;
};

/** Nagłówki jak w zwykłym audycie strony. Część zapór (np. Cloudflare) odrzuca
 *  zapytanie z adresu serwera, gdy przedstawia się jako iPhone. */
const ZAPASOWE = {
  "user-agent":
    "Mozilla/5.0 (compatible; FluxlabAudyt/1.0; +https://fluxlab.pl/audyt)",
  "accept-encoding": "gzip, deflate, br",
};

async function pobierz(
  adres: string,
  czasMs = 10_000,
  zapas: Tryb = false,
): Promise<Odp | null> {
  const start = Date.now();
  if (zapas === "zyte") {
    const z = await pobierzPrzezZyte(adres, Math.max(czasMs, 30_000));
    if (!z) console.error("audyt sklepu, Zyte bez odpowiedzi:", adres);
    return z
      ? {
          status: z.status,
          html: z.tekst.slice(0, 1_500_000),
          naglowki: z.naglowki,
          ms: Date.now() - start,
          adres: z.koncowy,
        }
      : null;
  }
  const ctl = new AbortController();
  const stop = setTimeout(() => ctl.abort(), czasMs);
  try {
    const r = await fetch(adres, {
      headers: zapas
        ? ZAPASOWE
        : {
            "user-agent": UA,
            accept: "text/html,application/xhtml+xml",
            "accept-language": "pl-PL,pl;q=0.9",
          },
      redirect: "follow",
      signal: ctl.signal,
    });
    const ms = Date.now() - start;
    const html = (await r.text()).slice(0, 1_500_000);
    return {
      status: r.status,
      html,
      naglowki: r.headers,
      ms,
      adres: r.url || adres,
    };
  } catch (e) {
    console.error("audyt sklepu, pobranie:", adres, String(e));
    return null;
  } finally {
    clearTimeout(stop);
  }
}

async function dlugosc(
  adres: string,
): Promise<{ bajty: number | null; typ: string }> {
  const ctl = new AbortController();
  const stop = setTimeout(() => ctl.abort(), 5_000);
  try {
    const r = await fetch(adres, {
      method: "HEAD",
      headers: {
        "user-agent": UA,
        accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      signal: ctl.signal,
    });
    const n = Number(r.headers.get("content-length"));
    return {
      bajty: Number.isFinite(n) && n > 0 ? n : null,
      typ: r.headers.get("content-type") ?? "",
    };
  } catch {
    return { bajty: null, typ: "" };
  } finally {
    clearTimeout(stop);
  }
}

const bezTagow = (s: string) =>
  s
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

function wersja(re: RegExp, t: string): string | null {
  return t.match(re)?.[1] ?? null;
}

export function rozpoznajPlatforme(html: string, h: Headers): Platforma | null {
  const gen = [...html.matchAll(/<meta\b[^>]*name=["']generator["'][^>]*>/gi)]
    .map((m) => m[0].match(/content=["']([^"']*)["']/i)?.[1] ?? "")
    .join(" ");
  const pb = (h.get("x-powered-by") ?? "") + " " + (h.get("powered-by") ?? "");
  if (
    /cdn\.shopify\.com|Shopify\.theme|x-shopify/i.test(html) ||
    h.get("x-shopid") ||
    h.get("x-shopify-stage")
  )
    return { id: "shopify", nazwa: "Shopify", wersja: null };
  if (/woocommerce/i.test(html) || /WooCommerce/i.test(gen)) {
    const w =
      wersja(/WooCommerce\s+(\d+\.\d+(?:\.\d+)?)/i, gen) ??
      wersja(/woocommerce[^"']*\.(?:css|js)\?ver=(\d+\.\d+(?:\.\d+)?)/i, html);
    return { id: "woocommerce", nazwa: "WooCommerce", wersja: w };
  }
  if (/prestashop/i.test(html + gen + pb) || /var prestashop\s*=/.test(html)) {
    const w =
      wersja(/PrestaShop\s+(\d+\.\d+(?:\.\d+)*)/i, gen + pb) ??
      wersja(
        /"prestashop"\s*:\s*\{[^}]*"version"\s*:\s*"(\d+\.\d+(?:\.\d+)*)"/i,
        html,
      );
    return { id: "prestashop", nazwa: "PrestaShop", wersja: w };
  }
  if (
    /shoper/i.test(gen) ||
    /\/userdata\/public\/|shoper\.pl|shoperapp/i.test(html)
  )
    return { id: "shoper", nazwa: "Shoper", wersja: null };
  if (
    /idosell|iai-shop|iai_/i.test(gen + html.slice(0, 200_000)) ||
    /\/gfx\/pol\//.test(html)
  )
    return { id: "idosell", nazwa: "IdoSell (IAI-Shop)", wersja: null };
  if (/Magento|mage-init|\/static\/version\d+/i.test(html + gen))
    return { id: "magento", nazwa: "Magento", wersja: null };
  if (/sky-shop|skyshop/i.test(html + gen))
    return { id: "skyshop", nazwa: "Sky-Shop", wersja: null };
  if (/opencart|catalog\/view\/theme/i.test(html + gen))
    return { id: "opencart", nazwa: "OpenCart", wersja: null };
  return null;
}

function linki(
  html: string,
  baza: string,
): { href: string; fragment: string }[] {
  const wyniki: { href: string; fragment: string }[] = [];
  const widziane = new Set<string>();
  for (const m of html.matchAll(
    /<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,300}?)<\/a>/gi,
  )) {
    try {
      const u = new URL(m[1].replace(/&amp;/g, "&"), baza);
      if (u.origin !== new URL(baza).origin) continue;
      u.hash = "";
      const k = u.toString();
      if (widziane.has(k)) continue;
      widziane.add(k);
      wyniki.push({ href: k, fragment: m[0] });
    } catch {
      /* zły adres */
    }
  }
  return wyniki;
}

const NIE_TA_STRONA =
  /\/(koszyk|cart|basket|checkout|zamowienie|moje-konto|my-account|login|logowanie|rejestracja|kontakt|contact|regulamin|polityka|blog|aktualnosci|o-nas|wishlist|porownanie)([/?.-]|$)|gift-?cards?|karta-podarunkowa|bon-podarunkow|voucher|\.(jpg|jpeg|png|webp|pdf|zip)(\?|$)/i;

const WZORCE: Record<string, { kategoria: RegExp; produkt: RegExp }> = {
  woocommerce: {
    kategoria:
      /\/(kategoria-produktu|product-category|kategoria|sklep|shop)\/[^/]+/i,
    produkt: /\/(produkt|product)\/[^/]+\/?(\?|$)/i,
  },
  shopify: {
    kategoria: /\/collections\/[^/?]+(\?|$)/i,
    produkt: /\/products\/[^/?]+(\?|$)/i,
  },
  prestashop: {
    kategoria: /\/\d+-[a-z0-9-]+(\?|$)/i,
    produkt: /\/(?:[a-z0-9-]+\/)?\d+(?:-\d+)?-[a-z0-9-]+\.html(\?|$)/i,
  },
  shoper: {
    kategoria: /\/(?:pl\/)?c\/[^/]+\/\d+/i,
    produkt: /\/(?:pl\/)?p\/[^/]+\/\d+/i,
  },
  idosell: {
    kategoria: /\/pl\/menu\/[^/]+-\d+\.html/i,
    produkt: /\/product-pol-\d+-[^/]+\.html|\/pl\/product\/[^/]+/i,
  },
};
const OGOLNE = {
  kategoria: /\/(kategori|category|collections?|sklep|shop|katalog|c)\/[^/]+/i,
  produkt:
    /\/(produkt|product|products|p|artykul|towar)\/[^/]+|[^/]+-p-?\d+|-\d{3,}\.html/i,
};

function wybierz(
  lista: { href: string; fragment: string }[],
  re: RegExp,
  pomin: Set<string>,
): string | null {
  for (const l of lista) {
    if (pomin.has(l.href) || NIE_TA_STRONA.test(new URL(l.href).pathname))
      continue;
    if (re.test(new URL(l.href).pathname + new URL(l.href).search))
      return l.href;
  }
  return null;
}

const ZNACZNIK_PRODUKTU =
  /"@type"\s*:\s*"Product"|og:type["']?\s+content=["']product|schema\.org\/Product|add-to-cart|dodaj do koszyka|name=["']add["']|name=["']id_product["']|product-form/i;
const MARKA =
  /\/(marka|marki|brand|brands|producent|producenci|manufacturer)\//i;

function sciezka(href: string): string {
  try {
    return decodeURIComponent(new URL(href).pathname);
  } catch {
    return new URL(href).pathname;
  }
}

/** Linki, które wyglądają na kartę produktu: długi adres z myślnikami albo
 *  .html, z obrazkiem w kafelku i powtórzone (obraz, nazwa, przycisk). */
function kandydaciProduktu(
  html: string,
  lista: { href: string; fragment: string }[],
  pomin: Set<string>,
): string[] {
  const ile = new Map<string, number>();
  for (const l of lista) ile.set(l.href, 0);
  for (const m of html.matchAll(/href=["']([^"'#]+)["']/gi)) {
    const h = m[1].replace(/&amp;/g, "&");
    for (const k of ile.keys())
      if (k.endsWith(h) && h.length > 8) ile.set(k, (ile.get(k) ?? 0) + 1);
  }
  return lista
    .filter((l) => {
      const u = new URL(l.href);
      const s = sciezka(l.href);
      const ost = s.replace(/\/$/, "").split("/").pop() ?? "";
      return (
        !pomin.has(l.href) &&
        s !== "/" &&
        !NIE_TA_STRONA.test(s) &&
        !MARKA.test(s) &&
        !/add|id_product|add-to-cart/i.test(u.search) &&
        (/\.html?$/i.test(ost) || (ost.match(/-/g) ?? []).length >= 3)
      );
    })
    .map((l) => ({
      href: l.href,
      p: (/<img/i.test(l.fragment) ? 3 : 0) + Math.min(ile.get(l.href) ?? 0, 5),
    }))
    .sort((a, b) => b.p - a.p)
    .map((x) => x.href);
}

/** Linki z menu, które mogą być kategorią: krótki adres bez obrazka,
 *  bez parametrów i nie produkt. Marki na końcu. */
function kandydaciKategorii(
  lista: { href: string; fragment: string }[],
  produkty: Set<string>,
  pomin: Set<string>,
): string[] {
  const k = lista.filter((l) => {
    const u = new URL(l.href);
    const s = sciezka(l.href);
    return (
      !pomin.has(l.href) &&
      !produkty.has(l.href) &&
      s !== "/" &&
      !u.search &&
      !NIE_TA_STRONA.test(s) &&
      !/\.html?$/i.test(s) &&
      !/<img/i.test(l.fragment) &&
      s.replace(/^\/|\/$/g, "").split("/").length <= 2 &&
      !/\/(strona|page|info|cms|content|pomoc|faq|dostawa|platnosci|o-firmie|sitemap|mapa)/i.test(
        s,
      )
    );
  });
  return [
    ...k.filter((l) => !MARKA.test(sciezka(l.href))),
    ...k.filter((l) => MARKA.test(sciezka(l.href))),
  ].map((l) => l.href);
}

/** Obiekty JSON-LD ze strony, z rozwiniętym @graph. */
function jsonLd(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  for (const m of html.matchAll(
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      const dane = JSON.parse(m[1].trim());
      const stos = Array.isArray(dane) ? [...dane] : [dane];
      while (stos.length) {
        const o = stos.pop();
        if (!o || typeof o !== "object") continue;
        out.push(o as Record<string, unknown>);
        const g = (o as { "@graph"?: unknown })["@graph"];
        if (Array.isArray(g)) stos.push(...g);
      }
    } catch {
      /* niepoprawny JSON-LD */
    }
  }
  return out;
}

const maTyp = (o: Record<string, unknown>, typ: string) => {
  const t = o["@type"];
  return Array.isArray(t) ? t.includes(typ) : t === typ;
};

function pierwszaCena(o: unknown): Record<string, unknown> | null {
  if (!o) return null;
  const lista = Array.isArray(o) ? o : [o];
  const x = lista[0];
  return x && typeof x === "object" ? (x as Record<string, unknown>) : null;
}

const PLATNOSCI: [string, RegExp][] = [
  ["BLIK", /\bblik\b/i],
  ["Przelewy24", /przelewy\s?24|\bp24\b/i],
  ["PayU", /\bpayu\b/i],
  ["Tpay", /\btpay\b/i],
  ["Paynow", /paynow/i],
  ["PayPo", /\bpaypo\b/i],
  ["karta", /\b(visa|mastercard)\b|płatność kartą|karta płatnicza/i],
  ["Apple Pay / Google Pay", /apple\s?pay|google\s?pay/i],
  ["płatność przy odbiorze", /za pobraniem|przy odbiorze/i],
];
const KOD_PLATNOSCI: Record<string, RegExp> = {
  BLIK: /blik[^"'\s]*\.(svg|png|webp|jpe?g)|alt=["'][^"']*\bblik\b/i,
  Przelewy24: /przelewy24/i,
  PayU: /payu\.com|payu-|ps_payu|payu_|\/payu\//i,
  Tpay: /tpay\.com|\/tpay\//i,
  Paynow: /paynow/i,
  PayPo: /paypo/i,
};
const DOSTAWY: [string, RegExp][] = [
  ["InPost", /inpost|paczkomat/i],
  ["DPD", /\bdpd\b/i],
  ["DHL", /\bdhl\b/i],
  ["GLS", /\bgls\b/i],
  ["Orlen Paczka", /orlen paczka/i],
  ["Poczta Polska", /poczta polska/i],
  ["UPS", /\bups\b/i],
  ["kurier", /\bkurier/i],
];

const kwota = (zl: number) =>
  zl > 0 ? Math.max(5, Math.round((zl * MNOZNIK_WYCENY) / 5) * 5) : 0;

function u(
  klucz: string,
  waga: Waga,
  tytul: string,
  fakt: string,
  skutek: string,
  koszt: number,
  dostep: string,
  zysk: string,
  samodzielnie = false,
): Ustalenie {
  return {
    klucz,
    obszar: "sklep",
    waga,
    tytul,
    fakt,
    skutek,
    koszt: kwota(koszt),
    skalowane: true,
    samodzielnie,
    dostep,
    zysk,
  };
}

const PANEL = "dostęp do panelu sklepu";
const SERWER = "dostęp do serwera lub panelu hostingu";

function obrazy(
  html: string,
  baza: string,
): { adres: string; slider: boolean }[] {
  const wynik: { adres: string; slider: boolean }[] = [];
  const widziane = new Set<string>();
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const t = m[0];
    const src =
      t.match(/\b(?:data-src|data-lazy-src|src)=["']([^"']+)["']/i)?.[1] ??
      t.match(/srcset=["']\s*([^\s"',]+)/i)?.[1];
    if (!src || src.startsWith("data:")) continue;
    try {
      const adres = new URL(src.replace(/&amp;/g, "&"), baza).toString();
      if (widziane.has(adres)) continue;
      widziane.add(adres);
      const przed = html.slice(Math.max(0, (m.index ?? 0) - 400), m.index ?? 0);
      wynik.push({
        adres,
        slider: /(slider|slick|swiper|carousel|banner|hero)/i.test(przed + t),
      });
    } catch {
      /* zły adres */
    }
  }
  return wynik;
}

const rozmiarKB = (b: number) => `${Math.round(b / 1024)} KB`;

async function ocenObrazy(
  strony: { rola: string; html: string; adres: string }[],
  platforma: Platforma | null,
): Promise<Ustalenie[]> {
  const kandydaci: { adres: string; rola: string; slider: boolean }[] = [];
  const wid = new Set<string>();
  for (const s of strony) {
    for (const o of obrazy(s.html, s.adres).slice(0, 14)) {
      if (wid.has(o.adres)) continue;
      wid.add(o.adres);
      kandydaci.push({ ...o, rola: s.rola });
    }
  }
  const proba = kandydaci.slice(0, 24);
  const wymiary = await Promise.all(proba.map((o) => dlugosc(o.adres)));
  const ciezkie = proba
    .map((o, i) => ({ ...o, ...wymiary[i] }))
    .filter((o) => o.bajty !== null);
  const nowy = (typ: string) => /webp|avif/i.test(typ);
  const png = ciezkie.filter(
    (o) =>
      /\.png(\?|$)/i.test(o.adres) && !nowy(o.typ) && (o.bajty ?? 0) > 150_000,
  );
  const jpgDuze = ciezkie.filter(
    (o) =>
      /\.jpe?g(\?|$)/i.test(o.adres) &&
      !nowy(o.typ) &&
      (o.bajty ?? 0) > 400_000,
  );
  const nowoczesne = proba.filter(
    (o, i) => /\.(webp|avif)(\?|$)/i.test(o.adres) || nowy(wymiary[i].typ),
  ).length;
  const wynik: Ustalenie[] = [];

  if (png.length) {
    const naSliderze = png.filter((o) => o.slider).length;
    const suma = png.reduce((s, o) => s + (o.bajty ?? 0), 0);
    const najw = [...png].sort((a, b) => (b.bajty ?? 0) - (a.bajty ?? 0))[0];
    wynik.push(
      u(
        "sklep_png",
        suma > 1_000_000 || naSliderze ? "wazne" : "drobne",
        "Ciężkie obrazy PNG zamiast WebP lub AVIF",
        `${png.length} obrazów PNG waży razem ${rozmiarKB(suma)}${naSliderze ? `, w tym ${naSliderze} na sliderze lub banerze` : ""}. Największy: ${rozmiarKB(najw.bajty ?? 0)} (${new URL(najw.adres).pathname.split("/").pop()}).`,
        "Telefon pobiera megabajty grafiki, zanim pokaże ofertę. Przy wolnym łączu klient wychodzi, zanim zobaczy produkt, a Google obniża ocenę szybkości.",
        180,
        PANEL,
        "Strona ładuje się wyraźnie szybciej na telefonie, a klient częściej dociera do oferty.",
      ),
    );
  }
  if (jpgDuze.length) {
    wynik.push(
      u(
        "sklep_jpg_duze",
        "drobne",
        "Zdjęcia JPEG większe niż potrzeba",
        `${jpgDuze.length} zdjęć JPEG ma ponad 400 KB każde (największe ${rozmiarKB(Math.max(...jpgDuze.map((o) => o.bajty ?? 0)))}).`,
        "Zdjęcia produktów wyświetlane w małej ramce nie potrzebują oryginalnego rozmiaru z aparatu, a każdy zbędny kilobajt spowalnia kategorię.",
        120,
        PANEL,
        "Kategorie i karty produktów otwierają się szybciej.",
      ),
    );
  }
  if (proba.length >= 6 && nowoczesne === 0 && platforma?.id !== "shopify") {
    wynik.push(
      u(
        "sklep_brak_webp",
        "drobne",
        "Brak obrazów w formatach WebP lub AVIF",
        `Na zbadanych stronach żaden z ${proba.length} sprawdzonych obrazów nie jest w WebP ani AVIF.`,
        "Nowoczesne formaty są zwykle o jedną trzecią lżejsze przy tej samej jakości, więc sklep traci szybkość bez żadnej korzyści.",
        100,
        PANEL,
        "Mniej danych do pobrania na telefonie bez zmiany wyglądu zdjęć.",
      ),
    );
  }
  return wynik;
}

function ocenCache(
  home: Odp,
  drugi: Odp | null,
  platforma: Platforma | null,
): Ustalenie[] {
  const h = home.naglowki;
  const html = home.html;
  const wynik: Ustalenie[] = [];
  const lsHeader = [h, drugi?.naglowki]
    .map((x) => x?.get("x-litespeed-cache") ?? "")
    .join(" ");
  const wtyczka =
    /litespeed/i.test(html + (h.get("server") ?? "")) ||
    /wp-content\/plugins\/litespeed-cache/i.test(html)
      ? "LiteSpeed Cache"
      : /wp-rocket|wp-content\/cache\/min|wp-content\/cache\/wpr/i.test(html)
        ? "WP Rocket"
        : /w3 total cache|w3tc/i.test(html)
          ? "W3 Total Cache"
          : /wp-super-cache/i.test(html)
            ? "WP Super Cache"
            : /wp-fastest-cache|wpfc/i.test(html)
              ? "WP Fastest Cache"
              : null;
  const trafienie =
    /hit/i.test(lsHeader) ||
    /hit/i.test(h.get("x-cache") ?? "") ||
    /hit/i.test(drugi?.naglowki.get("x-cache") ?? "") ||
    /hit/i.test(h.get("cf-cache-status") ?? "") ||
    /hit/i.test(drugi?.naglowki.get("cf-cache-status") ?? "") ||
    /(cached|cache)\b[^\n<]{0,60}(wp rocket|litespeed|super cache|w3)|performance optimized by wp rocket|cached@/i.test(
      html,
    );
  const wp = platforma?.id === "woocommerce" || /wp-content/i.test(html);
  const czas1 = home.ms;
  const czas2 = drugi?.ms ?? null;

  if (wp && wtyczka && !trafienie) {
    wynik.push(
      u(
        "sklep_cache_nie_dziala",
        "krytyczne",
        `Wtyczka cache (${wtyczka}) jest zainstalowana, ale nie działa`,
        `W odpowiedzi serwera nie ma śladu trafienia w cache (dwa zapytania: ${czas1} ms i ${czas2 ?? "brak"} ms). Wtyczka ${wtyczka} jest widoczna w kodzie strony.`,
        "Każde wejście generuje stronę od zera w PHP i bazie, więc sklep jest wolny dokładnie tak, jakby wtyczki nie było. To najczęstsza przyczyna słabego wyniku PageSpeed w sklepach na WordPressie.",
        400,
        SERWER,
        "Strona z cache odpowiada wielokrotnie szybciej, a wynik PageSpeed na telefonie rośnie wyraźnie.",
      ),
    );
  } else if (wp && !wtyczka && !trafienie) {
    wynik.push(
      u(
        "sklep_brak_cache",
        "wazne",
        "Brak widocznego cache strony",
        `W nagłówkach nie ma oznak cache, a kod strony nie zdradza wtyczki do cache (zapytania: ${czas1} ms i ${czas2 ?? "brak"} ms).`,
        "Bez cache każda wizyta obciąża PHP i bazę danych. Przy większym ruchu sklep zwalnia najbardziej wtedy, gdy klientów jest najwięcej.",
        300,
        SERWER,
        "Szybsze otwieranie stron i większa odporność na wzrost ruchu.",
      ),
    );
  }

  const saas = ["shopify", "shoper", "idosell", "skyshop"].includes(
    platforma?.id ?? "",
  );
  if (!wp && !saas && !trafienie && czas1 > 450 && (czas2 ?? 9_999) > 450) {
    wynik.push(
      u(
        "sklep_brak_cache",
        "wazne",
        "Sklep generuje każdą stronę od nowa, bez cache",
        `Dwa kolejne zapytania o stronę główną: ${czas1} ms i ${czas2 ?? "brak"} ms, w nagłówkach nie ma trafienia w cache.${platforma?.id === "prestashop" ? " PrestaShop sam nie zapisuje gotowych stron, robi to dopiero moduł cache (na serwerach LiteSpeed moduł LiteSpeed Cache)." : ""}`,
        "Każde wejście klienta liczy stronę w PHP i bazie danych. Sklep jest przez to wolny na każdej podstronie, a przy większym ruchu, np. w kampanii, zwalnia jeszcze bardziej.",
        400,
        SERWER,
        "Odpowiedź serwera kilka razy szybsza na stronie głównej, kategoriach i produktach.",
      ),
    );
  }

  const cc = h.get("cache-control") ?? "";
  if (/no-store|no-cache|max-age=0/i.test(cc) && !trafienie && !wp && !saas) {
    wynik.push(
      u(
        "sklep_nagl_cache",
        "drobne",
        "Strona główna zabrania cache w nagłówkach",
        `Nagłówek Cache-Control to „${cc}”.`,
        "Przeglądarka i sieć CDN nie mogą ponownie użyć strony, więc każde wejście pobiera ją od nowa.",
        150,
        SERWER,
        "Szybsze kolejne wejścia klientów na stronę.",
      ),
    );
  }
  return wynik;
}

function ocenSchemat(produkt: Odp | null, kategoria: Odp | null): Ustalenie[] {
  const wynik: Ustalenie[] = [];
  if (produkt) {
    const ld = jsonLd(produkt.html);
    const p = ld.find((o) => maTyp(o, "Product"));
    const mikro = /itemtype=["']https?:\/\/schema\.org\/Product["']/i.test(
      produkt.html,
    );
    if (!p && !mikro) {
      wynik.push(
        u(
          "sklep_brak_product",
          "wazne",
          "Karta produktu bez danych Product dla Google",
          `Na ${produkt.adres} nie ma znacznika schema.org Product (ani w JSON-LD, ani w mikrodanych).`,
          "Google nie dostaje ceny, dostępności ani opinii w formie, którą rozumie, więc nie pokaże produktu z ceną i gwiazdkami w wynikach ani w Google Merchant.",
          300,
          PANEL,
          "Produkty mogą pokazywać się w Google z ceną, dostępnością i oceną.",
        ),
      );
    } else if (p) {
      const o = pierwszaCena(p.offers);
      const braki: string[] = [];
      const cena = o
        ? (o.price ??
          (o.priceSpecification as Record<string, unknown> | undefined)
            ?.price ??
          o.lowPrice)
        : null;
      if (!o) braki.push("Offer");
      else {
        if (cena === undefined || cena === null || cena === "")
          braki.push("cena");
        if (
          !o.priceCurrency &&
          !(o.priceSpecification as Record<string, unknown> | undefined)
            ?.priceCurrency
        )
          braki.push("waluta");
        if (!o.availability) braki.push("dostępność");
      }
      if (!p.image) braki.push("obraz");
      if (braki.length) {
        wynik.push(
          u(
            "sklep_product_niepelny",
            o ? "wazne" : "krytyczne",
            "Dane produktu dla Google są niepełne",
            `W znaczniku Product brakuje: ${braki.join(", ")} (strona ${produkt.adres}).`,
            "Bez ceny, waluty i dostępności Google odrzuca produkt z wyników z ceną i z darmowych list produktowych.",
            250,
            PANEL,
            "Produkty kwalifikują się do wyników z ceną i do darmowych list w Google.",
          ),
        );
      }
    }
  }
  const strony = [produkt, kategoria].filter((x): x is Odp => !!x);
  if (strony.length) {
    const okruszki = strony.some(
      (s) =>
        jsonLd(s.html).some((o) => maTyp(o, "BreadcrumbList")) ||
        /BreadcrumbList/i.test(s.html) ||
        /class=["'][^"']*breadcrumb/i.test(s.html),
    );
    if (!okruszki) {
      wynik.push(
        u(
          "sklep_brak_okruszkow",
          "drobne",
          "Brak okruszków nawigacji",
          "Na zbadanej kategorii i karcie produktu nie znaleźliśmy ścieżki typu Strona główna > Kategoria > Produkt.",
          "Okruszki pomagają klientowi wrócić do kategorii, a Google pokazuje je w wynikach zamiast gołego adresu.",
          100,
          PANEL,
          "Łatwiejsza nawigacja i czytelniejszy wynik w Google.",
          true,
        ),
      );
    }
  }
  return wynik;
}

function ocenZaufanie(
  strony: Odp[],
  lista: { href: string; fragment: string }[],
): { ustalenia: Ustalenie[]; platnosci: string[]; dostawy: string[] } {
  const tekst = strony.map((s) => bezTagow(s.html)).join(" ");
  const znaczniki = lista
    .map((l) =>
      (l.fragment.replace(/<[^>]+>/g, " ") + " " + l.href).toLowerCase(),
    )
    .join("\n");
  const ma = (re: RegExp) => re.test(znaczniki);
  const wynik: Ustalenie[] = [];
  const braki: string[] = [];
  if (!ma(/regulamin/)) braki.push("regulaminu sklepu");
  if (!ma(/zwrot|odstąpie|odstapie|reklamac/))
    braki.push("informacji o zwrotach i reklamacjach");
  if (!ma(/prywatno|rodo|cookies|cookie/)) braki.push("polityki prywatności");
  if (braki.length) {
    wynik.push(
      u(
        "sklep_brak_prawo",
        "krytyczne",
        `Brak w menu lub stopce: ${braki.join(", ")}`,
        `W linkach strony głównej nie ma ${braki.join(", ")}.`,
        "Sklep internetowy musi mieć regulamin i informację o prawie do odstąpienia od umowy dostępne przed zakupem. Ich brak to ryzyko kar i kwestionowania sprzedaży przez klientów.",
        250,
        PANEL,
        "Sklep spełnia podstawowe wymogi prawne i budzi większe zaufanie przed zakupem.",
      ),
    );
  }
  const nip =
    /\bNIP\b[:\s]*(PL)?\s*\d{3}[-\s]?\d{3}[-\s]?\d{2}[-\s]?\d{2}|\b\d{10}\b[^.]{0,20}NIP/i.test(
      tekst,
    );
  const adres = /\bul\.\s?[A-ZŁŚŻ]|\d{2}-\d{3}\s+[A-ZŁŚŻ]/.test(tekst);
  if (!nip || !adres) {
    wynik.push(
      u(
        "sklep_brak_danych_firmy",
        "wazne",
        "Dane firmy niewidoczne na stronie głównej i karcie produktu",
        `Na zbadanych stronach nie widać ${[!nip && "NIP-u", !adres && "adresu firmy"].filter(Boolean).join(" ani ")}.`,
        "Klienci sprawdzają, kto stoi za sklepem. Brak danych sprzedawcy obniża zaufanie i jest wymagany przepisami o sprzedaży na odległość.",
        100,
        PANEL,
        "Wyższe zaufanie nowych klientów i zgodność z przepisami.",
        true,
      ),
    );
  }
  const kod = strony.map((s) => s.html).join(" ");
  const platnosci = PLATNOSCI.filter(
    ([n, re]) =>
      re.test(tekst + " " + znaczniki) ||
      (KOD_PLATNOSCI[n]?.test(kod) ?? false),
  ).map(([n]) => n);
  const dostawy = DOSTAWY.filter(([, re]) =>
    re.test(tekst + " " + znaczniki),
  ).map(([n]) => n);
  const maBlik = platnosci.some((p) =>
    /BLIK|Przelewy24|PayU|Tpay|Paynow/.test(p),
  );
  if (!maBlik) {
    wynik.push(
      u(
        "sklep_brak_plat_pl",
        "wazne",
        "Nie widać polskich metod płatności",
        platnosci.length
          ? `Znalezione: ${platnosci.join(", ")}. Nie widać BLIK-a, Przelewy24 ani PayU.`
          : "Na stronie głównej, kategorii i karcie produktu nie widać żadnej metody płatności.",
        "Polscy klienci oczekują BLIK-a i szybkich przelewów. Gdy nie widzą ich przed koszykiem, część porzuca zakupy, zanim sprawdzi, czy płatność w ogóle im odpowiada.",
        150,
        PANEL,
        "Mniej porzuconych koszyków u klientów, którzy płacą BLIK-iem.",
        true,
      ),
    );
  }
  if (!dostawy.length) {
    wynik.push(
      u(
        "sklep_brak_dostaw",
        "drobne",
        "Nie widać metod i kosztów dostawy",
        "Na zbadanych stronach nie ma wzmianki o InPost, DPD, DHL ani innej firmie kurierskiej.",
        "Koszt i czas dostawy to najczęstsze pytanie przed zakupem. Gdy trzeba go szukać dopiero w koszyku, klienci odchodzą.",
        100,
        PANEL,
        "Klient od razu wie, ile i jak szybko dostanie zamówienie.",
        true,
      ),
    );
  }
  return { ustalenia: wynik, platnosci, dostawy };
}

const SCIEZKI_KOSZYKA: Record<string, string[]> = {
  woocommerce: ["/koszyk/", "/cart/"],
  shopify: ["/cart"],
  prestashop: ["/koszyk?action=show", "/cart?action=show"],
  shoper: ["/pl/basket", "/basket"],
  idosell: ["/basketedit.php", "/pl/basket.html"],
};
const BLAD_W_HTML =
  /Fatal error|Parse error|Uncaught |Warning:\s|Notice:\s|Stack trace|wystąpił błąd krytyczny|critical error|Internal Server Error|SQLSTATE|Whoops|Exception in/i;

async function sprawdzKoszyk(
  baza: string,
  platforma: Platforma | null,
  produktHtml: string | null,
  lista: { href: string; fragment: string }[],
  zapas: Tryb,
): Promise<{ wynik: WynikSklepu["koszyk"]; ustalenia: Ustalenie[] }> {
  const zLinku = lista.find(
    (l) =>
      /(koszyk|cart|basket)/i.test(new URL(l.href).pathname) &&
      !/add|id_product|token/i.test(new URL(l.href).search),
  )?.href;
  const kandydaci = [
    ...(zLinku ? [zLinku] : []),
    ...(SCIEZKI_KOSZYKA[platforma?.id ?? ""] ?? ["/koszyk/", "/cart/"]).map(
      (s) => new URL(s, baza).toString(),
    ),
  ];
  let ostatni: { adres: string; status: number; html: string } | null = null;
  for (const adres of [...new Set(kandydaci)].slice(0, 3)) {
    const o = await pobierz(adres, 8_000, zapas);
    if (!o) continue;
    ostatni = { adres: o.adres, status: o.status, html: o.html };
    if (o.status < 400 && !BLAD_W_HTML.test(o.html.slice(0, 400_000))) break;
  }
  const przycisk = produktHtml
    ? /dodaj do koszyka|do koszyka|add to cart|add-to-cart|kup teraz/i.test(
        produktHtml,
      )
    : null;
  const ustalenia: Ustalenie[] = [];
  const blad =
    ostatni &&
    (ostatni.status >= 400 || BLAD_W_HTML.test(ostatni.html.slice(0, 400_000)));
  if (ostatni && blad) {
    ustalenia.push(
      u(
        "sklep_koszyk_blad",
        "krytyczne",
        "Koszyk zwraca błąd",
        `${ostatni.adres}: status ${ostatni.status}${BLAD_W_HTML.test(ostatni.html) ? ", w treści widać komunikat błędu serwera" : ""}.`,
        "Klient, który chce kupić, trafia na błąd. To jedyna awaria, która zamienia gotowego kupującego w utraconą sprzedaż.",
        400,
        SERWER,
        "Klienci mogą dokończyć zakup, a nie odchodzą na błędzie.",
      ),
    );
  } else if (!ostatni) {
    ustalenia.push(
      u(
        "sklep_koszyk_brak",
        "wazne",
        "Nie udało się otworzyć koszyka",
        "Adres koszyka nie odpowiedział w limicie czasu albo nie istnieje pod typową ścieżką.",
        "Jeśli klienci też nie mogą wejść do koszyka, sklep nie sprzedaje. Warto to sprawdzić ręcznie.",
        200,
        SERWER,
        "Pewność, że klient może dojść od produktu do płatności.",
      ),
    );
  }
  if (produktHtml && przycisk === false) {
    ustalenia.push(
      u(
        "sklep_brak_przycisku",
        "wazne",
        "Na karcie produktu nie widać przycisku „Dodaj do koszyka”",
        "W treści zbadanej karty produktu nie ma przycisku zakupu ani linku „Do koszyka”.",
        "Bez wyraźnego przycisku zakupu klient nie wie, jak kupić, a część sklepów ukrywa go po błędzie szablonu lub wtyczki.",
        150,
        PANEL,
        "Klient od razu widzi, jak dodać produkt do koszyka.",
      ),
    );
  }
  return {
    wynik: {
      adres: ostatni?.adres ?? null,
      status: ostatni?.status ?? null,
      ok: ostatni ? !blad : null,
    },
    ustalenia,
  };
}

function ocenSzybkoscStron(strony: StronaSklepu[]): Ustalenie[] {
  const wynik: Ustalenie[] = [];
  for (const s of strony) {
    if (s.rola === "glowna") continue;
    const nazwa = s.rola === "kategoria" ? "kategorii" : "karty produktu";
    const lh = s.lighthouse?.wydajnosc ?? null;
    if (lh !== null && lh < 50) {
      wynik.push(
        u(
          `sklep_wolna_${s.rola}`,
          lh < 30 ? "krytyczne" : "wazne",
          `Wolna strona ${nazwa} na telefonie: ${lh}/100`,
          `Lighthouse na telefonie dla ${s.adres}: wydajność ${lh}/100${s.lighthouse?.lcpMs ? `, największy element po ${(s.lighthouse.lcpMs / 1000).toFixed(1)} s` : ""}.`,
          "To strona, na której klient decyduje o zakupie. Wolne ładowanie na telefonie to utracone zamówienia i słabsza pozycja w Google.",
          s.rola === "produkt" ? 450 : 350,
          SERWER,
          `Szybsze otwieranie ${nazwa} i więcej klientów, którzy dochodzą do zakupu.`,
        ),
      );
    } else if (lh === null && (s.lighthouse?.lcpMs ?? 0) > 4000) {
      const lcp = (s.lighthouse!.lcpMs! / 1000).toFixed(1);
      wynik.push(
        u(
          `sklep_wolna_${s.rola}`,
          s.lighthouse!.lcpMs! > 6000 ? "krytyczne" : "wazne",
          `Wolna strona ${nazwa} na telefonie: główna treść po ${lcp} s`,
          `Lighthouse na telefonie dla ${s.adres}: największy element strony pojawia się po ${lcp} s (Google uznaje za dobre do 2,5 s).`,
          "To strona, na której klient decyduje o zakupie. Wolne ładowanie na telefonie to utracone zamówienia i słabsza pozycja w Google.",
          s.rola === "produkt" ? 450 : 350,
          SERWER,
          `Szybsze otwieranie ${nazwa} i więcej klientów, którzy dochodzą do zakupu.`,
        ),
      );
    } else if (s.ttfbMs !== null && s.ttfbMs > 1500) {
      wynik.push(
        u(
          `sklep_wolny_serwer_${s.rola}`,
          "wazne",
          `Serwer odpowiada wolno na stronie ${nazwa}`,
          `Czas do pierwszego bajtu dla ${s.adres} to ${s.ttfbMs} ms.`,
          "Powyżej sekundy samego oczekiwania na serwer strona jest wolna, zanim zacznie się pobierać grafika.",
          300,
          SERWER,
          "Szybsza odpowiedź serwera na stronach, które sprzedają.",
        ),
      );
    }
  }
  return wynik;
}

export async function zbadajSklep(
  baza: string,
  domena: string,
): Promise<{ ustalenia: Ustalenie[]; sklep: WynikSklepu }> {
  let home = await pobierz(baza, 12_000);
  let zapas: Tryb = false;
  for (const pauza of [0, 4_000]) {
    if (home && home.status < 400) break;
    if (pauza) await new Promise((r) => setTimeout(r, pauza));
    const proba = await pobierz(baza, 15_000, true);
    console.error(
      "audyt sklepu, próba zapasowa:",
      baza,
      proba?.status ?? "brak odpowiedzi",
      "poprzednio:",
      home?.status ?? "brak odpowiedzi",
    );
    if (proba && proba.status < 400) {
      home = proba;
      zapas = true;
    }
  }
  if (!home || home.status >= 400) {
    const z = await pobierz(baza, 30_000, "zyte");
    console.error("audyt sklepu, próba przez Zyte:", baza, z?.status ?? "brak odpowiedzi");
    if (z && z.status < 400) {
      home = z;
      zapas = "zyte";
    }
  }
  const pusty: WynikSklepu = {
    platforma: null,
    strony: [],
    koszyk: { adres: null, status: null, ok: null },
    platnosci: [],
    dostawy: [],
  };
  if (!home || home.status >= 400) {
    console.error(
      "audyt sklepu, strona główna:",
      baza,
      home?.status ?? "brak odpowiedzi",
    );
    return { ustalenia: [], sklep: pusty };
  }

  const platforma = rozpoznajPlatforme(home.html, home.naglowki);
  const lista = linki(home.html, home.adres);
  const wz = (platforma && WZORCE[platforma.id]) || OGOLNE;
  const uzyte = new Set<string>([home.adres]);

  const adresKat =
    wybierz(lista, wz.kategoria, uzyte) ??
    (wz === OGOLNE ? null : wybierz(lista, OGOLNE.kategoria, uzyte));
  if (adresKat) uzyte.add(adresKat);
  const adresProd0 = wybierz(lista, wz.produkt, uzyte);

  const [drugi, katPierwsza] = await Promise.all([
    zapas === "zyte" ? Promise.resolve(null) : pobierz(home.adres, 8_000, zapas),
    adresKat ? pobierz(adresKat, 10_000, zapas) : Promise.resolve(null),
  ]);
  let kat =
    katPierwsza &&
    kandydaciProduktu(
      katPierwsza.html,
      linki(katPierwsza.html, katPierwsza.adres),
      uzyte,
    ).length >= 4
      ? katPierwsza
      : null;
  if (!kat) {
    const produktyGlownej = new Set(kandydaciProduktu(home.html, lista, uzyte));
    for (const adres of kandydaciKategorii(lista, produktyGlownej, uzyte).slice(
      0,
      3,
    )) {
      const o = await pobierz(adres, 8_000, zapas);
      if (!o || o.status >= 400) continue;
      if (
        kandydaciProduktu(o.html, linki(o.html, o.adres), uzyte).length >= 4
      ) {
        kat = o;
        uzyte.add(o.adres);
        break;
      }
    }
  }
  let adresProd = adresProd0;
  if (!adresProd && kat) {
    const lk = linki(kat.html, kat.adres);
    adresProd =
      wybierz(lk, wz.produkt, uzyte) ??
      wybierz(lk, OGOLNE.produkt, uzyte) ??
      lk.find(
        (l) =>
          /class=["'][^"']*product/i.test(l.fragment) &&
          !NIE_TA_STRONA.test(new URL(l.href).pathname) &&
          l.href !== kat.adres,
      )?.href ??
      null;
  }
  let prod = adresProd ? await pobierz(adresProd, 10_000, zapas) : null;
  if (!prod || prod.status >= 400 || !ZNACZNIK_PRODUKTU.test(prod.html)) {
    prod = null;
    const zrodla = [
      ...(kat
        ? [kandydaciProduktu(kat.html, linki(kat.html, kat.adres), uzyte)]
        : []),
      kandydaciProduktu(home.html, lista, uzyte),
    ];
    const proby = [...new Set(zrodla.flatMap((z) => z.slice(0, 2)))].slice(
      0,
      3,
    );
    for (const adres of proby) {
      const o = await pobierz(adres, 8_000, zapas);
      if (o && o.status < 400 && ZNACZNIK_PRODUKTU.test(o.html)) {
        prod = o;
        break;
      }
    }
  }

  const ocenione: Odp[] = [home, kat, prod].filter((x): x is Odp => !!x);
  const strony: StronaSklepu[] = [
    {
      rola: "glowna",
      adres: home.adres,
      status: home.status,
      ttfbMs: zapas === "zyte" ? null : home.ms,
      htmlKB: Math.round(home.html.length / 1024),
      lighthouse: null,
    },
    ...(kat
      ? [
          {
            rola: "kategoria" as const,
            adres: kat.adres,
            status: kat.status,
            ttfbMs: zapas === "zyte" ? null : kat.ms,
            htmlKB: Math.round(kat.html.length / 1024),
            lighthouse: null,
          },
        ]
      : []),
    ...(prod
      ? [
          {
            rola: "produkt" as const,
            adres: prod.adres,
            status: prod.status,
            ttfbMs: zapas === "zyte" ? null : prod.ms,
            htmlKB: Math.round(prod.html.length / 1024),
            lighthouse: null,
          },
        ]
      : []),
  ];

  const zaufanie = ocenZaufanie(ocenione, lista);
  const koszyk = await sprawdzKoszyk(
    home.adres,
    platforma,
    prod?.html ?? null,
    lista,
    zapas,
  );
  const obr = await ocenObrazy(
    ocenione.map((s, i) => ({
      rola: ["glowna", "kategoria", "produkt"][i] ?? "x",
      html: s.html,
      adres: s.adres,
    })),
    platforma,
  );

  const ustalenia: Ustalenie[] = [
    ...(zapas === "zyte" ? [] : ocenCache(home, drugi, platforma)),
    ...ocenSchemat(prod, kat),
    ...obr,
    ...zaufanie.ustalenia,
    ...koszyk.ustalenia,
  ];

  if (!kat || !prod) {
    ustalenia.push(
      u(
        "sklep_nie_znaleziono_stron",
        "drobne",
        "Nie udało się samodzielnie znaleźć kategorii lub karty produktu",
        `Z linków strony głównej ${domena} nie wybraliśmy ${!kat ? "kategorii" : ""}${!kat && !prod ? " ani " : ""}${!prod ? "karty produktu" : ""}, więc część kontroli (dane produktu, szybkość kategorii i produktu) została pominięta.`,
        "Raport jest dla tej części niepełny. Płatny audyt całości sprawdza każdą kategorię i próbkę produktów.",
        0,
        "",
        "",
      ),
    );
  }

  return {
    ustalenia,
    sklep: {
      platforma,
      strony,
      koszyk: koszyk.wynik,
      platnosci: zaufanie.platnosci,
      dostawy: zaufanie.dostawy,
    },
  };
}

/** Lighthouse na telefonie dla kategorii i karty produktu, po kolei, żeby
 *  dwie przeglądarki nie dzieliły procesora i nie zaniżały sobie wyniku.
 *  Strona główna ma już pomiar w zwykłym audycie. */
export async function zmierzSzybkoscSklepu(
  sklep: WynikSklepu,
  zostaloMs: () => number,
): Promise<Ustalenie[]> {
  for (const rola of ["produkt", "kategoria", "glowna"] as const) {
    const s = sklep.strony.find((x) => x.rola === rola);
    if (!s || s.lighthouse || zostaloMs() < 65_000) continue;
    s.lighthouse = await zmierzLighthouse(s.adres).catch(() => null);
  }
  return ocenSzybkoscStron(sklep.strony);
}
