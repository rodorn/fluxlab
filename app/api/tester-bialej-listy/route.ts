import { NextResponse } from "next/server";

const STARY = "https://wl-api.mf.gov.pl";
const NOWY = "https://wykazpodatnikowvat.mf.gov.pl";
const SCIEZKA =
  /^\/api\/(search\/(nip|nips|regon|regons|bank-account|bank-accounts)\/[0-9,]+|check\/nip\/\d{10}\/bank-account\/\d{26})$/;

const PAMIEC = new Map<string, { t: number; v: unknown }>();

function dzis() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });
}

function sciezkaZ(wpis: string): string | null {
  const t = wpis.trim();
  const cyfry = t.replace(/[\s-]/g, "");
  if (/^\d{10}$/.test(cyfry)) return `/api/search/nip/${cyfry}?date=${dzis()}`;
  let u: URL;
  try {
    u = new URL(
      /^https?:\/\//.test(t)
        ? t
        : `https://x${t.startsWith("/") ? "" : "/"}${t}`,
    );
  } catch {
    return null;
  }
  const p = u.pathname.replace(/\/+$/, "");
  if (!SCIEZKA.test(p)) return null;
  const data = u.searchParams.get("date");
  return `${p}?date=${data && /^\d{4}-\d{2}-\d{2}$/.test(data) ? data : dzis()}`;
}

async function zapytaj(host: string, sciezka: string, ms: number) {
  const start = Date.now();
  try {
    const r = await fetch(host + sciezka, {
      signal: AbortSignal.timeout(ms),
      cache: "no-store",
    });
    const j = (await r.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    return { polaczenie: true, kod: r.status, ms: Date.now() - start, j };
  } catch (e) {
    const czas = Date.now() - start;
    const nazwa = e instanceof Error ? e.name : "";
    return {
      polaczenie: false,
      kod: 0,
      ms: czas,
      j: null,
      blad:
        nazwa === "TimeoutError"
          ? "brak odpowiedzi serwera"
          : "brak połączenia z serwerem",
    };
  }
}

type Podmiot = {
  name?: string;
  nip?: string;
  statusVat?: string;
  accountNumbers?: string[];
};

function podsumuj(j: Record<string, unknown> | null) {
  if (!j) return null;
  if (typeof j.message === "string")
    return { blad: `${j.message}${j.code ? ` (${j.code})` : ""}` };
  const r = (j.result ?? {}) as Record<string, unknown>;
  if (typeof r.accountAssigned === "string")
    return { rachunekPrzypisany: r.accountAssigned, requestId: r.requestId };
  const lista = (
    (r.subjects as Podmiot[] | undefined) ??
    (r.subject ? [r.subject as Podmiot] : [])
  ).slice(0, 5);
  return {
    podmioty: lista.map((s) => ({
      nazwa: s.name ?? "",
      nip: s.nip ?? "",
      status: s.statusVat ?? "",
      rachunki: s.accountNumbers?.length ?? 0,
    })),
    brak: lista.length === 0,
    requestId: r.requestId,
  };
}

export async function POST(req: Request) {
  const { zapytanie } = (await req.json().catch(() => ({}))) as {
    zapytanie?: string;
  };
  const sciezka = sciezkaZ(String(zapytanie ?? "").slice(0, 600));
  if (!sciezka)
    return NextResponse.json(
      {
        error:
          "Nie rozpoznaję zapytania. Wklej NIP albo adres w stylu /api/search/nip/NIP?date=RRRR-MM-DD.",
      },
      { status: 400 },
    );
  const zapis = PAMIEC.get(sciezka);
  if (zapis && Date.now() - zapis.t < 600_000) return NextResponse.json(zapis.v);
  const [s, n] = await Promise.all([
    zapytaj(STARY, sciezka, 3000),
    zapytaj(NOWY, sciezka, 6000),
  ]);
  const v = {
    sciezka,
    stary: {
      adres: STARY + sciezka,
      polaczenie: s.polaczenie,
      kod: s.kod,
      ms: s.ms,
      blad: s.blad,
    },
    nowy: {
      adres: NOWY + sciezka,
      polaczenie: n.polaczenie,
      kod: n.kod,
      ms: n.ms,
      blad: n.blad,
      wynik: podsumuj(n.j),
    },
  };
  if (n.polaczenie) PAMIEC.set(sciezka, { t: Date.now(), v });
  return NextResponse.json(v);
}
