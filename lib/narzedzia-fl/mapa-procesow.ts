// Czysta logika mapy procesów do automatyzacji.

export type Regul = "jasne" | "wyjatki" | "czlowiek";

export type Proces = {
  id: string;
  nazwa: string;
  wykonan: number;
  minut: number;
  osob: number;
  bledyProc: number;
  systemow: number;
  reguly: Regul;
  /** Ręczne przesunięcie punktu na macierzy (przeciąganie lub strzałki). */
  ovLatwosc?: number;
  ovOplacalnosc?: number;
};

export type Zalozenia = {
  stawka: number;
  /** Jaką część czasu zdejmuje automatyzacja, %. */
  skutecznosc: number;
  /** Mnożnik czasu poprawy błędu względem jednego wykonania. */
  mnoznikBledu: number;
  /** Godzin oszczędzonych miesięcznie, od których opłacalność = 100 pkt. */
  godzinDo100: number;
};

export const ZALOZENIA: Zalozenia = { stawka: 60, skutecznosc: 80, mnoznikBledu: 2, godzinDo100: 20 };

export const KARA_REGUL: Record<Regul, number> = { jasne: 0, wyjatki: 15, czlowiek: 35 };
export const OPIS_REGUL: Record<Regul, string> = {
  jasne: "Jasne: zawsze tak samo",
  wyjatki: "Zdarzają się wyjątki",
  czlowiek: "Decyduje człowiek",
};

export type Cwiartka = "start" | "trudne" | "drobiazgi" | "zostaw";

export const NAZWY_CWIARTEK: Record<Cwiartka, string> = {
  start: "Zacznij tu",
  trudne: "Duże, ale trudne",
  drobiazgi: "Drobiazgi na później",
  zostaw: "Zostaw ręcznie",
};

export type Ocena = {
  p: Proces;
  godzinMies: number;
  godzinOszczedzone: number;
  zlOszczedzone: number;
  oplacalnosc: number;
  latwosc: number;
  priorytet: number;
  cwiartka: Cwiartka;
  reczne: boolean;
};

const n = (x: number) => (Number.isFinite(x) && x > 0 ? x : 0);
const klamra = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export function ocen(p: Proces, z: Zalozenia): Ocena {
  const wyk = n(p.wykonan);
  const min = n(p.minut);
  const bl = klamra(n(p.bledyProc), 0, 100) / 100;
  const godzinMies = (wyk * min * (1 + bl * n(z.mnoznikBledu))) / 60;
  const godzinOszczedzone = godzinMies * (klamra(n(z.skutecznosc), 0, 100) / 100);
  const zlOszczedzone = godzinOszczedzone * n(z.stawka);
  const wyliczonaO = klamra((godzinOszczedzone / Math.max(1, n(z.godzinDo100))) * 100, 0, 100);
  const sys = Math.max(1, Math.round(n(p.systemow)));
  const os = Math.max(1, Math.round(n(p.osob)));
  const wyliczonaL = klamra(100 - Math.min(50, (sys - 1) * 10) - Math.min(20, (os - 1) * 4) - KARA_REGUL[p.reguly], 5, 100);
  const oplacalnosc = klamra(p.ovOplacalnosc ?? wyliczonaO, 0, 100);
  const latwosc = klamra(p.ovLatwosc ?? wyliczonaL, 0, 100);
  const wysokaO = oplacalnosc >= 50;
  const latwa = latwosc >= 50;
  const cwiartka: Cwiartka = wysokaO && latwa ? "start" : wysokaO ? "trudne" : latwa ? "drobiazgi" : "zostaw";
  return {
    p,
    godzinMies,
    godzinOszczedzone,
    zlOszczedzone,
    oplacalnosc,
    latwosc,
    priorytet: Math.sqrt(oplacalnosc * latwosc),
    cwiartka,
    reczne: p.ovLatwosc !== undefined || p.ovOplacalnosc !== undefined,
  };
}

export type Wynik = {
  oceny: Ocena[];
  suma: { godzin: number; zl: number };
  /** Procesy z ćwiartki „Zacznij tu”, a gdy jej brak, trzy pierwsze z listy. */
  pierwszaFala: Ocena[];
  pierwszaFalaToStart: boolean;
};

export function policz(procesy: Proces[], z: Zalozenia): Wynik {
  const oceny = procesy
    .filter((p) => n(p.wykonan) > 0 && n(p.minut) > 0)
    .map((p) => ocen(p, z))
    .sort((a, b) => b.priorytet - a.priorytet);
  const start = oceny.filter((o) => o.cwiartka === "start");
  const fala = start.length ? start : oceny.slice(0, 3);
  return {
    oceny,
    suma: {
      godzin: fala.reduce((s, o) => s + o.godzinOszczedzone, 0),
      zl: fala.reduce((s, o) => s + o.zlOszczedzone, 0),
    },
    pierwszaFala: fala,
    pierwszaFalaToStart: start.length > 0,
  };
}

export const PRZYKLADY: Proces[] = [
  { id: "p1", nazwa: "Wystawianie faktur po zamówieniu", wykonan: 200, minut: 6, osob: 2, bledyProc: 3, systemow: 2, reguly: "jasne" },
  { id: "p2", nazwa: "Przepisywanie zapytań z maila do CRM", wykonan: 120, minut: 5, osob: 3, bledyProc: 6, systemow: 2, reguly: "jasne" },
  { id: "p3", nazwa: "Miesięczny raport sprzedaży", wykonan: 4, minut: 180, osob: 1, bledyProc: 5, systemow: 4, reguly: "wyjatki" },
  { id: "p4", nazwa: "Wycena niestandardowych zleceń", wykonan: 40, minut: 25, osob: 2, bledyProc: 8, systemow: 3, reguly: "czlowiek" },
  { id: "p5", nazwa: "Przypominanie o płatnościach", wykonan: 60, minut: 4, osob: 1, bledyProc: 2, systemow: 1, reguly: "jasne" },
];

// Stan w adresie: wiersze `nazwa~wyk~min~os~bl~sys~r[~ovL~ovO]` rozdzielone `;`.
const REG_KOD: Record<Regul, string> = { jasne: "j", wyjatki: "w", czlowiek: "c" };
const KOD_REG: Record<string, Regul> = { j: "jasne", w: "wyjatki", c: "czlowiek" };

export function doQuery(procesy: Proces[], z: Zalozenia): string {
  const p = new URLSearchParams();
  p.set("p", procesy
    .map((x) => [x.nazwa.replace(/[~;]/g, " "), x.wykonan, x.minut, x.osob, x.bledyProc, x.systemow, REG_KOD[x.reguly], x.ovLatwosc ?? "", x.ovOplacalnosc ?? ""].join("~"))
    .join(";"));
  p.set("s", [z.stawka, z.skutecznosc, z.mnoznikBledu, z.godzinDo100].join(","));
  return p.toString();
}

export function zQuery(q: string): { procesy: Proces[]; z: Zalozenia } | null {
  const sp = new URLSearchParams(q);
  const raw = sp.get("p");
  if (raw === null) return null;
  const num = (v: string | undefined, d: number) => {
    const x = Number(v);
    return v !== undefined && v !== "" && Number.isFinite(x) ? x : d;
  };
  const opc = (v: string | undefined) => (v !== undefined && v !== "" && Number.isFinite(Number(v)) ? Number(v) : undefined);
  const procesy: Proces[] = raw
    .split(";")
    .filter(Boolean)
    .slice(0, 40)
    .map((w, i) => {
      const c = w.split("~");
      return {
        id: `q${i}`,
        nazwa: c[0] ?? "",
        wykonan: num(c[1], 0),
        minut: num(c[2], 0),
        osob: num(c[3], 1),
        bledyProc: num(c[4], 0),
        systemow: num(c[5], 1),
        reguly: KOD_REG[c[6]] ?? "jasne",
        ovLatwosc: opc(c[7]),
        ovOplacalnosc: opc(c[8]),
      };
    });
  const s = (sp.get("s") ?? "").split(",");
  const z: Zalozenia = {
    stawka: num(s[0], ZALOZENIA.stawka),
    skutecznosc: num(s[1], ZALOZENIA.skutecznosc),
    mnoznikBledu: num(s[2], ZALOZENIA.mnoznikBledu),
    godzinDo100: num(s[3], ZALOZENIA.godzinDo100),
  };
  return { procesy, z };
}
