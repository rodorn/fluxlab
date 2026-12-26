import dns from "dns";
import http from "http";
import https from "https";
import net from "net";
import { Readable } from "stream";
import zlib from "zlib";
import { BladAdresu, ipPrywatne } from "@/lib/bezpieczny-fetch";

type Lookup = NonNullable<http.RequestOptions["lookup"]>;

/** Rozwiązuje nazwę tylko do publicznych adresów IPv4. Działa w chwili łączenia,
 *  więc podmiana DNS między sprawdzeniem adresu a połączeniem nic nie daje. */
const lookupPubliczny: Lookup = (host, opcje, cb) => {
  dns.lookup(host, { family: 4, all: true }, (blad, adresy) => {
    if (blad) return cb(blad, "", 4);
    if (!adresy.length || adresy.some((a) => ipPrywatne(a.address))) {
      return cb(new BladAdresu("Ten adres jest niedostępny."), "", 4);
    }
    if (opcje.all) return cb(null, adresy);
    cb(null, adresy[0].address, 4);
  });
};

/** Zamiennik fetch dla `pobierzStrone`: porty 80 i 443, bez IPv6, IP sprawdzane przy połączeniu. */
export function fetchPrzypiety(
  url: URL,
  init: { signal: AbortSignal; headers: Record<string, string> },
): Promise<Response> {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (url.port || net.isIPv6(host) || (net.isIPv4(host) && ipPrywatne(host))) {
    return Promise.reject(new BladAdresu("Ten adres jest niedostępny."));
  }
  return new Promise((ok, zle) => {
    const req = (url.protocol === "https:" ? https : http).request(
      url,
      {
        lookup: lookupPubliczny,
        signal: init.signal,
        agent: false,
        headers: { ...init.headers, "Accept-Encoding": "gzip, br, deflate" },
      },
      (res) => {
        const kod = res.headers["content-encoding"];
        const rozpakuj =
          kod === "gzip" || kod === "deflate"
            ? zlib.createUnzip()
            : kod === "br"
              ? zlib.createBrotliDecompress()
              : null;
        if (rozpakuj) {
          res.on("error", (e) => rozpakuj.destroy(e));
          res.pipe(rozpakuj);
          rozpakuj.on("close", () => res.destroy());
        }
        const naglowki = new Headers();
        for (const k of ["content-type", "location"] as const) {
          const v = res.headers[k];
          if (v) naglowki.set(k, v);
        }
        const status = res.statusCode ?? 502;
        const bezTresci = status === 204 || status === 205 || status === 304;
        if (bezTresci) res.resume();
        ok(
          new Response(
            bezTresci
              ? null
              : (Readable.toWeb(rozpakuj ?? res) as ReadableStream<Uint8Array>),
            { status, headers: naglowki },
          ),
        );
      },
    );
    req.on("error", zle);
    req.end();
  });
}
