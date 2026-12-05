export type Prawa = "pelne" | "licencja" | "brak";
export type Model = "stala" | "godziny";

export type PozycjaId =
  | "zakres"
  | "harmonogram"
  | "prawa"
  | "kod"
  | "gwarancja"
  | "odbior"
  | "utrzymanie"
  | "hosting"
  | "platnosci"
  | "wylaczenia"
  | "stawka"
  | "szkolenie"
  | "rodo"
  | "waznosc";

export type Pozycja = {
  id: PozycjaId;
  nazwa: string;
  /** 3 = krytyczna, 2 = ważna, 1 = dobrze mieć. */
  waga: 1 | 2 | 3;
  /** Wynika z pola oferty, nie ze zwykłego zaznaczenia. */
  pochodna?: string;
  /** Wyrażenia (po zamianie na małe litery i bez polskich znaków), po których poznajemy pozycję w tekście. */
  slowa: string[];
  pytanie: string;
  ryzyko: string;
};

export const LISTA: Pozycja[] = [
  {
    id: "zakres",
    nazwa: "Zakres opisany funkcjami lub modułami",
    waga: 3,
    slowa: ["zakres", "funkcj", "modul", "wymagani", "specyfikacj"],
    pytanie:
      "Które funkcje i ekrany wchodzą w cenę? Prosimy o listę, a nie opis ogólny.",
    ryzyko: "Bez listy funkcji każda rozbieżność kończy się dopłatą.",
  },
  {
    id: "harmonogram",
    nazwa: "Harmonogram z terminami",
    waga: 2,
    pochodna: "czas realizacji",
    slowa: ["harmonogram", "etap", "termin", "tygodn", "dni robocz", "kamien"],
    pytanie:
      "Kiedy startujecie, jakie są etapy i do kiedy oddacie każdy z nich?",
    ryzyko:
      "Bez terminów nie masz podstawy do kar umownych ani do planowania premiery.",
  },
  {
    id: "prawa",
    nazwa: "Pełne przeniesienie autorskich praw majątkowych",
    waga: 3,
    pochodna: "pole praw autorskich",
    slowa: ["przeniesien", "autorsk", "prawa majatk", "licencj"],
    pytanie:
      "Czy prawa autorskie do kodu przechodzą na nas w całości, od momentu zapłaty, na jakich polach eksploatacji?",
    ryzyko:
      "Licencja zamiast przeniesienia może zablokować sprzedaż, zmianę wykonawcy lub wycenę firmy.",
  },
  {
    id: "kod",
    nazwa: "Kod źródłowy i dokumentacja w cenie",
    waga: 3,
    slowa: ["kod zrodlow", "dokumentacj", "repozytor", "github", "gitlab"],
    pytanie:
      "Czy dostaniemy repozytorium z kodem i dokumentację techniczną, i kiedy?",
    ryzyko:
      "Bez kodu i dokumentacji jesteś związany z wykonawcą, bo nikt inny nie rozwinie systemu.",
  },
  {
    id: "gwarancja",
    nazwa: "Gwarancja i poprawki błędów po odbiorze",
    waga: 3,
    pochodna: "pole gwarancji",
    slowa: ["gwarancj", "rekojm", "poprawk"],
    pytanie:
      "Jak długo trwa gwarancja, co obejmuje i w jakim czasie usuwacie błędy?",
    ryzyko:
      "Błędy po odbiorze naprawiasz na własny koszt, zwykle po stawce godzinowej.",
  },
  {
    id: "odbior",
    nazwa: "Kryteria odbioru i testy",
    waga: 2,
    slowa: ["odbi", "test", "akceptac", "kryteri"],
    pytanie: "Po czym poznamy, że etap jest gotowy, i kto przeprowadza testy?",
    ryzyko:
      "Bez kryteriów odbioru spór o to, czy praca jest skończona, rozstrzyga się na niekorzyść zamawiającego.",
  },
  {
    id: "utrzymanie",
    nazwa: "Utrzymanie i wsparcie po wdrożeniu (czas reakcji)",
    waga: 2,
    slowa: [
      "utrzymani",
      "wsparci",
      "opiek",
      "serwis",
      "czas reakcji",
      "monitoring",
    ],
    pytanie:
      "Co dzieje się po wdrożeniu: ile kosztuje utrzymanie, co obejmuje i w jakim czasie reagujecie?",
    ryzyko:
      "Utrzymanie często jest osobną, miesięczną pozycją, która po 3 latach waży tyle co projekt.",
  },
  {
    id: "hosting",
    nazwa: "Hosting, domena i licencje: kto płaci i na czyim koncie",
    waga: 2,
    slowa: ["hosting", "serwer", "domen", "chmur", "aws", "vps"],
    pytanie:
      "Kto płaci za hosting, domenę i licencje trzecich stron i na czyje konto są zarejestrowane?",
    ryzyko:
      "Konta na wykonawcy i niejasne opłaty to najczęstszy ukryty koszt i najczęstszy powód utraty dostępu.",
  },
  {
    id: "platnosci",
    nazwa: "Płatności powiązane z etapami",
    waga: 2,
    slowa: [
      "platnosc",
      "zaliczk",
      "faktur",
      "etapami",
      "harmonogram platnosci",
    ],
    pytanie:
      "Ile wynosi zaliczka i jak płatności wiążą się z odebranymi etapami?",
    ryzyko:
      "Duża zaliczka bez podziału na etapy oddaje całe ryzyko zamawiającemu.",
  },
  {
    id: "wylaczenia",
    nazwa: "Wyłączenia i zasady zmiany zakresu",
    waga: 3,
    slowa: [
      "wylaczen",
      "poza zakresem",
      "zmian zakresu",
      "zmiana zakresu",
      "dodatkow",
      "change request",
      "nie obejmuje",
    ],
    pytanie:
      "Czego oferta nie obejmuje i jak wyceniacie zmiany w trakcie projektu?",
    ryzyko: "Wszystko poza zakresem wyceniane jest później i bez konkurencji.",
  },
  {
    id: "stawka",
    nazwa: "Stawka za prace dodatkowe",
    waga: 2,
    pochodna: "pole stawki godzinowej",
    slowa: [
      "zl/h",
      "zl za godz",
      "zl/godz",
      "stawka godzin",
      "pln/h",
      "za godzine",
    ],
    pytanie:
      "Jaka jest stawka godzinowa za prace poza ofertą i czy obowiązuje przez cały okres umowy?",
    ryzyko:
      "Bez stawki w ofercie nie policzysz kosztu zmian, a wykonawca ustali ją, gdy już od niego zależysz.",
  },
  {
    id: "szkolenie",
    nazwa: "Szkolenie i przekazanie wiedzy",
    waga: 1,
    slowa: ["szkolen", "instrukcj", "przekazani", "onboarding", "warsztat"],
    pytanie: "Czy w cenie jest szkolenie zespołu i instrukcja obsługi?",
    ryzyko:
      "Bez szkolenia zespół uczy się na produkcji albo dzwoni do wykonawcy po stawce godzinowej.",
  },
  {
    id: "rodo",
    nazwa: "RODO, umowa powierzenia i bezpieczeństwo",
    waga: 1,
    slowa: [
      "rodo",
      "powierzeni",
      "dane osobow",
      "bezpieczen",
      "poufnosc",
      "nda",
    ],
    pytanie:
      "Czy podpiszecie umowę powierzenia danych i jak chronicie dane i kod?",
    ryzyko:
      "Jeśli wykonawca ma dostęp do danych osobowych, bez umowy powierzenia to Ty odpowiadasz.",
  },
  {
    id: "waznosc",
    nazwa: "Okres ważności oferty i jasne netto lub brutto",
    waga: 1,
    slowa: ["wazn", "netto", "brutto", "vat"],
    pytanie:
      "Do kiedy cena jest aktualna i czy podane kwoty to netto, czy brutto?",
    ryzyko:
      "Pomylone netto z brutto to 23% różnicy, której nie widać w tabeli.",
  },
];

export const LICZBA_POZYCJI = LISTA.length;

export type Stan = "tak" | "nie" | "czesciowo";

export type Oferta = {
  id: number;
  nazwa: string;
  model: Model;
  /** Cena jednorazowa netto (model stały). */
  cena: number | null;
  /** Szacowane godziny projektu (model godzinowy). */
  godzinyProjektu: number | null;
  /** Opłata miesięczna netto: utrzymanie, hosting, licencje. */
  miesiecznie: number | null;
  /** Stawka godzinowa za prace dodatkowe, netto. */
  stawka: number | null;
  tygodnie: number | null;
  gwarancja: number | null;
  zaliczka: number | null;
  prawa: Prawa;
  /** Zaznaczone pozycje listy, tylko te, które nie są pochodne. */
  ma: Partial<Record<PozycjaId, boolean>>;
};

export type Ustawienia = {
  /** Godzin zmian i drobnych prac rocznie, liczonych po stawce z oferty. */
  godzinyZmian: number;
  /** Bufor na każdą brakującą pozycję krytyczną, procent ceny jednorazowej. */
  bufor: number;
  /** Horyzont rankingu w miesiącach. */
  horyzont: number;
};

export const USTAWIENIA_DOMYSLNE: Ustawienia = {
  godzinyZmian: 24,
  bufor: 2,
  horyzont: 36,
};

const dodatnia = (v: number | null): v is number =>
  v !== null && Number.isFinite(v) && v > 0;

export function stanPozycji(o: Oferta, id: PozycjaId): Stan {
  switch (id) {
    case "harmonogram":
      return dodatnia(o.tygodnie) ? "tak" : "nie";
    case "prawa":
      return o.prawa === "pelne"
        ? "tak"
        : o.prawa === "licencja"
          ? "czesciowo"
          : "nie";
    case "gwarancja":
      return dodatnia(o.gwarancja) ? "tak" : "nie";
    case "stawka":
      return dodatnia(o.stawka) ? "tak" : "nie";
    default:
      return o.ma[id] ? "tak" : "nie";
  }
}

export function cenaJednorazowa(o: Oferta): number | null {
  if (o.model === "godziny") {
    return dodatnia(o.stawka) && dodatnia(o.godzinyProjektu)
      ? o.stawka * o.godzinyProjektu
      : null;
  }
  return o.cena !== null && Number.isFinite(o.cena) && o.cena >= 0
    ? o.cena
    : null;
}

export type Luka = {
  pozycja: Pozycja;
  stan: Stan;
};

export type OcenaOferty = {
  oferta: Oferta;
  kompletna: boolean;
  powod: string | null;
  jednorazowo: number;
  miesiecznie: number;
  stawkaUzyta: number;
  stawkaZastepcza: boolean;
  bufor: number;
  luki: Luka[];
  punkty: number;
  kosztPo: (miesiace: number) => number;
  koszt12: number;
  koszt36: number;
  kosztHoryzont: number;
  ukryte: { tekst: string; kwota: number | null }[];
  ostrzezenia: string[];
};

export type Ranking = {
  oceny: OcenaOferty[];
  ranking: OcenaOferty[];
  /** Miejsce w rankingu dla id oferty. */
  miejsce: Record<number, number>;
  wyjasnienia: Record<number, string[]>;
  zmianyLidera: { miesiac: number; z: number; na: number }[];
  najtanszaWCenie: number | null;
  najpelniejsza: number | null;
  wnioski: string[];
};

const zl = (v: number) => Math.round(v);

export function sprawdzUstawienia(u: Ustawienia): string[] {
  const b: string[] = [];
  if (
    !Number.isFinite(u.godzinyZmian) ||
    u.godzinyZmian < 0 ||
    u.godzinyZmian > 5000
  )
    b.push("Godziny zmian rocznie: wartość od 0 do 5000.");
  if (!Number.isFinite(u.bufor) || u.bufor < 0 || u.bufor > 50)
    b.push("Bufor na luki: wartość od 0 do 50 procent.");
  if (!Number.isFinite(u.horyzont) || u.horyzont < 1 || u.horyzont > 120)
    b.push("Horyzont: od 1 do 120 miesięcy.");
  return b;
}

export function ocen(oferty: Oferta[], u: Ustawienia): Ranking {
  const stawkiOfert = oferty.map((o) => o.stawka).filter(dodatnia);
  const stawkaMax = stawkiOfert.length ? Math.max(...stawkiOfert) : 0;

  const oceny: OcenaOferty[] = oferty.map((o) => {
    const cena = cenaJednorazowa(o);
    const miesiecznie =
      o.miesiecznie !== null &&
      Number.isFinite(o.miesiecznie) &&
      o.miesiecznie > 0
        ? o.miesiecznie
        : 0;
    const zastepcza = !dodatnia(o.stawka);
    const stawkaUzyta = zastepcza ? stawkaMax : (o.stawka as number);
    const luki: Luka[] = [];
    let zdobyte = 0;
    let wszystkie = 0;
    LISTA.forEach((p) => {
      const stan = stanPozycji(o, p.id);
      wszystkie += p.waga;
      zdobyte += p.waga * (stan === "tak" ? 1 : stan === "czesciowo" ? 0.5 : 0);
      if (stan !== "tak") luki.push({ pozycja: p, stan });
    });
    const punkty = Math.round((zdobyte / wszystkie) * 100);
    const brakiKrytyczne = luki
      .filter((l) => l.pozycja.waga === 3)
      .reduce((s, l) => s + (l.stan === "czesciowo" ? 0.5 : 1), 0);
    const jednorazowo = cena ?? 0;
    const bufor = (jednorazowo * u.bufor * brakiKrytyczne) / 100;
    const godzinyRok = u.godzinyZmian;
    const koszt = (m: number) =>
      jednorazowo +
      miesiecznie * m +
      stawkaUzyta * godzinyRok * (m / 12) +
      bufor;

    const ostrzezenia: string[] = [];
    const ukryte: { tekst: string; kwota: number | null }[] = [];
    if (bufor > 0) {
      ukryte.push({
        tekst: `Bufor na ${brakiKrytyczne} brakujące pozycje krytyczne (${u.bufor}% ceny za każdą)`,
        kwota: zl(bufor),
      });
    }
    if (zastepcza && godzinyRok > 0) {
      ukryte.push({
        tekst: stawkaMax
          ? `Brak stawki za prace dodatkowe: do kosztu przyjęto najwyższą stawkę z pozostałych ofert (${zl(stawkaMax)} zł/h)`
          : "Brak stawki za prace dodatkowe w żadnej ofercie: koszt zmian pominięty, a to realny wydatek",
        kwota: zl(stawkaUzyta * godzinyRok),
      });
    }
    if (miesiecznie === 0 && !o.ma.utrzymanie) {
      ukryte.push({
        tekst:
          "Oferta nie podaje opłat miesięcznych ani utrzymania: sprawdź, kto i za ile utrzyma system po wdrożeniu",
        kwota: null,
      });
    }
    if (!o.ma.hosting) {
      ukryte.push({
        tekst:
          "Hosting, domena i licencje nie są opisane: dolicz własne koszty infrastruktury",
        kwota: null,
      });
    }
    if (o.model === "godziny") {
      ostrzezenia.push(
        "Cena zależy od liczby godzin. Poproś o górny limit budżetu albo o wycenę ryczałtową.",
      );
    }
    if (o.prawa === "licencja") {
      ostrzezenia.push(
        "Licencja zamiast przeniesienia praw może ograniczyć zmianę wykonawcy i sprzedaż rozwiązania.",
      );
    }
    if (o.prawa === "brak") {
      ostrzezenia.push("Oferta nie reguluje praw autorskich.");
    }
    if (dodatnia(o.zaliczka) && o.zaliczka > 50) {
      ostrzezenia.push(
        `Zaliczka ${o.zaliczka}% to duża część ceny płacona przed efektem.`,
      );
    }
    if (dodatnia(o.gwarancja) && o.gwarancja < 12) {
      ostrzezenia.push(
        `Gwarancja ${o.gwarancja} mies. jest krótka: sprawdź, co obejmuje.`,
      );
    }

    const kompletna = cena !== null;
    return {
      oferta: o,
      kompletna,
      powod: kompletna
        ? null
        : o.model === "godziny"
          ? "Uzupełnij stawkę i szacowane godziny projektu."
          : "Uzupełnij cenę jednorazową.",
      jednorazowo,
      miesiecznie,
      stawkaUzyta,
      stawkaZastepcza: zastepcza,
      bufor,
      luki,
      punkty,
      kosztPo: koszt,
      koszt12: koszt(12),
      koszt36: koszt(36),
      kosztHoryzont: koszt(u.horyzont),
      ukryte,
      ostrzezenia,
    };
  });

  const wRankingu = oceny.filter((x) => x.kompletna);
  const ranking = [...wRankingu].sort(
    (a, b) => a.kosztHoryzont - b.kosztHoryzont || b.punkty - a.punkty,
  );
  const miejsce: Record<number, number> = {};
  ranking.forEach((r, i) => {
    miejsce[r.oferta.id] = i + 1;
  });

  /* Zmiany lidera w miesiącach 1..120. */
  const zmianyLidera: Ranking["zmianyLidera"] = [];
  if (wRankingu.length >= 2) {
    let lider = -1;
    for (let m = 1; m <= 120; m++) {
      const najlepsza = [...wRankingu].sort(
        (a, b) =>
          a.kosztPo(m) - b.kosztPo(m) || a.oferta.id - b.oferta.id,
      )[0];
      if (lider !== -1 && najlepsza.oferta.id !== lider) {
        zmianyLidera.push({ miesiac: m, z: lider, na: najlepsza.oferta.id });
      }
      lider = najlepsza.oferta.id;
    }
  }

  const najtanszaWCenie = wRankingu.length
    ? [...wRankingu].sort((a, b) => a.jednorazowo - b.jednorazowo)[0].oferta.id
    : null;
  const najpelniejsza = wRankingu.length
    ? [...wRankingu].sort((a, b) => b.punkty - a.punkty)[0].oferta.id
    : null;

  const nazwa = (id: number) =>
    oceny.find((x) => x.oferta.id === id)?.oferta.nazwa || `oferta ${id}`;
  const pln = (v: number) =>
    `${new Intl.NumberFormat("pl-PL").format(zl(v))} zł`;

  const wyjasnienia: Record<number, string[]> = {};
  ranking.forEach((r, i) => {
    const t: string[] = [];
    const pierwsza = ranking[0];
    if (i === 0) {
      t.push(
        `Najniższy koszt po ${u.horyzont} mies.: ${pln(r.kosztHoryzont)}.`,
      );
      if (ranking.length > 1) {
        const druga = ranking[1];
        t.push(
          `Przewaga nad miejscem drugim (${druga.oferta.nazwa || "oferta " + druga.oferta.id}): ${pln(druga.kosztHoryzont - r.kosztHoryzont)}.`,
        );
      }
    } else {
      const ro = r.kosztHoryzont - pierwsza.kosztHoryzont;
      t.push(
        `Drożej o ${pln(ro)} (${Math.round((ro / Math.max(1, pierwsza.kosztHoryzont)) * 100)}%) niż ${pierwsza.oferta.nazwa || "oferta " + pierwsza.oferta.id} po ${u.horyzont} mies.`,
      );
    }
    if (r.oferta.id === najtanszaWCenie && i !== 0) {
      t.push(
        "Najtańsza w cenie wdrożenia, ale w pełnym koszcie przegrywa przez opłaty miesięczne, prace dodatkowe lub brakujące pozycje.",
      );
    }
    if (r.oferta.id === najpelniejsza && i !== 0) {
      t.push(
        "Najpełniejsza oferta na liście kontrolnej, więc przy równym koszcie jest bezpieczniejszym wyborem.",
      );
    }
    const krytyczne = r.luki.filter((l) => l.pozycja.waga === 3).length;
    t.push(
      `Lista kontrolna: ${r.punkty}/100, braki: ${r.luki.length} z ${LICZBA_POZYCJI}${krytyczne ? `, w tym krytyczne: ${krytyczne}` : ""}.`,
    );
    wyjasnienia[r.oferta.id] = t;
  });

  const wnioski: string[] = [];
  if (ranking.length >= 2) {
    wnioski.push(
      `Po ${u.horyzont} miesiącach najtaniej wychodzi ${ranking[0].oferta.nazwa || "oferta " + ranking[0].oferta.id}.`,
    );
    if (najtanszaWCenie !== null && najtanszaWCenie !== ranking[0].oferta.id) {
      wnioski.push(
        `Najniższa cena na starcie (${nazwa(najtanszaWCenie)}) nie daje najniższego kosztu całkowitego: tak wygląda koszt ukryty.`,
      );
    }
    if (zmianyLidera.length) {
      const z = zmianyLidera[0];
      wnioski.push(
        `Od miesiąca ${z.miesiac} oferta ${nazwa(z.na)} jest tańsza niż ${nazwa(z.z)}.`,
      );
    }
    if (najpelniejsza !== null && najpelniejsza !== ranking[0].oferta.id) {
      wnioski.push(
        `Najpełniejsza oferta (${nazwa(najpelniejsza)}) jest dalej w rankingu kosztowym. Zapytaj tańszą o brakujące pozycje, zanim wybierzesz.`,
      );
    }
  }

  return {
    oceny,
    ranking,
    miejsce,
    wyjasnienia,
    zmianyLidera,
    najtanszaWCenie,
    najpelniejsza,
    wnioski,
  };
}

/* ---------- Wykrywanie w wklejonym tekście ---------- */

export function normalizuj(t: string): string {
  return t
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ /g, " ");
}

export type Wykryto = {
  ma: Partial<Record<PozycjaId, string>>;
  cena?: number;
  miesiecznie?: number;
  stawka?: number;
  tygodnie?: number;
  gwarancja?: number;
  zaliczka?: number;
  prawa?: Prawa;
};

const liczba = (s: string): number =>
  Number(s.replace(/[\s.]/g, "").replace(",", "."));

const KWOTA = String.raw`(\d{1,3}(?:[ .]\d{3})+|\d+)(?:,\d{1,2})?`;

export function wykryj(tekst: string): Wykryto {
  const n = normalizuj(tekst);
  const wynik: Wykryto = { ma: {} };
  LISTA.forEach((p) => {
    if (p.pochodna) return;
    const s = p.slowa.find((w) => new RegExp(`(?:^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}`).test(n));
    if (s) wynik.ma[p.id] = s;
  });

  /* Prawa autorskie */
  if (n.includes("przeniesien") && n.includes("autorsk")) wynik.prawa = "pelne";
  else if (n.includes("licencj")) wynik.prawa = "licencja";

  /* Stawka godzinowa */
  const stawka = new RegExp(
    `${KWOTA}\\s*(?:zl|pln)\\s*(?:/|na|za)\\s*(?:h\\b|godz)`,
  ).exec(n);
  if (stawka) wynik.stawka = liczba(stawka[1]);

  /* Opłata miesięczna */
  const mies = new RegExp(
    `${KWOTA}\\s*(?:zl|pln)\\s*(?:/|na|za)?\\s*(?:mies|miesiac)`,
  ).exec(n);
  if (mies) wynik.miesiecznie = liczba(mies[1]);

  /* Cena: największa kwota, która nie jest stawką ani opłatą miesięczną. */
  const kwoty: number[] = [];
  const wszystkie = new RegExp(
    `${KWOTA}\\s*(?:zl|pln)(?!\\s*(?:/|na|za)\\s*(?:h\\b|godz|mies))`,
    "g",
  );
  let m: RegExpExecArray | null;
  while ((m = wszystkie.exec(n)) !== null) {
    const v = liczba(m[1]);
    if (v >= 100) kwoty.push(v);
  }
  if (kwoty.length) wynik.cena = Math.max(...kwoty);

  /* Gwarancja w miesiącach */
  const gw1 = /gwarancj\w*[^.\d]{0,40}(\d{1,3})\s*(mies\w*|lat\w*|rok\w*)/.exec(
    n,
  );
  const gw2 = /(\d{1,3})\s*(mies\w*|lat\w*|rok\w*)\s*(?:gwarancj|rekojm)/.exec(
    n,
  );
  const gw = gw1 ?? gw2;
  if (gw) {
    const v = Number(gw[1]);
    wynik.gwarancja = /^(lat|rok)/.test(gw[2]) ? v * 12 : v;
  }

  /* Czas realizacji */
  const tyg = /(\d{1,3})\s*(?:-\s*\d{1,3}\s*)?(tygodn\w*|tyg\b)/.exec(n);
  if (tyg) wynik.tygodnie = Number(tyg[1]);
  else {
    const dni = /(\d{1,3})\s*dni\s*robocz/.exec(n);
    if (dni) wynik.tygodnie = Math.max(1, Math.round(Number(dni[1]) / 5));
  }

  /* Zaliczka */
  const z1 = /(\d{1,3})\s*%\s*(?:zaliczk|przedplat)/.exec(n);
  const z2 = /zaliczk\w*[^.\d]{0,25}(\d{1,3})\s*%/.exec(n);
  const z = z1 ?? z2;
  if (z) wynik.zaliczka = Number(z[1]);

  return wynik;
}

/** Pytania do wykonawcy: lista braków oferty jako gotowy tekst. */
export function pytaniaDoWykonawcy(o: OcenaOferty): string {
  if (!o.luki.length) return "";
  const linie = o.luki.map((l, i) => `${i + 1}. ${l.pozycja.pytanie}`);
  return [
    `Dzień dobry, dziękujemy za ofertę${o.oferta.nazwa ? ` (${o.oferta.nazwa})` : ""}. Przed decyzją prosimy o doprecyzowanie:`,
    ...linie,
    "Dziękujemy i pozdrawiamy.",
  ].join("\n");
}
