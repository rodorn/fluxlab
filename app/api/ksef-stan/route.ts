/** Stan KSeF: komunikat z Latarni MF i własne zapytanie do API produkcyjnego. Wynik wspólny dla wszystkich przez minutę. */
export const dynamic = "force-dynamic";

const LATARNIA = "https://api-latarnia.ksef.mf.gov.pl";
const API = "https://api.ksef.mf.gov.pl/v2/security/public-key-certificates";

const pobierz = (url: string) =>
  fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });

async function json(url: string) {
  try {
    const r = await pobierz(url);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

/** Dwie próby: pojedyncze zgubione zapytanie to jeszcze nie przerwa. */
async function odpowiada() {
  const pierwsza = await proba();
  return pierwsza.ok ? pierwsza : proba();
}

async function proba() {
  const od = Date.now();
  try {
    return { ok: (await pobierz(API)).ok, ms: Date.now() - od };
  } catch {
    return { ok: false, ms: Date.now() - od };
  }
}

export async function GET() {
  const [stan, komunikaty, api] = await Promise.all([
    json(`${LATARNIA}/status`),
    json(`${LATARNIA}/messages`),
    odpowiada(),
  ]);
  return Response.json(
    {
      status: stan?.status ?? null,
      komunikaty: Array.isArray(komunikaty) ? komunikaty : [],
      api,
      sprawdzono: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control":
          "public, max-age=0, s-maxage=60, stale-while-revalidate=30",
      },
    },
  );
}
