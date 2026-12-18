import type { NextConfig } from "next";

// Pełne drzewo zależności Lighthouse (lista wygenerowana z package.json
// pakietów); część z nich Lighthouse wczytuje przez require.resolve albo z dysku.
const LIGHTHOUSE_ZALEZNOSCI = [
  "node_modules/lighthouse",
  "node_modules/@paulirish/trace_engine",
  "node_modules/third-party-web",
  "node_modules/legacy-javascript",
  "node_modules/@sentry/node",
  "node_modules/@opentelemetry/api",
  "node_modules/@opentelemetry/context-async-hooks",
  "node_modules/@opentelemetry/core",
  "node_modules/@opentelemetry/core/node_modules/@opentelemetry/semantic-conventions",
  "node_modules/@opentelemetry/instrumentation",
  "node_modules/@opentelemetry/api-logs",
  "node_modules/@types/shimmer",
  "node_modules/import-in-the-middle",
  "node_modules/acorn",
  "node_modules/acorn-import-attributes",
  "node_modules/cjs-module-lexer",
  "node_modules/module-details-from-path",
  "node_modules/require-in-the-middle",
  "node_modules/debug",
  "node_modules/ms",
  "node_modules/resolve",
  "node_modules/is-core-module",
  "node_modules/hasown",
  "node_modules/function-bind",
  "node_modules/path-parse",
  "node_modules/supports-preserve-symlinks-flag",
  "node_modules/semver",
  "node_modules/shimmer",
  "node_modules/@opentelemetry/instrumentation-amqplib",
  "node_modules/@opentelemetry/semantic-conventions",
  "node_modules/@opentelemetry/instrumentation-connect",
  "node_modules/@types/connect",
  "node_modules/@types/node",
  "node_modules/undici-types",
  "node_modules/@opentelemetry/instrumentation-dataloader",
  "node_modules/@opentelemetry/instrumentation-express",
  "node_modules/@opentelemetry/instrumentation-fs",
  "node_modules/@opentelemetry/instrumentation-generic-pool",
  "node_modules/@opentelemetry/instrumentation-graphql",
  "node_modules/@opentelemetry/instrumentation-hapi",
  "node_modules/@opentelemetry/instrumentation-http",
  "node_modules/@opentelemetry/instrumentation-http/node_modules/@opentelemetry/semantic-conventions",
  "node_modules/forwarded-parse",
  "node_modules/@opentelemetry/instrumentation-ioredis",
  "node_modules/@opentelemetry/redis-common",
  "node_modules/@opentelemetry/instrumentation-kafkajs",
  "node_modules/@opentelemetry/instrumentation-knex",
  "node_modules/@opentelemetry/instrumentation-koa",
  "node_modules/@opentelemetry/instrumentation-lru-memoizer",
  "node_modules/@opentelemetry/instrumentation-mongodb",
  "node_modules/@opentelemetry/instrumentation-mongoose",
  "node_modules/@opentelemetry/instrumentation-mysql",
  "node_modules/@types/mysql",
  "node_modules/@opentelemetry/instrumentation-mysql2",
  "node_modules/@opentelemetry/sql-common",
  "node_modules/@opentelemetry/instrumentation-pg",
  "node_modules/@types/pg",
  "node_modules/pg-protocol",
  "node_modules/pg-types",
  "node_modules/pg-int8",
  "node_modules/postgres-array",
  "node_modules/postgres-bytea",
  "node_modules/postgres-date",
  "node_modules/postgres-interval",
  "node_modules/xtend",
  "node_modules/@types/pg-pool",
  "node_modules/@opentelemetry/instrumentation-redis-4",
  "node_modules/@opentelemetry/instrumentation-tedious",
  "node_modules/@types/tedious",
  "node_modules/@opentelemetry/instrumentation-undici",
  "node_modules/@opentelemetry/resources",
  "node_modules/@opentelemetry/resources/node_modules/@opentelemetry/semantic-conventions",
  "node_modules/@opentelemetry/sdk-trace-base",
  "node_modules/@opentelemetry/sdk-trace-base/node_modules/@opentelemetry/semantic-conventions",
  "node_modules/@prisma/instrumentation",
  "node_modules/@sentry/core",
  "node_modules/@sentry/node-core",
  "node_modules/@sentry/opentelemetry",
  "node_modules/@sentry/node/node_modules/minimatch",
  "node_modules/@sentry/node/node_modules/brace-expansion",
  "node_modules/balanced-match",
  "node_modules/axe-core",
  "node_modules/chrome-launcher",
  "node_modules/escape-string-regexp",
  "node_modules/is-wsl",
  "node_modules/is-docker",
  "node_modules/lighthouse-logger",
  "node_modules/marky",
  "node_modules/configstore",
  "node_modules/atomically",
  "node_modules/stubborn-fs",
  "node_modules/stubborn-utils",
  "node_modules/when-exit",
  "node_modules/dot-prop",
  "node_modules/dot-prop/node_modules/type-fest",
  "node_modules/graceful-fs",
  "node_modules/xdg-basedir",
  "node_modules/csp_evaluator",
  "node_modules/lighthouse/node_modules/devtools-protocol",
  "node_modules/enquirer",
  "node_modules/ansi-colors",
  "node_modules/strip-ansi",
  "node_modules/ansi-regex",
  "node_modules/http-link-header",
  "node_modules/intl-messageformat",
  "node_modules/tslib",
  "node_modules/@formatjs/fast-memoize",
  "node_modules/@formatjs/icu-messageformat-parser",
  "node_modules/@formatjs/icu-skeleton-parser",
  "node_modules/@formatjs/ecma402-abstract",
  "node_modules/decimal.js",
  "node_modules/@formatjs/intl-localematcher",
  "node_modules/jpeg-js",
  "node_modules/js-library-detector",
  "node_modules/lighthouse-stack-packs",
  "node_modules/lodash-es",
  "node_modules/lookup-closest-locale",
  "node_modules/metaviewport-parser",
  "node_modules/open",
  "node_modules/define-lazy-prop",
  "node_modules/parse-cache-control",
  "node_modules/lighthouse/node_modules/puppeteer-core",
  "node_modules/lighthouse/node_modules/@puppeteer/browsers",
  "node_modules/extract-zip",
  "node_modules/get-stream",
  "node_modules/pump",
  "node_modules/end-of-stream",
  "node_modules/once",
  "node_modules/wrappy",
  "node_modules/yauzl",
  "node_modules/fd-slicer",
  "node_modules/pend",
  "node_modules/buffer-crc32",
  "node_modules/progress",
  "node_modules/lighthouse/node_modules/proxy-agent",
  "node_modules/lighthouse/node_modules/agent-base",
  "node_modules/lighthouse/node_modules/http-proxy-agent",
  "node_modules/lighthouse/node_modules/https-proxy-agent",
  "node_modules/lru-cache",
  "node_modules/lighthouse/node_modules/pac-proxy-agent",
  "node_modules/@tootallnate/quickjs-emscripten",
  "node_modules/lighthouse/node_modules/get-uri",
  "node_modules/basic-ftp",
  "node_modules/lighthouse/node_modules/data-uri-to-buffer",
  "node_modules/lighthouse/node_modules/pac-resolver",
  "node_modules/lighthouse/node_modules/degenerator",
  "node_modules/ast-types",
  "node_modules/escodegen",
  "node_modules/estraverse",
  "node_modules/esutils",
  "node_modules/esprima",
  "node_modules/netmask",
  "node_modules/lighthouse/node_modules/socks-proxy-agent",
  "node_modules/socks",
  "node_modules/ip-address",
  "node_modules/smart-buffer",
  "node_modules/lighthouse/node_modules/proxy-from-env",
  "node_modules/tar-fs",
  "node_modules/tar-stream",
  "node_modules/b4a",
  "node_modules/bare-fs",
  "node_modules/bare-events",
  "node_modules/bare-path",
  "node_modules/bare-stream",
  "node_modules/streamx",
  "node_modules/events-universal",
  "node_modules/fast-fifo",
  "node_modules/text-decoder",
  "node_modules/teex",
  "node_modules/bare-url",
  "node_modules/lighthouse/node_modules/yargs",
  "node_modules/lighthouse/node_modules/cliui",
  "node_modules/lighthouse/node_modules/string-width",
  "node_modules/lighthouse/node_modules/emoji-regex",
  "node_modules/is-fullwidth-code-point",
  "node_modules/lighthouse/node_modules/wrap-ansi",
  "node_modules/ansi-styles",
  "node_modules/color-convert",
  "node_modules/color-name",
  "node_modules/escalade",
  "node_modules/get-caller-file",
  "node_modules/require-directory",
  "node_modules/y18n",
  "node_modules/lighthouse/node_modules/yargs-parser",
  "node_modules/lighthouse/node_modules/chromium-bidi",
  "node_modules/mitt",
  "node_modules/lighthouse/node_modules/zod",
  "node_modules/lighthouse/node_modules/puppeteer-core/node_modules/devtools-protocol",
  "node_modules/typed-query-selector",
  "node_modules/lighthouse/node_modules/webdriver-bidi-protocol",
  "node_modules/lighthouse/node_modules/puppeteer-core/node_modules/ws",
  "node_modules/robots-parser",
  "node_modules/speedline-core",
  "node_modules/image-ssim",
  "node_modules/tldts-icann",
  "node_modules/tldts-core",
  "node_modules/lighthouse/node_modules/ws",
];

const nextConfig: NextConfig = {
  // Chromium do pomiaru kontrastu w audycie: binarka nie może przejść przez bundler.
  serverExternalPackages: [
    "@sparticuz/chromium",
    "puppeteer-core",
    "axe-core",
    "lighthouse",
  ],
  // Binarka Chromium jest czytana z dysku, a nie importowana, więc trzeba ją
  // dołączyć do funkcji wprost.
  outputFileTracingIncludes: {
    "/api/wcag-raport/automat": ["./node_modules/@sparticuz/chromium/bin/**"],
    "/api/firma-raport/automat": ["./node_modules/@sparticuz/chromium/bin/**"],
    "/api/audyt-www": [
      "./node_modules/@sparticuz/chromium/bin/**",
      // Lighthouse czyta tłumaczenia, dane o skryptach zewnętrznych i
      // własne moduły z dysku, więc śledzenie importów ich nie znajdzie.
      ...LIGHTHOUSE_ZALEZNOSCI.map((d) => `./${d}/**`),
    ],
    "/api/audyt-sklepu": [
      "./node_modules/@sparticuz/chromium/bin/**",
      ...LIGHTHOUSE_ZALEZNOSCI.map((d) => `./${d}/**`),
    ],
  },
  experimental: {
    viewTransition: true,
    // Bez wbudowanego CSS: inline powielał cały arkusz w danych RSC
    // (HTML 378 kB zamiast 129 kB), co wydłużało parsowanie i LCP na telefonie.
    inlineCss: false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  // Klaster "automatyzacja leadow i CRM" mial trzy strony uslugowe po okolo
  // 400 slow o tym samym, z praktycznie zamiennymi tytulami. Dwie cienkie
  // znikaja, a ich adresy prowadza na filar, zeby nie stracic tego, co juz
  // wskazuje na stare sciezki. Linki wewnetrzne sa przepisane wprost na
  // filar, wiec te przekierowania obsluguja wylacznie ruch z zewnatrz.
  // Nagłówki bezpieczeństwa. Audyt dla klientów sprawdza je na ich stronach,
  // więc nasza strona ma je mieć. CSP nie stawiamy, bo bez nonce zablokowałby
  // skrypty analityki.
  async headers() {
    return [
      {
        source: "/((?!embed/).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=(), payment=()",
          },
        ],
      },
      // Formularz leadów klientów jest osadzany w ramce na ich stronach.
      {
        source: "/leady/czat/:token",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
      {
        source: "/leady/rezerwacje/:token",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
      {
        source: "/leady/kalkulator/:token",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
      {
        source: "/leady/formularz/:token",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 18.12: Nagrywarka ma własną domenę, podstrona nie może być drugą kopią.
      { source: "/nagrywarka-rozmow", destination: "https://nagrywarka.app/", permanent: true },
      // 15.12: usługi, które AI zrobi samo za darmo, zdjęte ze sklepu.
      ...[
        ["/porownanie-umow", "/raport-kontrahenta"],
        ["/streszczenie-umowy", "/raport-kontrahenta"],
        ["/wycena-auta-z-ogloszen", "/sprawdz-auto"],
        ["/polityka-hasel", "/audyt-poczty"],
        ["/czytelnosc-tekstow", "/audyt-strony"],
        ["/odpowiedz-podatkowa", "/kalkulator-podatkowy"],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      // Subdomena mta-sts sluzy tylko polityce poczty; reszta nie moze byc
      // druga kopia strony w Google.
      {
        source: "/:sciezka((?!\\.well-known/mta-sts\\.txt$).*)",
        has: [{ type: "host", value: "mta-sts.fluxlab.pl" }],
        destination: "https://fluxlab.pl/:sciezka",
        statusCode: 301,
      },
      // Krotkie linki dla partnerow z YouTube: widz wpisuje je z ekranu, a
      // utm_medium sprawia, ze zrodlo zostaje zapamietane do formularza.
      {
        source: "/hajs",
        missing: [{ type: "query", key: "utm_source" }],
        destination:
          "/hajs?utm_source=hajsmetrics&utm_medium=youtube&utm_campaign=partner",
        permanent: false,
      },
      // 3.12: adres wydrukowany na wizytowce; liczy wejscia przepisane z kartki.
      {
        source: "/wizytowka",
        destination: "/narzedzia?utm_source=wizytowka&utm_medium=link",
        statusCode: 302,
      },
      // 24.11: reklama Meta KSeF kierowala na /ksef (404); query z utm zostaje.
      {
        source: "/ksef",
        destination: "/ksef-integracja",
        permanent: false,
      },
      // 15.12: reklamy FluxCRM mogą kierować na krótki adres /crm (był 404); query z gclid i utm zostaje.
      {
        source: "/crm",
        destination: "/wlasny-crm",
        permanent: false,
      },
      // 30.11: /naleznosci zwracalo 404 (FL_marketing), strona jest pod dluzszym adresem.
      {
        source: "/naleznosci",
        destination: "/naleznosci-i-przeterminowane-faktury",
        permanent: false,
      },
      // 15.12: adresy z planu cyklu zwracaly 404 (cykl/z12-404-*.txt), strony sa pod innymi sciezkami.
      {
        source: "/kalkulator-zus",
        destination: "/narzedzia/kalkulator-zus",
        permanent: false,
      },
      {
        source: "/faktura-vat-rr-ksef",
        destination: "/strefa-wiedzy/faktura-vat-rr-ksef",
        permanent: false,
      },
      // Facebook skleja link z kolejnym slowem posta (21.11: /narzedziaprzepisanie
      // i /narzedziaspotkań z m.facebook.com konczyly sie 404).
      {
        source: "/narzedzia:reszta([^/?#][^/]*)",
        destination: "/narzedzia",
        permanent: false,
      },
      // 22.11: /kalkulator-podatkowy„zatwierdź” z www.facebook.com konczyl sie 404.
      {
        source: "/kalkulator-podatkowy:reszta([^/?#][^/]*)",
        destination: "/kalkulator-podatkowy",
        permanent: true,
      },
      // 24.11 /sprawdzenie-nipmniej, 26.11 /sprawdzenie-nipdokumentów z Facebooka: 404.
      {
        source: "/sprawdzenie-nip:reszta([^/?#][^/]*)",
        destination: "/sprawdzenie-nip",
        permanent: true,
      },
      // Filmy maja teraz pelne artykuly w strefie wiedzy (kategoria Wideo);
      // stare strony z surowa transkrypcja dublowalyby te sama tresc.
      {
        source: "/wideo/automatyzacja-obslugi-klienta",
        destination: "/strefa-wiedzy/automatyzacja-obslugi-klienta",
        statusCode: 301,
      },
      {
        source: "/wideo/e-doreczenia-w-firmie",
        destination: "/strefa-wiedzy/e-doreczenia-w-firmie",
        statusCode: 301,
      },
      {
        source: "/wideo/ksef-2027-przewodnik",
        destination: "/strefa-wiedzy/ksef-2027-w-malej-firmie",
        statusCode: 301,
      },
      {
        source: "/wideo/strona-ktora-sprzedaje",
        destination: "/strefa-wiedzy/strona-ktora-sprzedaje",
        statusCode: 301,
      },
      {
        source: "/wideo",
        destination: "/strefa-wiedzy/kategoria/wideo",
        statusCode: 301,
      },
      {
        source: "/cennik",
        destination: "/produkty",
        statusCode: 301,
      },
      {
        source: "/automatyzacja-leadow",
        destination: "/automatyzacja-leadow-crm",
        statusCode: 301,
      },
      {
        source: "/automatyzacja-crm",
        destination: "/automatyzacja-leadow-crm",
        statusCode: 301,
      },
      // Kalkulator kosztu leadow i artykul o koszcie recznej obslugi celowaly
      // w to samo zapytanie. Kalkulator jest teraz pierwsza zakladka artykulu,
      // wiec zostaje jeden adres z narzedziem i pelnym rachunkiem.
      {
        source: "/kalkulator-leadow",
        destination: "/koszt-recznej-obslugi-leadow",
        statusCode: 301,
      },
      // Kalkulator decyzji i artykul o automatyzacji kontra zatrudnienie
      // celowaly w to samo zapytanie. Kalkulator jest teraz pierwsza zakladka
      // artykulu, wiec zostaje jeden adres z narzedziem i pelna analiza.
      {
        source: "/zatrudnic-czy-zautomatyzowac",
        destination: "/strefa-wiedzy/automatyzacja-vs-zatrudnienie",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
