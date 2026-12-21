import { NextResponse } from "next/server";
import { promises as dns } from "node:dns";
import tls from "node:tls";

export const runtime = "nodejs";
export const maxDuration = 30;

const UA = {
  "User-Agent": "FluxLab-Domain-Check/1.0 (+https://fluxlab.pl; pawel@fluxlab.pl)",
  Accept: "application/rdap+json",
};

// Slowa, po ktorych poznajemy, ze abonentem jest firma od informatyki albo
// agencja, a nie sama firma korzystajaca z domeny.
const WYKONAWCA = [
  "informatyc",
  "informatyk",
  "serwis",
  "software",
  "studio",
  "agencja",
  "reklam",
  "media",
  "digital",
  "web",
  "net",
  "computer",
  "komputer",
  "system",
];

// Slowo musi zaczynac sie od rdzenia, zeby "ONET SA" nie wygladal na agencje
// przez "net"; samo "it" tylko jako osobne slowo.
const WYKONAWCA_RE = new RegExp(
  `(^|[^a-ząćęłńóśźż])(${WYKONAWCA.join("|")})|(^|\\W)it(\\W|$)`,
);

// Serwery nazw zdradzaja, gdzie stoi strefa domeny, czyli zwykle hosting.
const DOSTAWCY_DNS: [string, string][] = [
  ["home.pl", "home.pl"],
  ["nazwa.pl", "nazwa.pl"],
  ["cyberfolks", "cyber_Folks"],
  ["linuxpl", "cyber_Folks"],
  ["ovh", "OVHcloud"],
  ["cloudflare", "Cloudflare"],
  ["hostinger", "Hostinger"],
  ["dhosting", "dhosting.pl"],
  ["zenbox", "Zenbox"],
  ["lh.pl", "LH.pl"],
  ["mydevil", "MyDevil"],
  ["webd", "Webd"],
  ["seohost", "SEOHOST"],
  ["hekko", "Hekko"],
  ["atthost", "AtThost"],
  ["googledomains", "Google"],
  ["awsdns", "Amazon AWS"],
  ["azure-dns", "Microsoft Azure"],
  ["wix", "Wix"],
  ["vercel", "Vercel"],
];

function czystaDomena(raw: string): string {
  return (raw || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^.*@/, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "");
}

type Vcard = [string, Record<string, unknown>, string, string];

function nazwaAbonenta(dane: Record<string, unknown>): string | null {
  const encje = (dane.entities as Array<Record<string, unknown>>) || [];
  const abonent = encje.find((e) =>
    ((e.roles as string[]) || []).includes("registrant"),
  );
  if (!abonent) return null;
  const vcard = (abonent.vcardArray as [string, Vcard[]])?.[1] || [];
  const fn = vcard.find((p) => p[0] === "fn");
  return fn ? String(fn[3]) : null;
}

function nazwaRejestratora(dane: Record<string, unknown>): string | null {
  const encje = (dane.entities as Array<Record<string, unknown>>) || [];
  const r = encje.find((e) => ((e.roles as string[]) || []).includes("registrar"));
  const vcard = (r?.vcardArray as [string, Vcard[]])?.[1] || [];
  const fn = vcard.find((p) => p[0] === "fn");
  return fn ? String(fn[3]) : null;
}

function serweryNazw(dane: Record<string, unknown>): string[] {
  const ns = (dane.nameservers as Array<{ ldhName?: string }>) || [];
  return ns
    .map((n) => (n.ldhName || "").toLowerCase())
    .filter(Boolean)
    .sort()
    .slice(0, 4);
}

function dataZdarzenia(
  dane: Record<string, unknown>,
  akcja: string,
): string | null {
  const zdarzenia =
    (dane.events as Array<{ eventAction: string; eventDate: string }>) || [];
  const z = zdarzenia.find((e) => e.eventAction === akcja);
  return z ? z.eventDate.slice(0, 10) : null;
}


// Te same slowa szukamy w nazwie sieci IP, nazwie wlasciciela adresu i w
// odwrotnym DNS, bo kazdy hosting podpisuje sie inaczej.
const HOSTINGI: [string, string][] = [
  ["vercel", "Vercel"],
  ["cloudflare", "Cloudflare"],
  ["netlify", "Netlify"],
  ["home.pl", "home.pl"],
  ["homepl", "home.pl"],
  ["nazwa.pl", "nazwa.pl"],
  ["nazwapl", "nazwa.pl"],
  ["cyberfolks", "cyber_Folks"],
  ["cyber_folks", "cyber_Folks"],
  ["cyber-folks", "cyber_Folks"],
  ["linuxpl", "cyber_Folks"],
  ["ovh", "OVHcloud"],
  ["hostinger", "Hostinger"],
  ["dhosting", "dhosting.pl"],
  ["zenbox", "Zenbox"],
  ["lh.pl", "LH.pl"],
  ["lhpl", "LH.pl"],
  ["mydevil", "MyDevil"],
  ["seohost", "SEOHOST"],
  ["hekko", "Hekko"],
  ["atthost", "AtThost"],
  ["atman", "Atman"],
  ["hetzner", "Hetzner"],
  ["digitalocean", "DigitalOcean"],
  ["amazon", "Amazon AWS"],
  ["aws", "Amazon AWS"],
  ["google", "Google Cloud"],
  ["microsoft", "Microsoft Azure"],
  ["azure", "Microsoft Azure"],
  ["wix", "Wix"],
  ["shopify", "Shopify"],
  ["squarespace", "Squarespace"],
  ["webflow", "Webflow"],
  ["github", "GitHub Pages"],
  ["fastly", "Fastly"],
  ["akamai", "Akamai"],
  ["iq.pl", "IQ PL"],
  ["kylos", "Kylos"],
  ["webd", "Webd"],
];

const POCZTY: [string, string][] = [
  ["google.com", "Google Workspace"],
  ["googlemail", "Google Workspace"],
  ["outlook.com", "Microsoft 365"],
  ["zoho", "Zoho Mail"],
  ["home.pl", "home.pl"],
  ["nazwa.pl", "nazwa.pl"],
  ["ovh", "OVHcloud"],
  ["cyberfolks", "cyber_Folks"],
  ["cyber-folks", "cyber_Folks"],
  ["linuxpl", "cyber_Folks"],
  ["hostinger", "Hostinger"],
  ["zenbox", "Zenbox"],
  ["dhosting", "dhosting.pl"],
  ["lh.pl", "LH.pl"],
  ["mydevil", "MyDevil"],
  ["seohost", "SEOHOST"],
  ["atthost", "AtThost"],
  ["hekko", "Hekko"],
  ["icloud", "iCloud"],
  ["yandex", "Yandex"],
  ["protonmail", "Proton Mail"],
  ["trendmicro", "filtr Trend Micro"],
  ["mimecast", "filtr Mimecast"],
  ["pphosted", "filtr Proofpoint"],
  ["barracuda", "filtr Barracuda"],
  ["iq.pl", "IQ PL"],
];

function dopasuj(tekst: string, lista: [string, string][]): string | null {
  const t = tekst.toLowerCase();
  return lista.find(([k]) => t.includes(k))?.[1] || null;
}

function zTimeoutem<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)),
  ]);
}

interface Strona {
  ip: string;
  dostawca: string | null;
  siec: string | null;
  kraj: string | null;
}

async function gdzieStrona(domena: string): Promise<Strona | null> {
  let ip: string | undefined;
  try {
    ip = (await zTimeoutem(dns.resolve4(domena), 4000))[0];
  } catch {
    try {
      ip = (await zTimeoutem(dns.resolve4(`www.${domena}`), 4000))[0];
    } catch {
      return null;
    }
  }
  if (!ip) return null;
  const [rdap, ptr] = await Promise.allSettled([
    fetch(`https://rdap.org/ip/${ip}`, {
      headers: UA,
      signal: AbortSignal.timeout(6000),
    }).then((r) => (r.ok ? r.json() : null)),
    zTimeoutem(dns.reverse(ip), 3000),
  ]);
  const d = rdap.status === "fulfilled" ? (rdap.value as Record<string, unknown> | null) : null;
  const siec = d ? String(d.name || "") || null : null;
  const fn = d ? nazwaAbonenta(d) : null;
  const wlasciciel = fn && !/-mnt$/i.test(fn) ? fn : null;
  const odwrotny = ptr.status === "fulfilled" ? ptr.value.join(" ") : "";
  const dostawca =
    dopasuj(`${siec || ""} ${wlasciciel || ""} ${odwrotny}`, HOSTINGI) ||
    wlasciciel ||
    siec;
  return { ip, dostawca, siec, kraj: d ? (d.country as string) || null : null };
}

interface Poczta {
  dostawca: string | null;
  serwery: string[];
}

async function gdziePoczta(domena: string): Promise<Poczta | null> {
  try {
    const mx = (await zTimeoutem(dns.resolveMx(domena), 4000))
      .sort((a, b) => a.priority - b.priority)
      .map((m) => m.exchange.toLowerCase())
      .filter(Boolean);
    if (!mx.length) return { dostawca: null, serwery: [] };
    return {
      dostawca:
        dopasuj(mx.join(" "), POCZTY) || mx[0].split(".").slice(-2).join("."),
      serwery: mx.slice(0, 3),
    };
  } catch (e) {
    const kod = (e as { code?: string }).code;
    return kod === "ENODATA" || kod === "ENOTFOUND" ? { dostawca: null, serwery: [] } : null;
  }
}

interface Certyfikat {
  wystawca: string | null;
  wazneDo: string | null;
  dni: number | null;
  poprawny: boolean;
  blad: string | null;
}

function sprawdzCertyfikat(domena: string): Promise<Certyfikat | null> {
  return new Promise((resolve) => {
    const gniazdo = tls.connect({
      host: domena,
      port: 443,
      servername: domena,
      rejectUnauthorized: false,
      timeout: 5000,
    });
    const koniec = (w: Certyfikat | null) => {
      gniazdo.destroy();
      resolve(w);
    };
    gniazdo.once("secureConnect", () => {
      const c = gniazdo.getPeerCertificate();
      if (!c || !c.valid_to) return koniec(null);
      const wazne = new Date(c.valid_to);
      const issuer = c.issuer as unknown as Record<string, string | undefined> | undefined;
      koniec({
        wystawca: issuer?.O || issuer?.CN || null,
        wazneDo: wazne.toISOString().slice(0, 10),
        dni: Math.floor((wazne.getTime() - Date.now()) / 86_400_000),
        poprawny: gniazdo.authorized,
        blad: gniazdo.authorized ? null : String(gniazdo.authorizationError || ""),
      });
    });
    gniazdo.once("timeout", () => koniec(null));
    gniazdo.once("error", () => koniec(null));
  });
}

async function infrastruktura(domena: string) {
  const [strona, poczta, certyfikat] = await Promise.all([
    gdzieStrona(domena).catch(() => null),
    gdziePoczta(domena).catch(() => null),
    sprawdzCertyfikat(domena).catch(() => null),
  ]);
  return { strona, poczta, certyfikat };
}

export async function POST(request: Request) {
  let domena = "";
  try {
    const body = await request.json();
    domena = czystaDomena(body?.domena);
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe zapytanie." }, { status: 400 });
  }
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domena)) {
    return NextResponse.json(
      { error: "Podaj samą domenę, na przykład twojafirma.pl" },
      { status: 400 },
    );
  }
  const infra = infrastruktura(domena);
  if (!/\.(pl|com\.pl|net\.pl|org\.pl|edu\.pl|waw\.pl|info\.pl|biz\.pl)$/.test(domena)) {
    return NextResponse.json({
      status: "INNA_KONCOWKA",
      domena,
      ...(await infra),
      naglowek: "Na razie sprawdzamy tylko domeny polskie",
      opis:
        "Abonenta sprawdzamy w rejestrze domen z końcówką pl. Poniżej to, co widać dla każdej domeny: gdzie stoi strona, kto obsługuje pocztę i jaki jest certyfikat.",
    });
  }

  let odpowiedz: Response;
  try {
    odpowiedz = await fetch(`https://rdap.dns.pl/domain/${domena}`, {
      headers: UA,
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return NextResponse.json({
      status: "BRAK_ODPOWIEDZI",
      domena,
      naglowek: "Rejestr nie odpowiedział",
      opis: "Spróbuj za chwilę. Jeśli to się powtórzy, sprawdzimy ręcznie.",
    });
  }

  // Rejestr ostro ogranicza liczbe zapytan z jednego adresu, wiec mowimy o tym
  // wprost zamiast udawac, ze domena nie istnieje.
  if (odpowiedz.status === 429) {
    return NextResponse.json({
      status: "LIMIT",
      domena,
      naglowek: "Rejestr chwilowo ogranicza zapytania",
      opis:
        "To ograniczenie po stronie rejestru domen, nie problem z Twoją domeną. Spróbuj za kilka minut.",
    });
  }
  if (odpowiedz.status === 404) {
    return NextResponse.json({
      status: "BRAK_DOMENY",
      domena,
      naglowek: "Nie znaleźliśmy takiej domeny w rejestrze",
      opis:
        "Sprawdź pisownię. Jeśli adres jest poprawny, może to być subdomena, a wtedy liczy się właściciel domeny nadrzędnej.",
    });
  }
  if (!odpowiedz.ok) {
    return NextResponse.json({
      status: "BRAK_ODPOWIEDZI",
      domena,
      naglowek: "Rejestr odpowiedział błędem",
      opis: "Spróbuj za chwilę.",
    });
  }

  const dane = (await odpowiedz.json()) as Record<string, unknown>;
  const abonent = nazwaAbonenta(dane);
  const wygasa = dataZdarzenia(dane, "expiration");
  const zarejestrowana = dataZdarzenia(dane, "registration");
  const rejestrator = nazwaRejestratora(dane);
  const serwery = serweryNazw(dane);
  const dostawcaDns =
    DOSTAWCY_DNS.find(([klucz]) => serwery.some((n) => n.includes(klucz)))?.[1] ||
    (serwery[0] ? serwery[0].split(".").slice(-2).join(".") : null);

  const dniDoKonca = wygasa
    ? Math.ceil((new Date(wygasa).getTime() - Date.now()) / 86_400_000)
    : null;

  const maly = (abonent || "").toLowerCase();
  const wyglada = WYKONAWCA_RE.test(maly);

  const pilne = dniDoKonca !== null && dniDoKonca <= 60;
  const werdykt = pilne ? "CZERWONY" : wyglada ? "ZOLTY" : "ZIELONY";

  const naglowek = pilne
    ? `Rejestracja wygasa za ${dniDoKonca} dni`
    : abonent
      ? `Abonentem jest: ${abonent}`
      : "Rejestr nie pokazuje nazwy abonenta";

  return NextResponse.json({
    status: "OK",
    domena,
    ...(await infra),
    werdykt,
    naglowek,
    abonent,
    wygasa,
    zarejestrowana,
    rejestrator,
    serwery,
    dostawcaDns,
    dniDoKonca,
    wygladaNaWykonawce: wyglada,
    // Nie przesadzamy, czy to blad. Umowa powiernicza albo wykonawca bedacy
    // wspolnikiem to sytuacje normalne, wiec pytamy, zamiast oskarzac.
    komentarz: !abonent
      ? "Rejestr ukrywa dane, co przy osobie fizycznej jest normalne. Nie da się wtedy stwierdzić z zewnątrz, kto jest właścicielem."
      : pilne
        ? "To jest termin, po którym domena przestaje działać razem ze stroną i całą pocztą firmową. Sprawdź, czy ktokolwiek pilnuje tego odnowienia i czy przypomnienia trafiają na adres, który ktoś czyta."
        : wyglada
          ? "Nazwa abonenta wygląda na firmę informatyczną albo agencję, a nie na firmę korzystającą z tej domeny. Jeśli to Twoja domena, a nazwa nie jest Twoja, warto ustalić, czy tak miało być. Bywa, że to świadome rozwiązanie z umową, ale częściej to pozostałość po wykonawcy strony."
          : "Abonent wygląda na firmę korzystającą z domeny, czyli tak, jak być powinno.",
  });
}
