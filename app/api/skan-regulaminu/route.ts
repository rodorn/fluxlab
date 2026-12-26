import { fetchPubliczny } from "@/lib/bezpieczny-fetch";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { czystaDomena } from "@/lib/audyt-pomiar";
import { utworzLimit } from "@/lib/limit-ip";

export const runtime = "nodejs";
export const maxDuration = 25;

const limit = utworzLimit();

type Uwaga = {
  ton: "zle" | "uwaga" | "ok";
  t: string;
  cta?: "naprawa" | "sklep";
};

const PLATNOSCI: [string, RegExp][] = [
  ["p24", /przelewy24|przelewy 24/i],
  ["payu", /payu/i],
  ["tpay", /tpay/i],
  ["stripe", /stripe/i],
  ["paypal", /paypal/i],
  ["blik", /\bblik\b/i],
  ["pobranie", /za pobraniem|płatność przy odbiorze/i],
  [
    "przelew",
    /przelew(em)? (tradycyjny|bankowy)|na rachunek bankowy|numer rachunku/i,
  ],
];

const DOSTAWY: [string, RegExp][] = [
  ["inpost", /inpost|paczkomat/i],
  ["dpd", /\bdpd\b/i],
  ["dhl", /\bdhl\b/i],
  ["gls", /\bgls\b/i],
  ["poczta", /poczta polska|pocztex/i],
  ["orlen", /orlen paczk/i],
  ["odbior", /odbi[óo]r osobist/i],
];

function prywatny(ip: string) {
  if (isIP(ip) === 6)
    return /^(::1|::|fc|fd|fe80|::ffff:(10|127|192\.168|172\.(1[6-9]|2\d|3[01]))\.)/i.test(
      ip,
    );
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 10 ||
    a === 127 ||
    a === 0 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

async function bezpiecznyHost(host: string) {
  if (isIP(host) || host === "localhost" || host.endsWith(".local"))
    return false;
  try {
    const adresy = await lookup(host, { all: true });
    return adresy.length > 0 && !adresy.some((a) => prywatny(a.address));
  } catch {
    return false;
  }
}

async function pobierz(url: string) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 9000);
  try {
    const r = await fetchPubliczny(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 (compatible; FluxlabRegulamin/1.0; +https://fluxlab.pl/narzedzia/generator-regulaminu-sklepu)",
        Accept: "text/html",
      },
    });
    const tekst = (await r.text()).slice(0, 2_000_000);
    return { ok: r.ok, tekst, koniec: r.url };
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

const naTekst = (html: string) =>
  html
    .replace(/\\u003c/gi, "<")
    .replace(/\\u003e/gi, ">")
    .replace(/\\[rnt]/g, " ")
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&oacute;/g, "ó")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

function linkRegulaminu(html: string, baza: string, domena: string) {
  const re = /<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi;
  let najlepszy: { url: string; punkty: number } | null = null;
  for (const m of html.matchAll(re)) {
    const href = m[1];
    const tekst = naTekst(m[2]).trim().toLowerCase();
    let punkty = 0;
    if (/regulamin/.test(tekst)) punkty += 3;
    if (/regulamin/i.test(href)) punkty += 2;
    if (
      /terms|warunki/i.test(href) ||
      /warunki (sprzedaży|zakupów)/.test(tekst)
    )
      punkty += 1;
    if (/newsletter|promocj|konkurs|rekrutac|program|lojal/i.test(tekst + href))
      punkty -= 2;
    if (punkty < 2) continue;
    try {
      const u = new URL(href, baza);
      const host = u.hostname.replace(/^www\./, "");
      if (
        !/^https?:$/.test(u.protocol) ||
        (host !== domena && !host.endsWith(`.${domena}`))
      )
        continue;
      if (!najlepszy || punkty > najlepszy.punkty)
        najlepszy = { url: u.toString(), punkty };
    } catch {}
  }
  return najlepszy?.url ?? null;
}

function ocen(t: string): Uwaga[] {
  const u: Uwaga[] = [];
  if (
    /platform[a-ząćęłńóśźż]* (ODR|internetowego rozstrzygania)|ec\.europa\.eu\/consumers\/odr|consumer-redress/i.test(
      t,
    )
  )
    u.push({
      ton: "zle",
      t: "Regulamin odsyła do platformy ODR. Unia zamknęła ją 20 lipca 2025 r. i UOKiK każe usunąć ten zapis. Wpisz w to miejsce rzecznika konsumentów i Inspekcję Handlową.",
      cta: "naprawa",
    });
  const niezgodnosc =
    /zgodn[a-ząćęłńóśźż]* ([a-ząćęłńóśźż]+ ){0,2}z umow|art\.? ?43[a-g]\b/i.test(t);
  if (/rękojmi/i.test(t) && !niezgodnosc)
    u.push({
      ton: "zle",
      t: "Reklamacje opisane są jako rękojmia. Od 1 stycznia 2023 r. konsument reklamuje niezgodność towaru z umową (art. 43a–43g ustawy o prawach konsumenta): inna kolejność żądań i inne terminy.",
      cta: "naprawa",
    });
  else if (!niezgodnosc)
    u.push({
      ton: "zle",
      t: "Nie widzimy zasad reklamacji niezgodności towaru z umową (art. 43a–43g ustawy o prawach konsumenta).",
      cta: "naprawa",
    });
  if (!/odst[ąa]pi/i.test(t) || !/14 dni|czternast/i.test(t))
    u.push({
      ton: "zle",
      t: "Brakuje prawa odstąpienia od umowy w 14 dni. Bez tej informacji klient ma na zwrot 12 miesięcy dłużej (art. 29 ustawy o prawach konsumenta).",
      cta: "naprawa",
    });
  if (!/charakter[a-ząćęłńóśźż]* zawodow|na prawach konsumenta/i.test(t))
    u.push({
      ton: "uwaga",
      t: "Brak zapisu o przedsiębiorcy na prawach konsumenta. Od 2021 r. jednoosobowa firma, która kupuje poza swoją branżą, ma prawo do zwrotu jak konsument (art. 38a).",
    });
  if (!/najniższ[a-ząćęłńóśźż]* cen/i.test(t))
    u.push({
      ton: "uwaga",
      t: "Brak zasady Omnibus: przy obniżce trzeba pokazać najniższą cenę z 30 dni przed promocją. Jeśli robisz promocje, dopisz to.",
    });
  if (/opini/i.test(t) && !/weryfik/i.test(t))
    u.push({
      ton: "uwaga",
      t: "Regulamin wspomina o opiniach, ale nie mówi, czy i jak je weryfikujesz. Tę informację trzeba podać od 2023 r.",
    });
  if (!/formularz[a-ząćęłńóśźż]*\s+odstąpienia|wzór\s+(formularza|oświadczenia)/i.test(t))
    u.push({
      ton: "uwaga",
      t: "Nie widzimy wzoru formularza odstąpienia od umowy. Konsument musi go dostać przed zakupem.",
    });
  if (
    !/funkcj[a-ząćęłńóśźż]* odstąpienia|odstąp od umowy tutaj|przycisk[a-ząćęłńóśźż]* odstąpienia|przycisk[a-ząćęłńóśźż]* zwrotu/i.test(
      t,
    )
  )
    u.push({
      ton: "uwaga",
      t: "Brak przycisku „Odstąp od umowy tutaj”. Wymaga go dyrektywa UE 2023/2673 od 19 czerwca 2026 r. Polska ustawa jeszcze nie weszła, ale sklepy wdrażają go już teraz.",
      cta: "naprawa",
    });
  const lata = [...t.matchAll(/\b(20[0-3]\d)\s*(r\.|roku)?/g)]
    .map((m) => Number(m[1]))
    .filter((r) => r <= new Date().getFullYear());
  const ostatni = lata.length ? Math.max(...lata) : 0;
  if (ostatni && ostatni < 2023)
    u.push({
      ton: "zle",
      t: `Najnowsza data w regulaminie to ${ostatni} r. Od tamtej pory weszły zmiany z 2023 r. (niezgodność towaru, Omnibus) i 2025 r. (koniec ODR).`,
      cta: "naprawa",
    });
  if (!u.some((x) => x.ton === "zle"))
    u.unshift({
      ton: "ok",
      t: "Najważniejsze zapisy są na miejscu. Porównaj resztę z wzorem obok.",
    });
  return u;
}

export async function POST(req: Request) {
  if (limit(req))
    return Response.json(
      { blad: "Za dużo prób, spróbuj za minutę." },
      { status: 429 },
    );
  const body = (await req.json().catch(() => ({}))) as { adres?: unknown };
  const domena = czystaDomena(body.adres);
  if (!domena || !domena.includes(".") || !(await bezpiecznyHost(domena)))
    return Response.json(
      { blad: "Wpisz działający adres sklepu, np. mojsklep.pl" },
      { status: 400 },
    );

  const glowna =
    (await pobierz(`https://${domena}/`)) ??
    (await pobierz(`http://${domena}/`));
  if (!glowna?.tekst)
    return Response.json(
      { blad: `Strona ${domena} nie odpowiedziała w 9 sekund.` },
      { status: 502 },
    );

  const surowy = String(body.adres ?? "").trim();
  const podany = /^(https?:\/\/)?[^/\s]+\/[^\s]+/i.test(surowy)
    ? new URL(/^https?:/i.test(surowy) ? surowy : `https://${surowy}`).toString()
    : null;
  let adresRegulaminu =
    podany ?? linkRegulaminu(glowna.tekst, glowna.koniec, domena);
  let regulamin =
    adresRegulaminu && (await bezpiecznyHost(new URL(adresRegulaminu).hostname))
      ? await pobierz(adresRegulaminu)
      : null;
  if (!adresRegulaminu) {
    const zapas = new URL("/regulamin", glowna.koniec).toString();
    const r = await pobierz(zapas);
    if (r?.ok && /regulamin/i.test(r.tekst)) {
      adresRegulaminu = zapas;
      regulamin = r;
    }
  }
  const tekst = regulamin?.ok ? naTekst(regulamin.tekst) : "";
  const wszystko = `${naTekst(glowna.tekst)} ${tekst}`;

  const uwagi: Uwaga[] =
    tekst.length > 1500
      ? ocen(tekst)
      : [
          {
            ton: "uwaga",
            t: adresRegulaminu
              ? "Strona regulaminu nie dała się odczytać (pusta albo ładowana skryptem). Wklej wyżej pełny adres regulaminu albo porównaj go ręcznie ze wzorem."
              : "Nie znaleźliśmy linku do regulaminu na stronie głównej. Wklej wyżej pełny adres regulaminu. Jeśli go nie ma: sklep musi go udostępnić przed zakupem (art. 8 ustawy o świadczeniu usług drogą elektroniczną).",
          },
        ];

  return Response.json(
    {
      domena,
      https: glowna.koniec.startsWith("https://"),
      regulamin: tekst.length > 1500 ? adresRegulaminu : null,
      uwagi,
      platnosci: PLATNOSCI.filter(([, re]) => re.test(wszystko)).map(
        ([id]) => id,
      ),
      dostawy: DOSTAWY.filter(([, re]) => re.test(wszystko)).map(([id]) => id),
      email:
        wszystko.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i)?.[0] ?? "",
      nip:
        wszystko
          .match(/NIP[:\s]*((?:\d[\s-]?){10})/i)?.[1]
          ?.replace(/\D/g, "") ?? "",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
