/** Kod QR w przeglądarce, tylko wersja 6 z korekcją M (41 × 41, do 106 bajtów): adres sprawdzenia faktury w KSeF ma stałe 99 znaków. */
const N = 41;
const BLOKI = 4;
const DANYCH = 27;
const KOREKCJI = 16;
export const MAX_BAJTOW = 106;

const EXP: number[] = [];
const LOG: number[] = [];
for (let i = 0, v = 1; i < 255; i++) {
  EXP[i] = v;
  LOG[v] = i;
  v = (v << 1) ^ (v & 128 ? 0x11d : 0);
}
const razy = (a: number, b: number) =>
  a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;

const DZIELNIK = Array.from({ length: KOREKCJI }).reduce<number[]>(
  (g, _, i) => {
    const n = [...g, 0];
    g.forEach((c, k) => (n[k + 1] ^= razy(c, EXP[i])));
    return n;
  },
  [1],
);

function korekcja(dane: number[]) {
  const r = [...dane, ...Array<number>(KOREKCJI).fill(0)];
  for (let i = 0; i < dane.length; i++) {
    const c = r[i];
    if (c) DZIELNIK.forEach((d, k) => (r[i + k] ^= razy(d, c)));
  }
  return r.slice(dane.length);
}

const MASKI: ((y: number, x: number) => boolean)[] = [
  (y, x) => (y + x) % 2 === 0,
  (y) => y % 2 === 0,
  (_, x) => x % 3 === 0,
  (y, x) => (y + x) % 3 === 0,
  (y, x) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (y, x) => ((y * x) % 2) + ((y * x) % 3) === 0,
  (y, x) => (((y * x) % 2) + ((y * x) % 3)) % 2 === 0,
  (y, x) => (((y + x) % 2) + ((y * x) % 3)) % 2 === 0,
];

/** Kara z normy: serie, kwadraty 2×2, wzory podobne do narożników, proporcja czarnych. */
function kara(m: boolean[][]) {
  let k = 0;
  const linie = [...m, ...m.map((_, x) => m.map((w) => w[x]))].map((w) =>
    w.map((v) => (v ? "1" : "0")).join(""),
  );
  for (const l of linie) {
    for (const s of l.match(/0{5,}|1{5,}/g) ?? []) k += s.length - 2;
    for (const wzor of ["10111010000", "00001011101"])
      for (let i = l.indexOf(wzor); i >= 0; i = l.indexOf(wzor, i + 1)) k += 40;
  }
  let czarne = 0;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (m[y][x]) czarne++;
      if (
        y &&
        x &&
        m[y][x] === m[y - 1][x] &&
        m[y][x] === m[y][x - 1] &&
        m[y][x] === m[y - 1][x - 1]
      )
        k += 3;
    }
  return k + Math.floor(Math.abs((czarne * 100) / (N * N) - 50) / 5) * 10;
}

export function qrSvg(tekst: string): string {
  const b = [...new TextEncoder().encode(tekst)];
  if (b.length > MAX_BAJTOW) return "";

  let bity = "0100" + b.length.toString(2).padStart(8, "0");
  for (const v of b) bity += v.toString(2).padStart(8, "0");
  bity += "0000";
  const dane = (bity.match(/.{8}/g) ?? []).map((v) => parseInt(v, 2));
  for (let i = 0; dane.length < BLOKI * DANYCH; i++)
    dane.push(i % 2 ? 0x11 : 0xec);

  const bloki = Array.from({ length: BLOKI }, (_, i) =>
    dane.slice(i * DANYCH, (i + 1) * DANYCH),
  );
  const ec = bloki.map(korekcja);
  const ciag: number[] = [];
  for (let i = 0; i < DANYCH; i++) for (const x of bloki) ciag.push(x[i]);
  for (let i = 0; i < KOREKCJI; i++) for (const x of ec) ciag.push(x[i]);

  const m: (boolean | null)[][] = Array.from({ length: N }, () =>
    Array<boolean | null>(N).fill(null),
  );
  const pierscien = (cy: number, cx: number, r: number, biale: number[]) => {
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++)
        if (m[cy + y]?.[cx + x] !== undefined)
          m[cy + y][cx + x] = !biale.includes(
            Math.max(Math.abs(y), Math.abs(x)),
          );
  };
  pierscien(3, 3, 4, [2, 4]);
  pierscien(3, N - 4, 4, [2, 4]);
  pierscien(N - 4, 3, 4, [2, 4]);
  pierscien(34, 34, 2, [1]);
  for (let i = 8; i < N - 8; i++) m[6][i] = m[i][6] = i % 2 === 0;

  const format = (maska: number, cel: (boolean | null)[][]) => {
    let r = maska << 10; // poziom M ma bity 00
    for (let i = 14; i >= 10; i--) if (r & (1 << i)) r ^= 0x537 << (i - 10);
    const f = ((maska << 10) | r) ^ 0x5412;
    const bit = (i: number) => ((f >> i) & 1) === 1;
    for (let i = 0; i < 15; i++) {
      cel[i < 6 ? i : i < 8 ? i + 1 : N - 15 + i][8] = bit(i);
      cel[8][i < 8 ? N - 1 - i : i < 9 ? 7 : 14 - i] = bit(i);
    }
    cel[N - 8][8] = true;
  };
  format(0, m);

  const miejsca: [number, number][] = [];
  for (let x = N - 1, wGore = true; x > 0; x -= 2, wGore = !wGore) {
    if (x === 6) x--;
    for (let i = 0; i < N; i++) {
      const y = wGore ? N - 1 - i : i;
      for (const k of [x, x - 1]) if (m[y][k] === null) miejsca.push([y, k]);
    }
  }
  const strumien = ciag.map((v) => v.toString(2).padStart(8, "0")).join("");

  let najlepszy: boolean[][] = [];
  let najmniej = Infinity;
  MASKI.forEach((maska, nr) => {
    const w = m.map((r) => [...r]);
    miejsca.forEach(([y, x], i) => {
      w[y][x] = (strumien[i] === "1") !== maska(y, x);
    });
    format(nr, w);
    const k = kara(w as boolean[][]);
    if (k < najmniej) {
      najmniej = k;
      najlepszy = w as boolean[][];
    }
  });

  const d = najlepszy
    .flatMap((r, y) => r.map((v, x) => (v ? `M${x + 4} ${y + 4}h1v1h-1z` : "")))
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N + 8} ${N + 8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${N + 8}v${N + 8}H0z"/><path d="${d}"/></svg>`;
}
