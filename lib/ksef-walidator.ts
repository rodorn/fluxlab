/** Kontrola pliku XML faktury przed wysłaniem do KSeF. Schemat FA(3) sprawdza xmllint w przeglądarce (public/xmllint),
 *  resztę reguł bierzemy z dokumentacji MF „Weryfikacja faktury”. Plik nie jest nigdzie wysyłany. */
import { nipPoprawny } from "./rejestry-publiczne";

export type Problem = {
  tytul: string;
  opis: string;
};
export type WynikWalidacji = { problemy: Problem[]; uwagi: Problem[] };

const NS = "http://crd.gov.pl/wzor/2025/06/25/13775/";
const ZASOBY = "/xmllint/";

const POLA: Record<string, string> = {
  P_1: "data wystawienia",
  P_1M: "miejsce wystawienia",
  P_2: "numer faktury",
  P_6: "data sprzedaży",
  P_7: "nazwa towaru lub usługi",
  P_8A: "jednostka miary",
  P_8B: "ilość",
  P_9A: "cena netto",
  P_9B: "cena brutto",
  P_10: "rabat",
  P_11: "wartość netto pozycji",
  P_11A: "wartość brutto pozycji",
  P_11Vat: "kwota VAT pozycji",
  P_12: "stawka VAT",
  P_13_1: "suma netto 23%",
  P_14_1: "suma VAT 23%",
  P_13_2: "suma netto 8%",
  P_14_2: "suma VAT 8%",
  P_13_3: "suma netto 5%",
  P_14_3: "suma VAT 5%",
  P_13_7: "suma sprzedaży zwolnionej",
  P_15: "kwota należności ogółem",
  P_16: "metoda kasowa",
  P_17: "samofakturowanie",
  P_18: "odwrotne obciążenie",
  P_18A: "podzielona płatność",
  P_19: "zwolnienie z VAT",
  P_19A: "podstawa zwolnienia",
  Nazwa: "nazwa firmy",
  AdresL1: "adres, pierwsza linia",
  AdresL2: "adres, druga linia",
  KodKraju: "kod kraju",
  KodWaluty: "waluta",
  RodzajFaktury: "rodzaj faktury",
  DataWytworzeniaFa: "data i godzina utworzenia pliku",
  JST: "znacznik jednostki samorządu",
  GV: "znacznik grupy VAT",
  NrRB: "numer rachunku",
  Termin: "termin płatności",
  FormaPlatnosci: "forma płatności",
  NrWierszaFa: "numer pozycji",
  NrKSeFFaKorygowanej: "numer KSeF faktury korygowanej",
  PrzyczynaKorekty: "przyczyna korekty",
};
const pole = (n: string) => (POLA[n] ? `${n} (${POLA[n]})` : n);
const lista = (t: string) =>
  t
    .split(",")
    .map((x) => pole(x.replace(/[*?+\s]/g, "")))
    .filter(Boolean)
    .join(" albo ");

/** Komunikat xmllint na zdanie po polsku. */
export function poPolsku(k: string): { tytul: string; opis: string } | null {
  const t = k.replaceAll(`{${NS}}`, "").trim();
  const e = /Element '([^']+)'/.exec(t)?.[1] ?? "";
  const nazwa = e ? `Pole ${pole(e)}` : "Plik";
  let m;
  if (/parser error/.test(t))
    return {
      tytul: "To nie jest poprawny plik XML",
      opis: "Plik jest ucięty albo ma niedomknięty znacznik. Wyeksportuj go jeszcze raz z programu.",
    };
  if (/No matching global declaration/.test(t))
    return {
      tytul: "Plik nie ma struktury FA(3)",
      opis: "KSeF przyjmuje dziś faktury w strukturze FA(3). Ten plik jest w starszej wersji albo to inny dokument. Zaktualizuj program do faktur.",
    };
  if (
    (m =
      /This element is not expected\.(?: Expected is (?:one of )?\( (.+?) \))?/.exec(
        t,
      ))
  )
    return {
      tytul: m[1]
        ? `Przed polem ${e} brakuje innego pola`
        : `${nazwa} jest nie na swoim miejscu`,
      opis: m[1]
        ? `W tym miejscu schemat oczekuje: ${lista(m[1])}. Pole jest pominięte albo stoi w złej kolejności.`
        : "Tego pola w tym miejscu schemat nie przewiduje. Usuń je albo przesuń.",
    };
  if (
    (m =
      /Missing child element\(s\)\.(?: Expected is (?:one of )?\( (.+?) \))?/.exec(
        t,
      ))
  )
    return {
      tytul: `W części ${e} brakuje pola`,
      opis: m[1] ? `Uzupełnij: ${lista(m[1])}.` : "Uzupełnij brakujące pole.",
    };
  if (
    (m =
      /facet 'enumeration'\] The value '(.*?)' is not an element of the set \{(.+)\}/.exec(
        t,
      ))
  )
    return {
      tytul: `${nazwa}: niedozwolona wartość „${m[1]}”`,
      opis: `Dozwolone: ${m[2].replaceAll("'", "").split(",").slice(0, 20).join(",")}.`,
    };
  if (
    (m =
      /facet 'maxLength'\].*length of '(\d+)'.*maximum length of '(\d+)'/.exec(
        t,
      ))
  )
    return {
      tytul: `${nazwa} jest za długie`,
      opis: `Ma ${m[1]} znaków, dozwolone jest ${m[2]}.`,
    };
  if (
    (m =
      /facet '(?:min|max)(?:In|Ex)clusive'\] The value '(.*?)'.*?'([^']+)'\)?\.?$/.exec(
        t,
      ))
  )
    return {
      tytul: `${nazwa}: wartość „${m[1]}” jest poza zakresem`,
      opis: `Granica w schemacie FA(3) to ${m[2]}.`,
    };
  if (/facet 'minLength'\]/.test(t))
    return {
      tytul: `${nazwa} jest puste`,
      opis: "Wpisz wartość albo usuń całe pole, jeśli jest nieobowiązkowe.",
    };
  if (
    (m = /facet '\w+'\] The value '(.*?)'/.exec(t)) ||
    (m = /'(.*?)' is not a valid value of/.exec(
      t.replace(/^.*?Element '[^']+': /, ""),
    ))
  )
    return { tytul: `${nazwa}: zły zapis „${m[1]}”`, opis: wskazowka(e) };
  if ((m = /attribute '([^']+)'/.exec(t)))
    return {
      tytul: `${nazwa}: zły albo brakujący atrybut ${m[1]}`,
      opis: "Popraw nagłówek pliku, zwykle robi to program do faktur.",
    };
  return e
    ? {
        tytul: `${nazwa}: błąd zapisu`,
        opis: t.replace(/^.*?validity error : /, ""),
      }
    : null;
}

function wskazowka(e: string) {
  if (e === "NIP") return "NIP to 10 cyfr bez myślników, spacji i liter PL.";
  if (/^(P_1|P_6|Termin|DataZaplaty)$/.test(e))
    return "Datę zapisz jako RRRR-MM-DD, np. 2027-01-04.";
  if (/^P_(13|14|15|9|10|11|8B)/.test(e))
    return "Liczbę zapisz bez spacji, z kropką, np. 1982.38.";
  if (e === "NrRB")
    return "Numer rachunku zapisz bez spacji, od 10 do 34 znaków.";
  if (e === "DataWytworzeniaFa")
    return "Zapisz datę z godziną, np. 2027-01-04T10:00:00Z.";
  return "Wartość nie pasuje do schematu FA(3). Sprawdź, czy nie ma w niej zbędnych znaków.";
}

let zasoby: Promise<{
  validateXML: (o: object) => Promise<{
    valid: boolean;
    errors: { message: string; loc: { lineNumber: number } | null }[];
  }>;
  schemat: { fileName: string; contents: string };
  preload: { fileName: string; contents: string }[];
}> | null = null;

function pobierzZasoby() {
  zasoby ??= (async () => {
    const adres = `${location.origin}${ZASOBY}index-browser.mjs`;
    const [modul, ...xsd] = await Promise.all([
      import(/* webpackIgnore: true */ /* turbopackIgnore: true */ adres),
      ...[
        "schemat",
        "StrukturyDanych_v10-0E",
        "ElementarneTypyDanych_v10-0E",
        "KodyKrajow_v10-0E",
      ].map(async (n) => {
        const r = await fetch(`${ZASOBY}fa3/${n}.xsd`);
        if (!r.ok) throw new Error("schemat");
        return { fileName: `${n}.xsd`, contents: await r.text() };
      }),
    ]);
    return {
      validateXML: modul.validateXML,
      schemat: xsd[0],
      preload: xsd.slice(1),
    };
  })();
  zasoby.catch(() => (zasoby = null));
  return zasoby;
}

const NIEZALECANE =
  /[\u007f-\u0084\u0086-\u009f\ufdd0-\ufdef]|[\u{1fffe}\u{1ffff}\u{2fffe}\u{2ffff}\u{3fffe}\u{3ffff}\u{4fffe}\u{4ffff}\u{5fffe}\u{5ffff}\u{6fffe}\u{6ffff}\u{7fffe}\u{7ffff}\u{8fffe}\u{8ffff}\u{9fffe}\u{9ffff}\u{afffe}\u{affff}\u{bfffe}\u{bffff}\u{cfffe}\u{cffff}\u{dfffe}\u{dffff}\u{efffe}\u{effff}\u{ffffe}\u{fffff}\u{10fffe}\u{10ffff}]/u;

export async function waliduj(bajty: ArrayBuffer): Promise<WynikWalidacji> {
  const problemy: Problem[] = [];
  const uwagi: Problem[] = [];
  const b = new Uint8Array(bajty);
  if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf)
    problemy.push({
      tytul: "Plik zaczyna się znacznikiem BOM",
      opis: "KSeF go nie przyjmuje. Zapisz plik jako UTF-8 bez BOM.",
    });

  let tekst = "";
  try {
    tekst = new TextDecoder("utf-8", { fatal: true }).decode(bajty);
  } catch {
    problemy.push({
      tytul: "Plik nie jest w kodowaniu UTF-8",
      opis: "Zapisz go jako UTF-8. Polskie znaki w innym kodowaniu KSeF odrzuca.",
    });
    return { problemy, uwagi };
  }
  const kodowanie = /^\s*<\?xml[^>]*encoding=["']([^"']+)/i.exec(tekst)?.[1];
  if (kodowanie && kodowanie.toLowerCase() !== "utf-8")
    problemy.push({
      tytul: `W pierwszej linii jest kodowanie ${kodowanie}`,
      opis: "Dozwolone jest tylko UTF-8.",
    });
  if (/<\?(?!xml\s)/i.test(tekst))
    problemy.push({
      tytul: "Plik zawiera instrukcję przetwarzania",
      opis: "Usuń znacznik zaczynający się od <?, inny niż pierwsza linia <?xml.",
    });
  if (NIEZALECANE.test(tekst))
    problemy.push({
      tytul: "Plik zawiera niedozwolony znak",
      opis: "Zwykle to niewidoczny znak wklejony razem z nazwą albo adresem. Wpisz ten tekst ręcznie.",
    });

  const { validateXML, schemat, preload } = await pobierzZasoby();
  const w = await validateXML({
    xml: [{ fileName: "faktura.xml", contents: tekst.replace(/^\ufeff/, "") }],
    schema: [schemat],
    preload,
    maxMemoryPages: 2048,
  });
  const linie = tekst.split("\n").length > 5;
  const byly = new Set(problemy.map((p) => p.tytul));
  for (const e of w.errors) {
    const p = poPolsku(e.message);
    if (!p || byly.has(p.tytul)) continue;
    byly.add(p.tytul);
    problemy.push({
      tytul: p.tytul,
      opis:
        linie && e.loc ? `${p.opis} Linia ${e.loc.lineNumber} pliku.` : p.opis,
    });
  }

  const dok = new DOMParser().parseFromString(tekst, "application/xml");
  const f = dok.documentElement;
  if (
    f?.localName !== "Faktura" ||
    dok.getElementsByTagName("parsererror").length
  )
    return { problemy, uwagi };

  const el = (o: Element | null | undefined, s: string) =>
    s
      .split("/")
      .reduce<
        Element | undefined
      >((x, n) => [...(x?.children ?? [])].find((d) => d.localName === n), o ?? undefined);
  const tx = (s: string) => el(f, s)?.textContent?.trim() ?? "";

  const dzis = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Europe/Warsaw",
  });
  if (/^\d{4}-\d{2}-\d{2}$/.test(tx("Fa/P_1")) && tx("Fa/P_1") > dzis)
    problemy.push({
      tytul: `Data wystawienia ${tx("Fa/P_1")} jest z przyszłości`,
      opis: "KSeF przyjmie fakturę najwcześniej w dniu z pola P_1. Wyślij ją tego dnia albo zmień datę.",
    });

  for (const p of [...f.children].filter((d) =>
    /^Podmiot(1|2|3|Upowazniony)$/.test(d.localName),
  )) {
    const nip = el(p, "DaneIdentyfikacyjne/NIP")?.textContent?.trim() ?? "";
    if (/^\d{10}$/.test(nip) && !nipPoprawny(nip))
      problemy.push({
        tytul: `NIP ${nip} ma błędną sumę kontrolną`,
        opis: `To NIP w części ${p.localName === "Podmiot1" ? "sprzedawca" : p.localName === "Podmiot2" ? "nabywca" : p.localName}. Zwykle to literówka, porównaj go z dokumentami firmy.`,
      });
  }

  const limit =
    el(f, "Fa/Zalacznik") || el(f, "Zalacznik") ? 3_000_000 : 1_000_000;
  if (b.length > limit)
    problemy.push({
      tytul: "Plik jest za duży",
      opis: `Ma ${(b.length / 1e6).toFixed(1).replace(".", ",")} MB, a limit to ${limit / 1e6} MB.`,
    });
  if (el(f, "Zalacznik"))
    uwagi.push({
      tytul: "Faktura ma załącznik",
      opis: "Wysyłkę załączników trzeba wcześniej zgłosić w e-Urzędzie Skarbowym, inaczej KSeF zwróci kod 415.",
    });

  // KSeF nie liczy faktury za wystawcę, więc pomyłka w sumie przejdzie i skończy się korektą.
  const fa = el(f, "Fa");
  const suma = [...(fa?.children ?? [])]
    .filter((d) => /^P_1[34]_\d+(_\d)?$/.test(d.localName))
    .reduce((s, d) => s + (Number(d.textContent) || 0), 0);
  const razem = Number(tx("Fa/P_15"));
  if (
    /^(VAT|UPR)$/.test(tx("Fa/RodzajFaktury")) &&
    suma &&
    !el(fa, "P_13_11") &&
    Math.abs(suma - razem) > 0.02
  )
    uwagi.push({
      tytul: "Suma się nie zgadza",
      opis: `Kwoty netto i VAT dają ${suma.toFixed(2).replace(".", ",")}, a w polu P_15 jest ${razem.toFixed(2).replace(".", ",")}. KSeF tego nie sprawdza, popraw przed wysłaniem.`,
    });
  return { problemy, uwagi };
}
