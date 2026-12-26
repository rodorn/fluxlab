import { lookup as dnsLookup } from "dns";
import dns from "dns/promises";
import http from "http";
import https from "https";
import net from "net";
import { Readable } from "stream";
import zlib from "zlib";

const MAX_BAJTOW = 1_000_000;
const TIMEOUT_MS = 8_000;
const MAX_PRZEKIEROWAN = 3;

function ipPrywatne(ip: string): boolean {
  if (ip.startsWith("::ffff:")) return ipPrywatne(ip.slice(7));
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  if (net.isIPv6(ip)) {
    const l = ip.toLowerCase();
    return (
      l === "::" ||
      l === "::1" ||
      l.startsWith("fc") ||
      l.startsWith("fd") ||
      /^fe[89ab]/.test(l) ||
      l.startsWith("ff")
    );
  }
  return true;
}

export class BladAdresu extends Error {}

export async function sprawdzAdres(surowy: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(surowy) ? surowy : `https://${surowy}`);
  } catch {
    throw new BladAdresu("To nie wygląda na adres strony.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new BladAdresu("Obsługujemy tylko adresy http i https.");
  }
  if (url.port) {
    throw new BladAdresu("Podaj adres bez numeru portu.");
  }
  if (url.username || url.password) {
    throw new BladAdresu("Adres z hasłem jest niedozwolony.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    throw new BladAdresu("Ten adres jest niedostępny.");
  }
  if (net.isIP(host)) {
    if (ipPrywatne(host)) throw new BladAdresu("Ten adres jest niedostępny.");
    return url;
  }
  if (!host.includes(".")) throw new BladAdresu("Podaj pełny adres strony.");
  let adresy: { address: string }[];
  try {
    adresy = await dns.lookup(host, { all: true });
  } catch {
    throw new BladAdresu("Nie znaleźliśmy takiej strony.");
  }
  if (!adresy.length || adresy.some((a) => ipPrywatne(a.address))) {
    throw new BladAdresu("Ten adres jest niedostępny.");
  }
  return url;
}

type Lookup = NonNullable<http.RequestOptions["lookup"]>;

/** Rozwiązuje nazwę tylko do publicznych adresów IPv4. Działa w chwili łączenia,
 *  więc podmiana DNS między sprawdzeniem adresu a połączeniem nic nie daje. */
const lookupPubliczny: Lookup = (host, opcje, cb) => {
  dnsLookup(host, { family: 4, all: true }, (blad, adresy) => {
    if (blad) return cb(blad, "", 4);
    if (!adresy.length || adresy.some((a) => ipPrywatne(a.address))) {
      return cb(new BladAdresu("Ten adres jest niedostępny."), "", 4);
    }
    if (opcje.all) return cb(null, adresy);
    cb(null, adresy[0].address, 4);
  });
};

const agentHttp = new http.Agent({ keepAlive: true });
const agentHttps = new https.Agent({ keepAlive: true });

/** Zamiennik fetch bez podążania za przekierowaniami: bez IPv6, IP sprawdzane w chwili łączenia. */
export function fetchPrzypiety(url: URL, init: RequestInit = {}): Promise<Response> {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIPv6(host) || (net.isIPv4(host) && ipPrywatne(host))) {
    return Promise.reject(new BladAdresu("Ten adres jest niedostępny."));
  }
  const metoda = (init.method ?? "GET").toUpperCase();
  const naglowki = new Headers(init.headers);
  if (!naglowki.has("accept")) naglowki.set("accept", "*/*");
  if (!naglowki.has("accept-encoding")) naglowki.set("accept-encoding", "gzip, br, deflate");

  const wyslij = (ponowienie: boolean): Promise<Response> =>
    new Promise((ok, zle) => {
      const tls = url.protocol === "https:";
      const req = (tls ? https : http).request(
        url,
        {
          method: metoda,
          lookup: lookupPubliczny,
          agent: tls ? agentHttps : agentHttp,
          signal: init.signal ?? undefined,
          headers: Object.fromEntries(naglowki),
        },
        (res) => {
          const status = res.statusCode ?? 502;
          const odp = new Headers();
          for (let i = 0; i < res.rawHeaders.length; i += 2) {
            try {
              odp.append(res.rawHeaders[i], res.rawHeaders[i + 1]);
            } catch {}
          }
          const bezTresci = metoda === "HEAD" || [204, 205, 304].includes(status);
          let tresc: Readable = res;
          if (bezTresci) {
            res.resume();
          } else {
            const kod = (res.headers["content-encoding"] ?? "").trim().toLowerCase();
            const rozpakuj =
              kod === "gzip" || kod === "x-gzip" || kod === "deflate"
                ? zlib.createUnzip({ finishFlush: zlib.constants.Z_SYNC_FLUSH })
                : kod === "br"
                  ? zlib.createBrotliDecompress()
                  : null;
            if (rozpakuj) {
              res.on("error", (e) => rozpakuj.destroy(e));
              rozpakuj.on("close", () => res.destroy());
              tresc = res.pipe(rozpakuj);
            }
          }
          const wynik = new Response(
            bezTresci ? null : (Readable.toWeb(tresc) as ReadableStream<Uint8Array>),
            { status, headers: odp },
          );
          Object.defineProperty(wynik, "url", { value: url.href });
          ok(wynik);
        },
      );
      req.on("error", (e: NodeJS.ErrnoException) => {
        // Serwer zamknął połączenie z puli, zanim doszło zapytanie.
        if (req.reusedSocket && e.code === "ECONNRESET" && !ponowienie) wyslij(true).then(ok, zle);
        else zle(e);
      });
      req.end(typeof init.body === "string" ? init.body : undefined);
    });
  return wyslij(false);
}

/** Pobiera HTML (max 1 MB, 8 s, przekierowania sprawdzane ręcznie). */
export async function pobierzStrone(
  surowy: string,
  zadanie: (
    url: URL,
    init: {
      redirect: "manual";
      signal: AbortSignal;
      headers: Record<string, string>;
    },
  ) => Promise<Response> = fetchPrzypiety,
): Promise<{ url: URL; html: string }> {
  const koniec = Date.now() + TIMEOUT_MS;
  let url = await sprawdzAdres(surowy);
  for (let i = 0; i <= MAX_PRZEKIEROWAN; i++) {
    const zostalo = koniec - Date.now();
    if (zostalo <= 0) throw new BladAdresu("Strona odpowiada zbyt wolno.");
    let res: Response;
    try {
      res = await zadanie(url, {
        redirect: "manual",
        signal: AbortSignal.timeout(zostalo),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; FluxlabMakieta/1.0; +https://fluxlab.pl)",
          Accept: "text/html,application/xhtml+xml",
        },
      });
    } catch {
      throw new BladAdresu("Nie udało się pobrać strony.");
    }
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      await res.body?.cancel();
      if (!loc) throw new BladAdresu("Nie udało się pobrać strony.");
      url = await sprawdzAdres(new URL(loc, url).toString());
      continue;
    }
    if (!res.ok) {
      await res.body?.cancel();
      throw new BladAdresu(`Strona zwróciła błąd ${res.status}.`);
    }
    const typ = res.headers.get("content-type") ?? "";
    if (typ && !/html|xml/i.test(typ)) {
      await res.body?.cancel();
      throw new BladAdresu("Pod tym adresem nie ma strony HTML.");
    }
    const reader = res.body?.getReader();
    if (!reader) throw new BladAdresu("Pusta odpowiedź strony.");
    const kawalki: Uint8Array[] = [];
    let razem = 0;
    try {
      while (razem < MAX_BAJTOW) {
        const { done, value } = await reader.read();
        if (done) break;
        kawalki.push(value);
        razem += value.length;
      }
    } catch {
      throw new BladAdresu("Strona przerwała odpowiedź.");
    } finally {
      reader.cancel().catch(() => {});
    }
    const html = Buffer.concat(kawalki)
      .subarray(0, MAX_BAJTOW)
      .toString("utf8");
    return { url, html };
  }
  throw new BladAdresu("Za dużo przekierowań.");
}

/** Zamiennik zwykłego fetch dla adresów podanych przez użytkownika: każdy krok,
 *  także po przekierowaniu, musi prowadzić na publiczny adres. */
export async function fetchPubliczny(
  adres: string | URL,
  init: RequestInit = {},
): Promise<Response> {
  let url = await sprawdzAdres(adres.toString());
  if (init.redirect && init.redirect !== "follow") return fetchPrzypiety(url, init);
  let metoda = init.method ?? "GET";
  for (let i = 0; i <= 10; i++) {
    const res = await fetchPrzypiety(url, { ...init, method: metoda });
    const cel = res.headers.get("location");
    if (![301, 302, 303, 307, 308].includes(res.status) || !cel) return res;
    await res.body?.cancel();
    if (res.status === 303 && metoda !== "HEAD") metoda = "GET";
    url = await sprawdzAdres(new URL(cel, url).toString());
  }
  throw new BladAdresu("Za dużo przekierowań.");
}
