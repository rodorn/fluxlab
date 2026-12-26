import { fetchPubliczny } from "@/lib/bezpieczny-fetch";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { czystaDomena } from "@/lib/audyt-pomiar";

export const runtime = "nodejs";
export const maxDuration = 20;

const WZORCE: [string, RegExp][] = [
  [
    "ga4",
    /gtag\/js\?id=G-|google-analytics\.com\/(g\/)?collect|['"]G-[A-Z0-9]{6,}['"]/,
  ],
  ["gtm", /googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]{4,}/],
  ["gads", /gtag\/js\?id=AW-|googleadservices\.com|['"]AW-\d{6,}/],
  ["meta", /connect\.facebook\.net\/[^"']*fbevents|fbq\(\s*['"]init/],
  ["tiktok", /analytics\.tiktok\.com|ttq\.load/],
  ["linkedin", /snap\.licdn\.com|_linkedin_partner_id/],
  ["hotjar", /static\.hotjar\.com|hotjar\.com\/c\/hotjar/],
  ["clarity", /clarity\.ms\/tag/],
  ["youtube", /youtube(-nocookie)?\.com\/embed|youtube\.com\/iframe_api/],
  ["vimeo", /player\.vimeo\.com/],
  ["mapy", /google\.[a-z.]+\/maps\/embed|maps\.googleapis\.com\/maps\/api\/js/],
  [
    "recaptcha",
    /google\.com\/recaptcha|gstatic\.com\/recaptcha|recaptcha\/api\.js/,
  ],
  [
    "fbwtyczka",
    /facebook\.com\/plugins\/|connect\.facebook\.net\/[^"']*sdk\.js/,
  ],
  ["smartsupp", /smartsuppchat\.com|smartsupp\.com/],
  ["tawk", /embed\.tawk\.to/],
  ["livechat", /cdn\.livechatinc\.com/],
  ["tidio", /code\.tidio\.co/],
  ["mailchimp", /list-manage\.com|chimpstatic\.com/],
  ["mailerlite", /mailerlite\.com|ml-forms/],
  ["getresponse", /getresponse\.(com|pl)/],
  ["freshmail", /freshmail\.(com|pl)/],
  ["brevo", /sibforms\.com|sendinblue\.com|brevo\.com/],
  ["stripe", /js\.stripe\.com/],
  ["payu", /secure\.payu\.com|payu\.pl/],
  ["p24", /przelewy24\.pl/],
  ["tpay", /tpay\.com/],
  ["paypal", /paypal\.com\/sdk|paypalobjects\.com/],
  [
    "sklep",
    /woocommerce|cdn\.shopify\.com|shoper|prestashop|add[-_]to[-_]cart|dodaj do koszyka/i,
  ],
  ["booksy", /booksy\.com/],
  ["calendly", /calendly\.com/],
  ["formularz", /wpcf7|wpforms|gform_|<input[^>]+type=["']email|<textarea/i],
  ["newsletter", /newsletter/i],
  ["konto", /moje[- ]konto|my-account|zaloguj|rejestracja|logowanie/i],
  [
    "baner",
    /cookiebot|cookieyes|cookie-law-info|complianz|onetrust|iubenda|klaro|cookieconsent|usercentrics|cookie-notice|cmplz|fl_cookies|baner-cookies\.js|consentmanager|cookie-?(consent|banner|bar|notice|popup)|cookies?-?(info|alert|box)|didomi|cookiefirst|cookiehub|termly|tarteaucitron|axeptio|quantcast|gtag\(\s*['"]consent['"]\s*,\s*['"]default/i,
  ],
  [
    "polityka",
    /href=["'][^"']*(polityka-prywatnosci|privacy|polityka_prywatnosci|rodo)/i,
  ],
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

async function pobierz(url: string) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 9000);
  try {
    const r = await fetchPubliczny(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 (compatible; FluxlabPolityka/1.0; +https://fluxlab.pl/narzedzia/generator-polityki-prywatnosci)",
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

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { adres?: unknown };
  const domena = czystaDomena(body.adres);
  if (
    !domena ||
    !domena.includes(".") ||
    isIP(domena) ||
    domena.endsWith(".local") ||
    domena === "localhost"
  )
    return Response.json(
      { blad: "Wpisz adres strony, np. mojafirma.pl" },
      { status: 400 },
    );

  try {
    const adresy = await lookup(domena, { all: true });
    if (!adresy.length || adresy.some((a) => prywatny(a.address)))
      return Response.json(
        { blad: "Tego adresu nie sprawdzimy." },
        { status: 400 },
      );
  } catch {
    return Response.json(
      { blad: `Domena ${domena} nie istnieje albo nie ma strony.` },
      { status: 404 },
    );
  }

  const strona =
    (await pobierz(`https://${domena}/`)) ??
    (await pobierz(`http://${domena}/`));
  if (!strona || !strona.tekst)
    return Response.json(
      { blad: `Strona ${domena} nie odpowiedziała w 9 sekund.` },
      { status: 502 },
    );

  const html = strona.tekst;
  const wykryte = WZORCE.filter(([, re]) => re.test(html)).map(([id]) => id);
  const tytul = html.match(/<title[^>]*>([^<]{1,120})/i)?.[1]?.trim() ?? "";
  const email =
    html.match(/mailto:([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i)?.[1] ?? "";
  const nip =
    html.match(/NIP[:\s]*((?:\d[\s-]?){10})/i)?.[1]?.replace(/\D/g, "") ?? "";

  return Response.json(
    {
      domena,
      https: strona.koniec.startsWith("https://"),
      wykryte,
      tytul,
      email,
      nip,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
