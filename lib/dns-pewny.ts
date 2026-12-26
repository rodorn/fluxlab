import { Resolver } from "dns/promises";

// Duże wpisy TXT potrafią zawiesić domyślne pytanie na kilkadziesiąt sekund, więc po 2,5 s pytamy przez HTTPS.
const dns = new Resolver({ timeout: 2500, tries: 1 });

/** Odpowiedzi DNS, które naprawdę znaczą „nie ma takiego wpisu”. Reszta (przekroczony czas, SERVFAIL) to brak wiedzy. */
const BRAK_WPISU = new Set(["ENOTFOUND", "ENODATA"]);

async function przezHttps(nazwa: string, typ: "TXT" | "MX"): Promise<string[]> {
  const r = await fetch(
    `https://dns.google/resolve?type=${typ}&name=${encodeURIComponent(nazwa)}`,
    { signal: AbortSignal.timeout(5000), cache: "no-store" },
  );
  const d = await r.json();
  if (d.Status !== 0 && d.Status !== 3) throw new Error(`dns ${d.Status}`);
  const nr = typ === "TXT" ? 16 : 15;
  return ((d.Answer ?? []) as { type: number; data: string }[])
    .filter((a) => a.type === nr)
    .map((a) => a.data);
}

/** Wpisy TXT; pusta lista tylko wtedy, gdy ich nie ma. Gdy nie da się tego ustalić, rzuca błąd. */
export async function txtPewny(nazwa: string): Promise<string[]> {
  try {
    return (await dns.resolveTxt(nazwa)).map((c) => c.join(""));
  } catch (e) {
    if (BRAK_WPISU.has((e as NodeJS.ErrnoException).code ?? "")) return [];
    return (await przezHttps(nazwa, "TXT")).map((t) =>
      t.replace(/"\s+"/g, "").replace(/^"|"$/g, ""),
    );
  }
}

/** Serwery poczty od najwyższego priorytetu; zasady błędów jak wyżej. */
export async function mxPewny(domena: string): Promise<string[]> {
  try {
    return (await dns.resolveMx(domena))
      .sort((a, b) => a.priority - b.priority)
      .map((m) => m.exchange);
  } catch (e) {
    if (BRAK_WPISU.has((e as NodeJS.ErrnoException).code ?? "")) return [];
    return (await przezHttps(domena, "MX"))
      .map((x) => x.split(/\s+/))
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map((x) => x[1].replace(/\.$/, ""));
  }
}
