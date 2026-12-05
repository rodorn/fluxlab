import { liczEtat, liczJdg } from "../podatki/pit";
import { stawki } from "../podatki/stawki";

const ROK = 2026 as const;
const zl = (v: number) => Math.round(v * 100) / 100;

export type FormaB2b = "liniowy" | "ryczalt";

export type Wejscie = {
  /** Etat: wynagrodzenie brutto miesięcznie. */
  brutto: number;
  /** Ile godzin pracy miesięcznie potrzebujesz od jednej osoby. */
  godziny: number;
  /** B2B: stawka godzinowa netto. */
  b2bStawka: number;
  /** Outsourcing: stawka godzinowa netto zespołu zewnętrznego. */
  outStawka: number;

  dniRobocze: number;
  urlop: number;
  choroba: number;
  b2bNieobecnosci: number;

  wypadkowa: number;
  fp: number;
  fgsp: number;
  ppk: boolean;
  ppkStawka: number;

  rekrutacjaEtat: number;
  rekrutacjaB2b: number;
  sprzetJednorazowo: number;
  sprzetMiesiecznie: number;
  wdrozenieEtat: number;
  wdrozenieB2b: number;
  wdrozenieOut: number;
  narzutOut: number;

  b2bForma: FormaB2b;
  b2bKoszty: number;
  b2bRyczalt: number;
};

export const DOMYSLNE: Wejscie = {
  brutto: 15000,
  godziny: 140,
  b2bStawka: 130,
  outStawka: 170,
  dniRobocze: 251,
  urlop: 26,
  choroba: 8,
  b2bNieobecnosci: 20,
  wypadkowa: 1.67,
  fp: 2.45,
  fgsp: 0.1,
  ppk: false,
  ppkStawka: 1.5,
  rekrutacjaEtat: 8000,
  rekrutacjaB2b: 2000,
  sprzetJednorazowo: 7000,
  sprzetMiesiecznie: 250,
  wdrozenieEtat: 2,
  wdrozenieB2b: 1,
  wdrozenieOut: 0.5,
  narzutOut: 8,
  b2bForma: "liniowy",
  b2bKoszty: 1500,
  b2bRyczalt: 12,
};

export type Granice = { min: number; max: number };

export const GRANICE: Record<
  Exclude<keyof Wejscie, "ppk" | "b2bForma">,
  Granice
> = {
  brutto: { min: 1, max: 200000 },
  godziny: { min: 1, max: 250 },
  b2bStawka: { min: 1, max: 2000 },
  outStawka: { min: 1, max: 3000 },
  dniRobocze: { min: 200, max: 262 },
  urlop: { min: 0, max: 60 },
  choroba: { min: 0, max: 120 },
  b2bNieobecnosci: { min: 0, max: 120 },
  wypadkowa: { min: 0, max: 10 },
  fp: { min: 0, max: 10 },
  fgsp: { min: 0, max: 5 },
  ppkStawka: { min: 0, max: 4 },
  rekrutacjaEtat: { min: 0, max: 500000 },
  rekrutacjaB2b: { min: 0, max: 500000 },
  sprzetJednorazowo: { min: 0, max: 500000 },
  sprzetMiesiecznie: { min: 0, max: 50000 },
  wdrozenieEtat: { min: 0, max: 12 },
  wdrozenieB2b: { min: 0, max: 12 },
  wdrozenieOut: { min: 0, max: 12 },
  narzutOut: { min: 0, max: 100 },
  b2bKoszty: { min: 0, max: 100000 },
  b2bRyczalt: { min: 2, max: 17 },
};

export const NAZWY: Record<keyof Wejscie, string> = {
  brutto: "Wynagrodzenie brutto na etacie",
  godziny: "Godziny pracy miesięcznie",
  b2bStawka: "Stawka B2B",
  outStawka: "Stawka outsourcingu",
  dniRobocze: "Dni robocze w roku",
  urlop: "Dni urlopu na etacie",
  choroba: "Dni choroby na etacie",
  b2bNieobecnosci: "Dni nieobecności wykonawcy B2B",
  wypadkowa: "Składka wypadkowa",
  fp: "Fundusz Pracy",
  fgsp: "FGŚP",
  ppk: "PPK",
  ppkStawka: "Wpłata pracodawcy do PPK",
  rekrutacjaEtat: "Rekrutacja na etat",
  rekrutacjaB2b: "Pozyskanie wykonawcy B2B",
  sprzetJednorazowo: "Sprzęt jednorazowo",
  sprzetMiesiecznie: "Sprzęt, licencje i miejsce miesięcznie",
  wdrozenieEtat: "Wdrożenie na etacie",
  wdrozenieB2b: "Wdrożenie wykonawcy B2B",
  wdrozenieOut: "Wdrożenie zespołu zewnętrznego",
  narzutOut: "Koszt koordynacji",
  b2bForma: "Forma opodatkowania B2B",
  b2bKoszty: "Koszty działalności B2B",
  b2bRyczalt: "Stawka ryczałtu",
};

export function sprawdz(w: Wejscie): string[] {
  const bledy: string[] = [];
  (Object.keys(GRANICE) as (keyof typeof GRANICE)[]).forEach((k) => {
    const v = w[k];
    const g = GRANICE[k];
    if (typeof v !== "number" || !Number.isFinite(v)) {
      bledy.push(`${NAZWY[k]}: wpisz liczbę.`);
    } else if (v < g.min || v > g.max) {
      bledy.push(`${NAZWY[k]}: wartość od ${g.min} do ${g.max}.`);
    }
  });
  if (!bledy.length && w.urlop + w.choroba >= w.dniRobocze) {
    bledy.push("Urlop i choroba nie mogą zająć całego roku pracy.");
  }
  if (!bledy.length && w.b2bNieobecnosci >= w.dniRobocze) {
    bledy.push("Nieobecności wykonawcy B2B nie mogą zająć całego roku pracy.");
  }
  return bledy;
}

export type Skladniki = {
  wynagrodzenie: number;
  skladki: number;
  ppk: number;
  sprzet: number;
  rekrutacja: number;
  wdrozenie: number;
  koordynacja: number;
};

export type Scenariusz = {
  nazwa: string;
  /** Koszt w pierwszym roku, z kosztami jednorazowymi i wdrożeniem. */
  rok1: Skladniki;
  /** Koszt każdego kolejnego roku. */
  rok2: Skladniki;
  suma1: number;
  suma2: number;
  suma3Lata: number;
  /** Godziny pracy rocznie, które faktycznie dostajesz. */
  godzinyRok: number;
  /** Maksymalnie godzin miesięcznie, które ta forma jest w stanie dać. */
  pojemnoscMies: number;
  /** Koszt jednej godziny, gdy już pracuje pełną parą (rok 2 i dalej). */
  kosztGodziny: number;
};

export type SkladkiPracodawcy = {
  emerytalna: number;
  rentowa: number;
  wypadkowa: number;
  fp: number;
  fgsp: number;
  razem: number;
  limit30: number;
  przekroczonyLimit: boolean;
};

export function skladkiPracodawcy(w: Wejscie): SkladkiPracodawcy {
  const s = stawki(ROK);
  const baza = w.brutto * 12;
  const limit30 = 30 * s.przecietne.v;
  const bazaCapped = Math.min(baza, limit30);
  const emerytalna = bazaCapped * 0.0976;
  const rentowa = bazaCapped * 0.065;
  const wypadkowa = (baza * w.wypadkowa) / 100;
  const nizszaNizMin = w.brutto < s.minimalne.v;
  const fp = nizszaNizMin ? 0 : (baza * w.fp) / 100;
  const fgsp = nizszaNizMin ? 0 : (baza * w.fgsp) / 100;
  return {
    emerytalna: zl(emerytalna),
    rentowa: zl(rentowa),
    wypadkowa: zl(wypadkowa),
    fp: zl(fp),
    fgsp: zl(fgsp),
    razem: zl(emerytalna + rentowa + wypadkowa + fp + fgsp),
    limit30,
    przekroczonyLimit: baza > limit30,
  };
}

const suma = (s: Skladniki) =>
  zl(
    s.wynagrodzenie +
      s.skladki +
      s.ppk +
      s.sprzet +
      s.rekrutacja +
      s.wdrozenie +
      s.koordynacja,
  );

/** Połowa wydajności w okresie wdrożenia: tyle miesięcznego kosztu to „zmarnowane”. */
export const UTRATA_WYDAJNOSCI = 0.5;

export type Wynik = {
  rok: 2026;
  etat: Scenariusz;
  b2b: Scenariusz;
  out: Scenariusz;
  sklPrac: SkladkiPracodawcy;
  /** Etat: ile specjalista dostaje na rękę rocznie i miesięcznie (średnio). */
  nettoEtatRok: number;
  nettoEtatMies: number;
  /** B2B: na rękę rocznie przy stawce użytkownika i przy stawce wyrównującej etat. */
  nettoB2bRok: number;
  nettoB2bMies: number;
  stawkaRownaEtatowi: number | null;
  /** Koszt firmy przy stawce, która daje specjaliście tyle co etat. */
  kosztB2bPrzyRownejStawce: number | null;
  /** Od ilu godzin miesięcznie etat (rok 2) jest tańszy niż dana forma godzinowa. */
  progEtatVsOut: number | null;
  progEtatVsB2b: number | null;
  najtanszyRok1: "etat" | "b2b" | "out";
  najtanszyKolejne: "etat" | "b2b" | "out";
  najtanszyGodzina: "etat" | "b2b" | "out";
  ostrzezenia: string[];
};

function nettoB2b(w: Wejscie, stawka: number): number {
  const przychod = stawka * w.godziny * 12;
  const j = liczJdg({
    rok: ROK,
    forma: w.b2bForma,
    przychodRoczny: przychod,
    kosztyRoczne: w.b2bForma === "liniowy" ? w.b2bKoszty * 12 : 0,
    stawkaRyczaltu: w.b2bRyczalt / 100,
    wariant: "duzy",
    chorobowa: false,
    dochodPoprzedni: 0,
    dniPoprzedni: 0,
    wspolneZMalzonkiem: false,
    dochodMalzonka: 0,
  });
  const kosztyRyczalt = w.b2bForma === "ryczalt" ? w.b2bKoszty * 12 : 0;
  return zl(j.naReke - kosztyRyczalt);
}

export function licz(w: Wejscie): Wynik {
  const skl = skladkiPracodawcy(w);
  const ostrzezenia: string[] = [];
  const s = stawki(ROK);
  if (w.brutto < s.minimalne.v) {
    ostrzezenia.push(
      `Wynagrodzenie jest niższe niż płaca minimalna 2026 (${s.minimalne.v.toLocaleString("pl-PL")} zł brutto). Wynik jest tylko orientacyjny.`,
    );
  }

  /* Etat */
  const pensjaRok = w.brutto * 12;
  const ppkRok = w.ppk ? (pensjaRok * w.ppkStawka) / 100 : 0;
  const sprzetRok = w.sprzetMiesiecznie * 12;
  const dniProd = w.dniRobocze - w.urlop - w.choroba;
  const pojemnoscEtat = (dniProd * 8) / 12;
  const uzyteEtat = Math.min(w.godziny, pojemnoscEtat);
  const etatRok2: Skladniki = {
    wynagrodzenie: pensjaRok,
    skladki: skl.razem,
    ppk: ppkRok,
    sprzet: sprzetRok,
    rekrutacja: 0,
    wdrozenie: 0,
    koordynacja: 0,
  };
  const miesiacEtat = suma(etatRok2) / 12;
  const etatRok1: Skladniki = {
    ...etatRok2,
    sprzet: sprzetRok + w.sprzetJednorazowo,
    rekrutacja: w.rekrutacjaEtat,
    wdrozenie: zl(w.wdrozenieEtat * UTRATA_WYDAJNOSCI * miesiacEtat),
  };

  /* B2B */
  const pojemnoscB2b = ((w.dniRobocze - w.b2bNieobecnosci) * 8) / 12;
  const uzyteB2b = Math.min(w.godziny, pojemnoscB2b);
  const b2bPlata = w.b2bStawka * uzyteB2b * 12;
  const b2bRok2: Skladniki = {
    wynagrodzenie: zl(b2bPlata),
    skladki: 0,
    ppk: 0,
    sprzet: 0,
    rekrutacja: 0,
    wdrozenie: 0,
    koordynacja: 0,
  };
  const b2bRok1: Skladniki = {
    ...b2bRok2,
    rekrutacja: w.rekrutacjaB2b,
    wdrozenie: zl(w.wdrozenieB2b * UTRATA_WYDAJNOSCI * (b2bPlata / 12)),
  };

  /* Outsourcing */
  const outPlata = w.outStawka * w.godziny * 12;
  const outRok2: Skladniki = {
    wynagrodzenie: zl(outPlata),
    skladki: 0,
    ppk: 0,
    sprzet: 0,
    rekrutacja: 0,
    wdrozenie: 0,
    koordynacja: zl((outPlata * w.narzutOut) / 100),
  };
  const outRok1: Skladniki = {
    ...outRok2,
    wdrozenie: zl(w.wdrozenieOut * UTRATA_WYDAJNOSCI * (suma(outRok2) / 12)),
  };

  const buduj = (
    nazwa: string,
    r1: Skladniki,
    r2: Skladniki,
    uzyte: number,
    pojemnosc: number,
  ): Scenariusz => {
    const s1 = suma(r1);
    const s2 = suma(r2);
    return {
      nazwa,
      rok1: r1,
      rok2: r2,
      suma1: s1,
      suma2: s2,
      suma3Lata: zl(s1 + 2 * s2),
      godzinyRok: zl(uzyte * 12),
      pojemnoscMies: pojemnosc,
      kosztGodziny: uzyte > 0 ? zl(s2 / (uzyte * 12)) : 0,
    };
  };

  const etat = buduj(
    "Etat (UoP)",
    etatRok1,
    etatRok2,
    uzyteEtat,
    pojemnoscEtat,
  );
  const b2b = buduj("B2B", b2bRok1, b2bRok2, uzyteB2b, pojemnoscB2b);
  const out = buduj(
    "Outsourcing",
    outRok1,
    outRok2,
    w.godziny,
    Number.POSITIVE_INFINITY,
  );

  if (w.godziny > pojemnoscEtat) {
    ostrzezenia.push(
      `Jeden etat daje około ${Math.floor(pojemnoscEtat)} godzin miesięcznie po urlopie i chorobie, a potrzebujesz ${w.godziny}. Koszt etatu policzono dla tej mniejszej liczby godzin.`,
    );
  }
  if (w.godziny > pojemnoscB2b) {
    ostrzezenia.push(
      `Wykonawca B2B przy ${w.b2bNieobecnosci} dniach nieobecności da około ${Math.floor(pojemnoscB2b)} godzin miesięcznie, a potrzebujesz ${w.godziny}.`,
    );
  }
  if (skl.przekroczonyLimit) {
    ostrzezenia.push(
      `Roczna podstawa przekracza limit 30-krotności prognozowanego przeciętnego wynagrodzenia (${Math.round(skl.limit30).toLocaleString("pl-PL")} zł). Składki emerytalna i rentowa liczono do tego limitu.`,
    );
  }

  /* Netto specjalisty */
  const e = liczEtat({
    rok: ROK,
    bruttoMies: w.brutto,
    dojazd: false,
    pit2: true,
    wspolneZMalzonkiem: false,
    dochodMalzonka: 0,
  });
  const nettoEtatRok = e.nettoRok;
  const nettoB2bRok = nettoB2b(w, w.b2bStawka);

  /* Stawka B2B wyrównująca netto z etatem: bisekcja, wynik rośnie ze stawką. */
  let stawkaRownaEtatowi: number | null = null;
  let kosztB2bPrzyRownejStawce: number | null = null;
  {
    let lo = 0;
    let hi = 5000;
    if (nettoB2b(w, hi) >= nettoEtatRok) {
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (nettoB2b(w, mid) >= nettoEtatRok) hi = mid;
        else lo = mid;
      }
      stawkaRownaEtatowi = Math.ceil(hi * 100) / 100;
      kosztB2bPrzyRownejStawce = zl(stawkaRownaEtatowi * uzyteB2b * 12);
    }
  }

  const prog = (stawkaGodz: number): number | null => {
    if (stawkaGodz <= 0) return null;
    const h = etat.suma2 / (12 * stawkaGodz);
    return h;
  };
  const progEtatVsOut = prog(w.outStawka * (1 + w.narzutOut / 100));
  const progEtatVsB2b = prog(w.b2bStawka);

  const wybierz = (a: number, b: number, c: number): "etat" | "b2b" | "out" =>
    a <= b && a <= c ? "etat" : b <= c ? "b2b" : "out";

  return {
    rok: ROK,
    etat,
    b2b,
    out,
    sklPrac: skl,
    nettoEtatRok,
    nettoEtatMies: zl(nettoEtatRok / 12),
    nettoB2bRok,
    nettoB2bMies: zl(nettoB2bRok / 12),
    stawkaRownaEtatowi,
    kosztB2bPrzyRownejStawce,
    progEtatVsOut,
    progEtatVsB2b,
    najtanszyRok1: wybierz(etat.suma1, b2b.suma1, out.suma1),
    najtanszyKolejne: wybierz(etat.suma2, b2b.suma2, out.suma2),
    najtanszyGodzina: wybierz(
      etat.kosztGodziny,
      b2b.kosztGodziny,
      out.kosztGodziny,
    ),
    ostrzezenia,
  };
}

/** Koszt roczny (rok 2 i dalej) przy zadanej liczbie godzin miesięcznie, bez ponownego liczenia podatków. */
export function kosztPrzyGodzinach(
  w: Wejscie,
  wynik: Wynik,
  godzinyMies: number,
): { etat: number; b2b: number; out: number } {
  const b2bGodz = Math.min(godzinyMies, wynik.b2b.pojemnoscMies);
  return {
    etat: wynik.etat.suma2,
    b2b: zl(w.b2bStawka * b2bGodz * 12),
    out: zl(w.outStawka * godzinyMies * 12 * (1 + w.narzutOut / 100)),
  };
}
