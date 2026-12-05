import type { BlokDef, DokumentDef, Pole, Tekst } from "./generator-dokumentow";

export interface Wart {
  p: Record<string, string>;
  t: Record<string, string[][]>;
  k: Record<string, boolean>;
}

export interface Run {
  t: string;
  b?: boolean;
  s?: "puste" | "wypelnione";
  pole?: string;
}

export interface Ustep {
  n?: number;
  r: Run[];
  pod?: Run[][];
}

export type Blok =
  | { k: "tytul" | "podtytul" | "srodek" | "prawo" | "akapit"; r: Run[] }
  | { k: "sekcja"; n: number; r: Run[] }
  | { k: "par"; n: number; tytul: string; ust: Ustep[] }
  | { k: "lista"; items: Run[][]; znaczniki?: boolean[] }
  | { k: "numerowana"; items: Run[][] }
  | { k: "tabela"; kol: string[]; wiersze: string[][]; suma?: string }
  | { k: "podpisy"; et: Run[][] };

const NBSP = " ";
const MIESIACE = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

export function dzisIso(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dd}`;
}

export function odmiana(n: number, a: string, b: string, c: string): string {
  const x = Math.abs(Math.trunc(n));
  const d = x % 10;
  const dd = x % 100;
  if (x === 1) return a;
  if (d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14)) return b;
  return c;
}

export function formatDaty(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const mies = Number(m[2]);
  const dzien = Number(m[3]);
  if (mies < 1 || mies > 12 || dzien < 1 || dzien > 31) return null;
  return `${dzien} ${MIESIACE[mies - 1]} ${m[1]} r.`;
}

export function formatDatyGodz(v: string): string | null {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = formatDaty(m[1]);
  if (!d) return null;
  return `${d}, godz. ${m[2]}:${m[3]}`;
}

/** Kwota w groszach albo null, gdy zapis jest błędny lub poza zakresem. */
export function parsujKwote(v: string): number | null {
  const s = v
    .replace(/ /g, " ")
    .replace(/\s+/g, "")
    .replace(/zł$/i, "")
    .replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  const [zl, gr = ""] = s.split(".");
  const cents = Number(zl) * 100 + Number(gr.padEnd(2, "0"));
  if (!Number.isFinite(cents) || cents > 99999999999) return null;
  return cents;
}

export function formatKwoty(cents: number): string {
  const zl = Math.floor(cents / 100);
  const gr = String(cents % 100).padStart(2, "0");
  const grupy = String(zl).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${grupy},${gr}${NBSP}zł`;
}

const JEDN = [
  "",
  "jeden",
  "dwa",
  "trzy",
  "cztery",
  "pięć",
  "sześć",
  "siedem",
  "osiem",
  "dziewięć",
];
const NAST = [
  "dziesięć",
  "jedenaście",
  "dwanaście",
  "trzynaście",
  "czternaście",
  "piętnaście",
  "szesnaście",
  "siedemnaście",
  "osiemnaście",
  "dziewiętnaście",
];
const DZIES = [
  "",
  "",
  "dwadzieścia",
  "trzydzieści",
  "czterdzieści",
  "pięćdziesiąt",
  "sześćdziesiąt",
  "siedemdziesiąt",
  "osiemdziesiąt",
  "dziewięćdziesiąt",
];
const SETKI = [
  "",
  "sto",
  "dwieście",
  "trzysta",
  "czterysta",
  "pięćset",
  "sześćset",
  "siedemset",
  "osiemset",
  "dziewięćset",
];

function trojka(n: number): string {
  const s = Math.floor(n / 100);
  const r = n % 100;
  const w: string[] = [];
  if (s) w.push(SETKI[s]);
  if (r >= 10 && r < 20) w.push(NAST[r - 10]);
  else {
    if (r >= 20) w.push(DZIES[Math.floor(r / 10)]);
    if (r % 10) w.push(JEDN[r % 10]);
  }
  return w.join(" ");
}

export function kwotaSlownie(cents: number): string {
  const zl = Math.floor(cents / 100);
  const gr = String(cents % 100).padStart(2, "0");
  const w: string[] = [];
  const mln = Math.floor(zl / 1_000_000) % 1000;
  const tys = Math.floor(zl / 1000) % 1000;
  const reszta = zl % 1000;
  if (mln)
    w.push(
      mln === 1
        ? "milion"
        : `${trojka(mln)} ${odmiana(mln, "milion", "miliony", "milionów")}`,
    );
  if (tys)
    w.push(
      tys === 1
        ? "tysiąc"
        : `${trojka(tys)} ${odmiana(tys, "tysiąc", "tysiące", "tysięcy")}`,
    );
  if (reszta) w.push(trojka(reszta));
  if (!zl) w.push("zero");
  w.push(odmiana(zl, "złoty", "złote", "złotych"));
  return `${w.join(" ")} ${gr}/100`;
}

export function poprawnyPesel(v: string): boolean {
  const c = v.replace(/\D/g, "");
  if (c.length !== 11 || /\D/.test(v.replace(/[\s-]/g, ""))) return false;
  const w = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
  const s = w.reduce((a, x, i) => a + x * Number(c[i]), 0);
  return (10 - (s % 10)) % 10 === Number(c[10]);
}

export function poprawnyNip(v: string): boolean {
  const c = v.replace(/^PL/i, "").replace(/\D/g, "");
  if (c.length !== 10 || /[^\d\s-]/.test(v.replace(/^PL/i, ""))) return false;
  const w = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const s = w.reduce((a, x, i) => a + x * Number(c[i]), 0) % 11;
  return s !== 10 && s === Number(c[9]);
}

export function poczatkowe(def: DokumentDef, dzis = ""): Wart {
  const p: Record<string, string> = {};
  const t: Record<string, string[][]> = {};
  const k: Record<string, boolean> = {};
  for (const f of def.pola) {
    if (f.typ === "tabela") t[f.id] = (f.wiersze ?? []).map((w) => [...w]);
    else p[f.id] = f.domyslna === "dzis" ? dzis : (f.domyslna ?? "");
  }
  for (const c of def.klauzule) k[c.id] = c.domyslnie;
  return { p, t, k };
}

export function warunek(expr: string | undefined, w: Wart): boolean {
  if (!expr) return true;
  return expr.split("&").every((raw) => {
    let e = raw.trim();
    let neg = false;
    if (e.startsWith("!")) {
      neg = true;
      e = e.slice(1);
    }
    const ok = e.startsWith("@")
      ? (w.p[e.slice(1)] ?? "").trim() !== ""
      : !!w.k[e];
    return neg ? !ok : ok;
  });
}

export function widoczne(f: Pole, w: Wart): boolean {
  return warunek(f.jesli, w);
}

interface Ctx {
  def: DokumentDef;
  w: Wart;
  par: Record<string, number>;
}

function polaMapa(def: DokumentDef): Record<string, Pole> {
  const m: Record<string, Pole> = {};
  for (const f of def.pola) m[f.id] = f;
  return m;
}

function sumaTabeli(def: DokumentDef, w: Wart, id: string): number {
  const f = polaMapa(def)[id];
  if (!f?.suma || !f.kolumny) return 0;
  const idx = f.kolumny.findIndex((c) => c.id === f.suma);
  if (idx < 0) return 0;
  return (w.t[id] ?? []).reduce(
    (a, row) => a + (parsujKwote(row[idx] ?? "") ?? 0),
    0,
  );
}

function puste(f: Pole | undefined, id: string): Run {
  if (f?.pusto !== undefined) return { t: f.pusto };
  const nazwa = f?.zast ?? f?.etykieta.toLowerCase() ?? id;
  return { t: `[${nazwa}]`, s: "puste", pole: id };
}

function wartoscPola(
  f: Pole | undefined,
  id: string,
  ctx: Ctx,
  slownie: boolean,
): Run {
  const v = (ctx.w.p[id] ?? "").trim();
  if (!f || v === "") return puste(f, id);
  let t: string | null = v;
  if (f.typ === "data") t = formatDaty(v);
  else if (f.typ === "datagodz") t = formatDatyGodz(v);
  else if (f.typ === "kwota") {
    const c = parsujKwote(v);
    t = c === null ? null : slownie ? kwotaSlownie(c) : formatKwoty(c);
  } else if (f.typ === "liczba") t = /^\d+$/.test(v) ? String(Number(v)) : null;
  else if (f.typ === "lista")
    t = v
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean)
      .join("; ");
  if (t === null) return puste(f, id);
  return { t, s: "wypelnione", pole: id };
}

function token(tok: string, ctx: Ctx): Run[] {
  const mapa = polaMapa(ctx.def);
  if (tok.startsWith("par:")) {
    const n = ctx.par[tok.slice(4)];
    return [{ t: n ? `§${NBSP}${n}` : "[§]" }];
  }
  if (tok.startsWith("suma:"))
    return [
      {
        t: formatKwoty(sumaTabeli(ctx.def, ctx.w, tok.slice(5))),
        s: "wypelnione",
      },
    ];
  if (tok.startsWith("saldo:")) {
    const [, tab, zal] = tok.split(":");
    const koszty = sumaTabeli(ctx.def, ctx.w, tab);
    const zaliczka = warunek("zaliczka", ctx.w)
      ? (parsujKwote(ctx.w.p[zal] ?? "") ?? 0)
      : 0;
    const roz = koszty - zaliczka;
    if (roz > 0)
      return [
        { t: `Do zwrotu pracownikowi: ${formatKwoty(roz)}.`, s: "wypelnione" },
      ];
    if (roz < 0)
      return [
        { t: `Do zwrotu firmie: ${formatKwoty(-roz)}.`, s: "wypelnione" },
      ];
    return [{ t: "Rozliczenie bez różnicy: nic do zwrotu.", s: "wypelnione" }];
  }
  if (tok.includes("|")) {
    const [id, formy] = tok.split("|");
    const [a, b, c] = formy.split(",");
    const f = mapa[id];
    const v = (ctx.w.p[id] ?? "").trim();
    if (!f || !/^\d+$/.test(v)) return [puste(f, id)];
    const n = Number(v);
    return [
      { t: `${n}${NBSP}${odmiana(n, a, b, c)}`, s: "wypelnione", pole: id },
    ];
  }
  if (tok.endsWith(":slownie")) {
    const id = tok.slice(0, -8);
    return [wartoscPola(mapa[id], id, ctx, true)];
  }
  return [wartoscPola(mapa[tok], tok, ctx, false)];
}

function parsuj(tpl: string, ctx: Ctx, b = false): Run[] {
  const out: Run[] = [];
  const re =
    /\[\[([^|\]]+)\|((?:(?!\]\])[\s\S])*)\]\]|\{\{([^}]+)\}\}|\*\*([\s\S]+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const dodaj = (r: Run) => out.push(b && !r.b ? { ...r, b: true } : r);
  while ((m = re.exec(tpl))) {
    if (m.index > last) dodaj({ t: tpl.slice(last, m.index) });
    if (m[1] !== undefined) {
      if (warunek(m[1], ctx.w)) out.push(...parsuj(m[2], ctx, b));
    } else if (m[3] !== undefined) token(m[3].trim(), ctx).forEach(dodaj);
    else out.push(...parsuj(m[4], ctx, true));
    last = re.lastIndex;
  }
  if (last < tpl.length) dodaj({ t: tpl.slice(last) });
  for (let i = 1; i < out.length; i++) {
    if (out[i - 1].t.endsWith("r.") && out[i].t.startsWith(".")) out[i] = { ...out[i], t: out[i].t.slice(1) };
  }
  return out;
}

function liniePola(ctx: Ctx, id: string): Run[][] {
  const f = polaMapa(ctx.def)[id];
  const linie = (ctx.w.p[id] ?? "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
  if (!linie.length) return [[puste(f, id)]];
  return linie.map((t) => [{ t, s: "wypelnione" as const, pole: id }]);
}

function ustTekst(u: Tekst): { t: string; jesli?: string; pod?: string[] } {
  return typeof u === "string" ? { t: u } : u;
}

export function zbuduj(def: DokumentDef, w: Wart): Blok[] {
  const par: Record<string, number> = {};
  let n = 0;
  for (const b of def.szablon)
    if (b.k === "par" && warunek(b.jesli, w)) par[b.id] = ++n;
  const ctx: Ctx = { def, w, par };
  const out: Blok[] = [];
  let sekcja = 0;
  for (const b of def.szablon as BlokDef[]) {
    if (!warunek(b.jesli, w)) continue;
    switch (b.k) {
      case "tytul":
      case "podtytul":
      case "srodek":
      case "prawo":
      case "akapit":
        out.push({ k: b.k, r: parsuj(b.t ?? "", ctx) });
        break;
      case "odstep":
        out.push({ k: "akapit", r: [{ t: "" }] });
        break;
      case "sekcja":
        out.push({ k: "sekcja", n: ++sekcja, r: parsuj(b.t, ctx) });
        break;
      case "par": {
        const widoczne = b.ust.map(ustTekst).filter((u) => warunek(u.jesli, w));
        const numeruj = widoczne.length >= 2;
        out.push({
          k: "par",
          n: par[b.id],
          tytul: b.t,
          ust: widoczne.map((u, i) => ({
            n: numeruj ? i + 1 : undefined,
            r: parsuj(u.t, ctx),
            pod: u.pod?.map((x) => parsuj(x, ctx)),
          })),
        });
        break;
      }
      case "lista":
        out.push({
          k: "lista",
          items: b.items
            .map(ustTekst)
            .filter((u) => warunek(u.jesli, w))
            .map((u) => parsuj(u.t, ctx)),
        });
        break;
      case "numerowana":
        out.push({ k: "numerowana", items: liniePola(ctx, b.pole) });
        break;
      case "tabela": {
        const f = polaMapa(def)[b.pole];
        const kol = f.kolumny ?? [];
        const wiersze = (w.t[b.pole] ?? []).map((row) =>
          kol.map((c, i) => {
            const v = (row[i] ?? "").trim();
            if (c.typ === "kwota") {
              const cents = parsujKwote(v);
              return cents === null ? v : formatKwoty(cents);
            }
            return v;
          }),
        );
        out.push({
          k: "tabela",
          kol: kol.map((c) => c.etykieta),
          wiersze,
          suma: f.suma ? formatKwoty(sumaTabeli(def, w, b.pole)) : undefined,
        });
        break;
      }
      case "podpisy":
        out.push({ k: "podpisy", et: b.et.map((e) => parsuj(e, ctx)) });
        break;
    }
  }
  return out;
}

export interface Ostrzezenie {
  pole?: string;
  tekst: string;
}

export function ostrzezenia(def: DokumentDef, w: Wart): Ostrzezenie[] {
  const out: Ostrzezenie[] = [];
  const mapa = polaMapa(def);
  const ok = (id: string) =>
    mapa[id] && widoczne(mapa[id], w) && (w.p[id] ?? "").trim() !== "";
  for (const f of def.pola) {
    const v = (w.p[f.id] ?? "").trim();
    if (!f.walidacja || !v || !widoczne(f, w)) continue;
    const cyfry = v.replace(/\D/g, "");
    if (f.walidacja === "pesel" && !poprawnyPesel(v))
      out.push({
        pole: f.id,
        tekst: "Ten PESEL nie przechodzi sumy kontrolnej. Sprawdź cyfry.",
      });
    else if (f.walidacja === "nip" && !poprawnyNip(v))
      out.push({
        pole: f.id,
        tekst: "Ten NIP nie przechodzi sumy kontrolnej. Sprawdź cyfry.",
      });
    else if (f.walidacja === "nip_pesel") {
      if (cyfry.length === 11 && !poprawnyPesel(v))
        out.push({
          pole: f.id,
          tekst: "Ten PESEL nie przechodzi sumy kontrolnej. Sprawdź cyfry.",
        });
      else if (cyfry.length === 10 && !poprawnyNip(v))
        out.push({
          pole: f.id,
          tekst: "Ten NIP nie przechodzi sumy kontrolnej. Sprawdź cyfry.",
        });
      else if (cyfry.length !== 10 && cyfry.length !== 11)
        out.push({
          pole: f.id,
          tekst: "Wpisz 10 cyfr NIP albo 11 cyfr PESEL.",
        });
    }
  }
  for (const [a, b, msg] of def.kontrole?.kolejnosc ?? []) {
    if (ok(a) && ok(b) && w.p[a] > w.p[b]) out.push({ pole: b, tekst: msg });
  }
  const s = def.kontrole?.suma100;
  if (s && warunek(s.jesli, w)) {
    const liczby = s.pola.map((id) => w.p[id] ?? "");
    if (liczby.every((x) => /^\d+$/.test(x))) {
      const suma = liczby.reduce((a, x) => a + Number(x), 0);
      if (suma !== 100)
        out.push({ tekst: `${s.komunikat} Obecnie: ${suma}%.` });
    } else out.push({ tekst: s.komunikat });
  }
  return out;
}

export function bladKwoty(v: string): string | null {
  if (!v.trim()) return null;
  return parsujKwote(v) === null ? "Wpisz kwotę, np. 5000 lub 5 000,50." : null;
}

export function procentWypelnienia(
  def: DokumentDef,
  w: Wart,
): { ile: number; z: number; proc: number } {
  let ile = 0;
  let z = 0;
  for (const f of def.pola) {
    if (f.opcjonalne || !widoczne(f, w)) continue;
    z++;
    if (f.typ === "tabela") {
      if ((w.t[f.id] ?? []).some((r) => r.some((c) => c.trim()))) ile++;
    } else if ((w.p[f.id] ?? "").trim()) ile++;
  }
  return { ile, z, proc: z ? Math.round((ile / z) * 100) : 100 };
}

const tekstRuns = (r: Run[]) => r.map((x) => x.t).join("");
const bezNbsp = (s: string) => s.replace(/ /g, " ");
const LITERA = "abcdefghijklmnopqrstuvwxyz";

export function naTekst(bloki: Blok[]): string {
  const l: string[] = [];
  for (const b of bloki) {
    switch (b.k) {
      case "tytul":
        l.push("", tekstRuns(b.r), "");
        break;
      case "podtytul":
        l.push("", tekstRuns(b.r).toUpperCase(), "");
        break;
      case "srodek":
      case "akapit":
        l.push(tekstRuns(b.r), "");
        break;
      case "prawo":
        l.push(tekstRuns(b.r), "");
        break;
      case "sekcja":
        l.push(`${b.n}. ${tekstRuns(b.r)}`, "");
        break;
      case "par":
        l.push(`§ ${b.n}. ${b.tytul}`);
        for (const u of b.ust) {
          l.push(`${u.n ? `${u.n}. ` : ""}${tekstRuns(u.r)}`);
          u.pod?.forEach((p, i) => l.push(`   ${LITERA[i]}) ${tekstRuns(p)}`));
        }
        l.push("");
        break;
      case "lista":
        b.items.forEach((it, i) =>
          l.push(
            `${b.znaczniki ? (b.znaczniki[i] ? "[x] " : "[ ] ") : "- "}${tekstRuns(it)}`,
          ),
        );
        l.push("");
        break;
      case "numerowana":
        b.items.forEach((it, i) => l.push(`${i + 1}. ${tekstRuns(it)}`));
        l.push("");
        break;
      case "tabela":
        l.push(b.kol.join(" | "));
        b.wiersze.forEach((r) => l.push(r.join(" | ")));
        if (b.suma) l.push(`Razem: ${b.suma}`);
        l.push("");
        break;
      case "podpisy":
        l.push(
          "",
          b.et.map(() => "______________________").join("      "),
          b.et.map((e) => tekstRuns(e)).join("      "),
          "",
        );
        break;
    }
  }
  return (
    bezNbsp(l.join("\n"))
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const htmlRuns = (r: Run[]) =>
  r
    .map((x) =>
      x.b
        ? `<b>${esc(x.t).replace(/\n/g, "<br>")}</b>`
        : esc(x.t).replace(/\n/g, "<br>"),
    )
    .join("");

export function naHtml(bloki: Blok[]): string {
  const p = (st: string, t: string) =>
    `<p style="margin:0 0 8pt 0;${st}">${t}</p>`;
  const h: string[] = [];
  for (const b of bloki) {
    switch (b.k) {
      case "tytul":
        h.push(
          `<h1 style="font-size:15pt;text-align:center;margin:6pt 0 12pt 0;font-weight:bold">${htmlRuns(b.r)}</h1>`,
        );
        break;
      case "podtytul":
        h.push(
          `<h2 style="font-size:12pt;margin:14pt 0 6pt 0;font-weight:bold">${htmlRuns(b.r)}</h2>`,
        );
        break;
      case "srodek":
        h.push(p("text-align:center", htmlRuns(b.r)));
        break;
      case "prawo":
        h.push(p("text-align:right", htmlRuns(b.r)));
        break;
      case "akapit":
        h.push(p("text-align:justify", htmlRuns(b.r) || "&nbsp;"));
        break;
      case "sekcja":
        h.push(
          `<h3 style="font-size:12pt;margin:12pt 0 4pt 0;font-weight:bold">${b.n}. ${htmlRuns(b.r)}</h3>`,
        );
        break;
      case "par":
        h.push(
          `<h3 style="font-size:12pt;text-align:center;margin:12pt 0 4pt 0;font-weight:bold">§&nbsp;${b.n}.<br>${esc(b.tytul)}</h3>`,
        );
        for (const u of b.ust) {
          h.push(
            p(
              "text-align:justify",
              `${u.n ? `${u.n}.&nbsp;` : ""}${htmlRuns(u.r)}`,
            ),
          );
          u.pod?.forEach((x, i) =>
            h.push(
              p(
                "text-align:justify;margin-left:24pt",
                `${LITERA[i]})&nbsp;${htmlRuns(x)}`,
              ),
            ),
          );
        }
        break;
      case "lista":
        h.push(
          `<ul style="margin:0 0 8pt 18pt;padding:0${b.znaczniki ? ";list-style:none;margin-left:0" : ""}">${b.items
            .map(
              (it, i) =>
                `<li style="margin:0 0 3pt 0">${b.znaczniki ? (b.znaczniki[i] ? "&#9746; " : "&#9744; ") : ""}${htmlRuns(it)}</li>`,
            )
            .join("")}</ul>`,
        );
        break;
      case "numerowana":
        h.push(
          `<ol style="margin:0 0 8pt 18pt;padding:0">${b.items.map((it) => `<li style="margin:0 0 3pt 0">${htmlRuns(it)}</li>`).join("")}</ol>`,
        );
        break;
      case "tabela": {
        const td = "border:1px solid #000;padding:3pt 5pt;vertical-align:top";
        h.push(
          `<table style="border-collapse:collapse;width:100%;margin:0 0 8pt 0"><tr>${b.kol.map((c) => `<th style="${td};text-align:left">${esc(c)}</th>`).join("")}</tr>${b.wiersze
            .map(
              (r) =>
                `<tr>${r.map((c) => `<td style="${td};height:16pt">${esc(c) || "&nbsp;"}</td>`).join("")}</tr>`,
            )
            .join(
              "",
            )}${b.suma ? `<tr><td colspan="${Math.max(1, b.kol.length - 1)}" style="${td};text-align:right"><b>Razem</b></td><td style="${td}"><b>${esc(b.suma)}</b></td></tr>` : ""}</table>`,
        );
        break;
      }
      case "podpisy":
        h.push(
          `<table style="width:100%;margin:28pt 0 8pt 0;border-collapse:collapse"><tr>${b.et
            .map(
              (e) =>
                `<td style="text-align:center;padding:0 10pt;vertical-align:bottom">______________________<br><span style="font-size:10pt">${htmlRuns(e)}</span></td>`,
            )
            .join("")}</tr></table>`,
        );
        break;
    }
  }
  return `<div style="font-family:'Times New Roman',serif;font-size:12pt;line-height:1.4;color:#000">${h.join("")}</div>`;
}

export function opakujDoc(tytul: string, fragment: string): string {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(tytul)}</title><style>@page Section1{size:21cm 29.7cm;margin:2cm}div.Section1{page:Section1}</style></head><body><div class="Section1">${fragment}</div></body></html>`;
}
