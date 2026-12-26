import { NextResponse } from "next/server";
import { stawkiDpd } from "@/lib/stawki-dpd";

export const runtime = "nodejs";
export const maxDuration = 20;

const OPISY = ["do 20 kg", "powyżej 20 do 31,5 kg", "powyżej 31,5 kg"];
const dataPl = (d: string) => d.split("-").reverse().join(".");

/** Tabela stawek dla sprawdzenia całej faktury w przeglądarce. */
export async function GET() {
  return NextResponse.json(await stawkiDpd(), {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=43200" },
  });
}

export async function POST(request: Request) {
  let waga = 0;
  let baza = 0;
  let naliczona = 0;
  let data = "";
  try {
    const body = await request.json();
    waga = Number(body?.waga);
    baza = Number(body?.baza);
    naliczona = Number(body?.naliczona);
    data = String(body?.data ?? "");
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe zapytanie." }, { status: 400 });
  }

  if (!Number.isFinite(waga) || waga <= 0 || waga > 1000) {
    return NextResponse.json(
      { error: "Podaj wagę paczki w kilogramach." },
      { status: 400 },
    );
  }
  if (!Number.isFinite(baza) || baza <= 0 || baza > 100000) {
    return NextResponse.json(
      { error: "Podaj kwotę bazową za przesyłkę, bez dopłat." },
      { status: 400 },
    );
  }
  if (!Number.isFinite(naliczona) || naliczona < 0 || naliczona > 100000) {
    return NextResponse.json(
      { error: "Podaj dopłatę paliwową z faktury." },
      { status: 400 },
    );
  }

  const okresy = await stawkiDpd();
  const okres = okresy.find(([od, doDnia]) => data >= od && data <= doDnia);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !okres) {
    return NextResponse.json(
      {
        error: `Podaj datę nadania od ${dataPl(okresy[0][0])} do ${dataPl(okresy[okresy.length - 1][1])}. Dla innych dat przyślij fakturę, sprawdzimy ją ręcznie.`,
      },
      { status: 400 },
    );
  }
  const nrProgu = waga <= 20 ? 0 : waga <= 31.5 ? 1 : 2;
  const progi = OPISY.map((opis, i) => ({ opis, stawka: okres[i + 2] as number }));
  const prog = progi[nrProgu];
  const powinnaBycKwota = Math.round(baza * (prog.stawka / 100) * 100) / 100;
  const roznica = Math.round((naliczona - powinnaBycKwota) * 100) / 100;
  const naliczonyProcent = Math.round((naliczona / baza) * 1000) / 10;

  // Grosz w te czy we w te to zaokraglenie, nie blad. Dopiero wieksza
  // rozbieznosc jest sygnalem, ze cos nie gra.
  const tolerancja = Math.max(0.02, powinnaBycKwota * 0.005);
  const zgodne = Math.abs(roznica) <= tolerancja;

  const zlyProg = progi.find(
    (p) => Math.abs(naliczonyProcent - p.stawka) < 0.3 && p.opis !== prog.opis,
  );
  // Druga częsta pomyłka: stawka z jednego z trzech poprzednich okresów.
  const nrOkresu = okresy.indexOf(okres);
  const staryOkres = okresy
    .slice(Math.max(0, nrOkresu - 3), nrOkresu)
    .reverse()
    .find((o) => Math.abs(naliczonyProcent - (o[nrProgu + 2] as number)) < 0.15);

  let werdykt: "ZIELONY" | "ZOLTY" | "CZERWONY" = "ZIELONY";
  let naglowek = "Dopłata policzona prawidłowo";
  let opis = `Przy wadze ${waga} kg obowiązuje stawka ${prog.stawka} procent, czyli ${powinnaBycKwota.toFixed(2)} zł od kwoty bazowej. Tyle właśnie widnieje na Twojej fakturze.`;

  if (!zgodne && roznica > 0) {
    werdykt = "CZERWONY";
    naglowek = `Naliczono o ${roznica.toFixed(2)} zł za dużo na tej jednej pozycji`;
    opis = zlyProg
      ? `Naliczono ${naliczonyProcent} procent, czyli stawkę dla przedziału ${zlyProg.opis}, podczas gdy paczka o wadze ${waga} kg mieści się w przedziale ${prog.opis}, dla którego stawka wynosi ${prog.stawka} procent.`
      : staryOkres
        ? `Naliczono ${naliczonyProcent} procent, czyli stawkę z okresu ${dataPl(staryOkres[0])} do ${dataPl(staryOkres[1])}. W dniu nadania obowiązywało już ${prog.stawka} procent, czyli ${powinnaBycKwota.toFixed(2)} zł.`
        : `Naliczono ${naliczonyProcent} procent kwoty bazowej, a dla wagi ${waga} kg obowiązuje ${prog.stawka} procent, czyli ${powinnaBycKwota.toFixed(2)} zł.`;
  } else if (!zgodne && roznica < 0) {
    werdykt = "ZOLTY";
    naglowek = `Naliczono o ${Math.abs(roznica).toFixed(2)} zł mniej, niż wynika ze stawki`;
    opis = `Naliczono ${naliczonyProcent} procent zamiast ${prog.stawka} procent. Na Twoją korzyść, ale warto wiedzieć, bo bywa, że różnica wraca w korekcie.`;
  }

  return NextResponse.json({
    status: "OK",
    werdykt,
    naglowek,
    opis,
    waga,
    baza,
    naliczona,
    naliczonyProcent,
    stawkaWlasciwa: prog.stawka,
    progOpis: prog.opis,
    powinnaBycKwota,
    roznica,
    okres: { od: dataPl(okres[0]), do: dataPl(okres[1]), zrodlo: "publiczna tabela przewoźnika DPD" },
    progi,
    // Jedna pozycja to jedna pozycja. Wartosc jest w przemnozeniu przez
    // wolumen, wiec podajemy to wprost zamiast kazac zgadywac.
    skalaMiesieczna:
      roznica > 0
        ? {
            przy100: Math.round(roznica * 100 * 100) / 100,
            przy500: Math.round(roznica * 500 * 100) / 100,
            przy2000: Math.round(roznica * 2000 * 100) / 100,
          }
        : null,
  });
}
