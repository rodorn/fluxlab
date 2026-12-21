import { NextResponse } from "next/server";
import { Resolver } from "node:dns/promises";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 20;

const resolver = new Resolver({ timeout: 4000, tries: 2 });
resolver.setServers(["1.1.1.1", "8.8.8.8"]);

const KONCOWKI = ["pl", "com.pl", "eu", "com"];
const PROPOZYCJE = [
  "{n}-online.pl",
  "{n}24.pl",
  "{n}-firma.pl",
  "{n}.net.pl",
  "{n}.biz.pl",
];

type Stan = "wolna" | "zajeta" | "nieznany";

async function dns(domena: string): Promise<Stan> {
  try {
    const ns = await resolver.resolveNs(domena);
    return ns.length ? "zajeta" : "nieznany";
  } catch (e) {
    const kod = (e as { code?: string }).code;
    if (kod === "ENOTFOUND") return "wolna";
    if (kod === "ENODATA" || kod === "ESERVFAIL") return "zajeta";
    return "nieznany";
  }
}

type Vcard = [string, Record<string, unknown>, string, string];

// Rejestr .pl potwierdza stan i podaje date wygasniecia, ktorej nie pokazuja
// wyszukiwarki rejestratorow.
async function rejestr(domena: string) {
  try {
    const r = await fetch(`https://rdap.dns.pl/domain/${domena}`, {
      headers: {
        "User-Agent": "FluxLab-Domain-Check/1.0 (+https://fluxlab.pl)",
        Accept: "application/rdap+json",
      },
      signal: AbortSignal.timeout(8000),
    });
    if (r.status === 404) return { zarejestrowana: false as const };
    if (!r.ok) return null;
    const d = (await r.json()) as Record<string, unknown>;
    const zdarzenia =
      (d.events as Array<{ eventAction: string; eventDate: string }>) || [];
    const wygasa =
      zdarzenia
        .find((e) => e.eventAction === "expiration")
        ?.eventDate.slice(0, 10) || null;
    const od =
      zdarzenia
        .find((e) => e.eventAction === "registration")
        ?.eventDate.slice(0, 10) || null;
    const encje = (d.entities as Array<Record<string, unknown>>) || [];
    const rej = encje.find((e) =>
      ((e.roles as string[]) || []).includes("registrar"),
    );
    const vcard = (rej?.vcardArray as [string, Vcard[]])?.[1] || [];
    const rejestrator = vcard.find((p) => p[0] === "fn")?.[3] || null;
    return {
      zarejestrowana: true as const,
      wygasa,
      od,
      rejestrator: rejestrator ? String(rejestrator) : null,
      dniDoKonca: wygasa
        ? Math.ceil((new Date(wygasa).getTime() - Date.now()) / 86_400_000)
        : null,
    };
  } catch {
    return null;
  }
}

function nazwa(raw: string): { n: string; koncowka: string | null } {
  const czysta = (raw || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "")
    .replace(/[ąćęłńóśźż]/g, (z) => "acelnoszz"["ąćęłńóśźż".indexOf(z)])
    .replace(/\s+/g, "-");
  const m = czysta.match(
    /^([a-z0-9-]+?)\.((?:com\.|net\.|org\.|biz\.|info\.)?[a-z]{2,})$/,
  );
  return m ? { n: m[1], koncowka: m[2] } : { n: czysta, koncowka: null };
}

export async function POST(req: Request) {
  let wejscie = "";
  try {
    wejscie = String((await req.json())?.nazwa || "");
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowe zapytanie." },
      { status: 400 },
    );
  }
  const { n, koncowka } = nazwa(wejscie);
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(n)) {
    return NextResponse.json(
      {
        error:
          "Wpisz nazwę z liter, cyfr i myślników, na przykład mojafirma albo mojafirma.pl",
      },
      { status: 400 },
    );
  }
  const lista = [
    ...new Set([...(koncowka ? [koncowka] : []), ...KONCOWKI]),
  ].map((k) => `${n}.${k}`);
  const stany = await Promise.all(lista.map(dns));
  const glowna = `${n}.pl`;
  const rdap = await rejestr(glowna);

  const wyniki = lista.map((d, i) => {
    let stan = stany[i];
    if (d === glowna && rdap) stan = rdap.zarejestrowana ? "zajeta" : "wolna";
    return {
      domena: d,
      stan,
      pewne: d === glowna && !!rdap,
    };
  });

  let propozycje: string[] = [];
  if (wyniki.find((w) => w.domena === glowna)?.stan === "zajeta") {
    const kandydaci = PROPOZYCJE.map((p) => p.replace("{n}", n)).filter(
      (d) => !lista.includes(d),
    );
    const s = await Promise.all(kandydaci.map(dns));
    propozycje = kandydaci.filter((_, i) => s[i] === "wolna").slice(0, 4);
  }

  return NextResponse.json(
    {
      nazwa: n,
      wyniki,
      glowna: rdap && rdap.zarejestrowana ? { domena: glowna, ...rdap } : null,
      propozycje,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
