import { randomBytes } from "node:crypto";
import { dane, type Dok } from "@/lib/fl-dane";
import { stripe } from "@/lib/stripe";
import { daneFirmy, type Firma } from "@/lib/leady/dane-firmy";
import { ocenaLeada, type Ocena } from "@/lib/leady/ocena";
import { parsujRez, dniZeSlotami, etykieta, terazWarszawa } from "@/lib/leady/rezerwacje";
import { odpowiedzCzatu, type Wiadomosc } from "@/lib/leady/czat";
import { kryteria, bladKryteriow, pobierz as bzpPobierz, dopasuj as bzpDopasuj } from "@/lib/leady/bzp";
import { parsujWycene } from "@/lib/leady/wycena";
import { moderuj } from "@/lib/leady/moderacja";
import { oczysc as oczyscWidget, parsuj as parsujWidget, ocenaGoogle } from "@/lib/opinie-widget";
import { PRODUKTY, mailKarta, mailNps, mailRezerwacjaGosc, mailRezerwacjaKlient, mailOpinia, mailDoLeada, mailPowitalny, mailPrzeprosiny, mailBzp, wyslij } from "@/lib/leady/poczta";

export type Klient = {
  email: string; nazwa: string; produkty: string[]; subskrypcje: Record<string, string>;
  aktywny: boolean; ustawienia: Record<string, string>; wylaczono?: string; cookiesWylaczono?: string;
};
export type Meta = { ip: string; ua: string };
export type Tozsamosc = { dostawca: string; id: string; email: string; imie: string; zdjecie: string };
export type Zgloszenie = {
  pola: Record<string, string>; firma: Firma | null; ocena: Ocena | null; status: string;
  meta?: Meta; weryfikacja?: Tozsamosc & { powod: string };
};
type Oczekujace = { pola: Record<string, string>; meta: Meta; powod: string };
const WERYFIKACJA_MS = 2 * 3600 * 1000;

const db = dane("leady");
const LIMIT_DOBA = 100;
const LIMIT_CZAT = 300;
const POLA = ["imie", "email", "telefon", "firma", "nip", "wiadomosc"];
const AKTYWNE = new Set(["active", "trialing", "past_due"]);
const ZNACZNIK = "przyjete_lead";
const RETENCJA_DNI = 365;
const PO_REZYGNACJI_DNI = 30;
const tajny = (n: number) => randomBytes(n).toString("base64url");
const idBlokady = (token: string, ip: string) => `${token}_${ip.replace(/[^A-Za-z0-9.]/g, "-")}`;

export async function przyjmij(
  token: string,
  wej: Record<string, unknown>,
  meta: Meta = { ip: "", ua: "" },
): Promise<{ kod: number; blad?: string; id?: string; weryfikacja?: string }> {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny) return { kod: 404, blad: "Nieznany albo wyłączony formularz." };
  if ((await db.licz("zgloszenia", { klucz: token, od: new Date().toISOString().slice(0, 10) })) >= LIMIT_DOBA)
    return { kod: 429, blad: "Dzienny limit zgłoszeń wyczerpany." };
  const pola: Record<string, string> = {};
  for (const p of POLA) pola[p] = String(wej[p] ?? "").trim().slice(0, 1000);
  let n = 0;
  for (const [a, b] of Object.entries(wej)) {
    if (POLA.includes(a) || a === "token" || !["string", "number"].includes(typeof b) || n >= 8) continue;
    pola[a.slice(0, 40)] = String(b).slice(0, 500);
    n++;
  }
  if (!pola.email && !pola.telefon) return { kod: 400, blad: "Podaj e-mail albo telefon." };
  if (pola.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pola.email)) return { kod: 400, blad: "Adres e-mail wygląda na błędny." };
  if (meta.ip && (await db.pobierz("blokady_ip", idBlokady(token, meta.ip)))) return { kod: 202 };
  const m = await moderuj(pola);
  if (m.niezgodny) {
    const t = tajny(24);
    await db.dodaj("oczekujace", { id: t, klucz: token, dane: { pola, meta, powod: m.powod } satisfies Oczekujace });
    return { kod: 403, blad: "Aby wysłać, potwierdź tożsamość.", weryfikacja: `https://fluxlab.pl/api/lead-weryfikacja/${t}` };
  }
  const z: Zgloszenie = { pola, firma: null, ocena: null, status: "nowy", meta };
  return { kod: 202, id: await db.dodaj("zgloszenia", { klucz: token, dane: z }) };
}

export async function oczekujeWeryfikacji(t: string) {
  const o = await db.pobierz<Oczekujace>("oczekujace", t);
  return !!o && Date.now() - Date.parse(o.utworzono) < WERYFIKACJA_MS;
}

export async function zatwierdzTozsamosc(t: string, kto: Tozsamosc): Promise<{ token: string; id: string } | null> {
  const o = await db.pobierz<Oczekujace>("oczekujace", t);
  if (!o || !o.klucz || Date.now() - Date.parse(o.utworzono) >= WERYFIKACJA_MS) return null;
  const z: Zgloszenie = { pola: o.dane.pola, firma: null, ocena: null, status: "nowy", meta: o.dane.meta, weryfikacja: { ...kto, powod: o.dane.powod } };
  const id = await db.dodaj("zgloszenia", { klucz: o.klucz, dane: z });
  await db.usun("oczekujace", t);
  return { token: o.klucz, id };
}

export async function blokujIp(p: string, id: string, wlacz: boolean): Promise<{ kod: number; blad?: string }> {
  const [k] = await db.lista<Klient>("klienci", { klucz: p, limit: 1 });
  if (!k) return { kod: 404, blad: "Nie ma takiego panelu." };
  const z = await db.pobierz<Zgloszenie>("zgloszenia", id);
  const ip = z?.klucz === k.id ? z.dane.meta?.ip : "";
  if (!ip) return { kod: 400, blad: "To zgłoszenie nie ma zapisanego adresu IP." };
  if (wlacz) await db.ustaw("blokady_ip", idBlokady(k.id, ip), { klucz: k.id, dane: { ip, zgloszenie: id } });
  else await db.usun("blokady_ip", idBlokady(k.id, ip));
  return { kod: 200 };
}

export async function przetworz(token: string, id: string) {
  const k = (await db.pobierz<Klient>("klienci", token))!;
  const z = (await db.pobierz<Zgloszenie>("zgloszenia", id))!.dane;
  const p = new Set(k.dane.produkty);
  try {
    if (p.has("lead-nip") && z.pola.nip) z.firma = await daneFirmy(z.pola.nip);
    if (p.has("lead-ocena"))
      try {
        z.ocena = await ocenaLeada(z.pola, z.firma && !z.firma.blad ? z.firma : null);
      } catch (e) {
        console.error("ocena AI", e);
      }
    z.status = "przetworzony";
    await db.ustaw("zgloszenia", id, { klucz: token, dane: z });
    const u = k.dane.ustawienia;
    if (p.has("lead-odpowiedz") && z.pola.email && (u.oferta || u.kalendarz)) {
      const nazwa = (u.firma || k.dane.nazwa || "Fluxlab").replace(/["<>]/g, "");
      try {
        await wyslij({ do: z.pola.email, temat: `Dziękujemy za zgłoszenie: ${nazwa}`, html: mailDoLeada(u, k.dane.nazwa, z.pola), od: nazwa, replyTo: k.dane.email });
        z.status = "odpowiedziano";
        await db.ustaw("zgloszenia", id, { klucz: token, dane: z });
      } catch (e) {
        console.error("odpowiedź do leada", e);
      }
    }
    const nazwaFirmy = (z.firma && !z.firma.blad && z.firma.nazwa) || z.pola.firma || z.pola.imie || z.pola.email || "zgłoszenie";
    const panel = (await db.pobierz<Klient>("klienci", token))!.klucz!;
    await wyslij({ do: k.dane.email, temat: `${z.weryfikacja ? "Zgłoszenie oznaczone przez filtr, tożsamość potwierdzona" : "Nowy lead"}: ${nazwaFirmy}${z.ocena ? ` (${z.ocena.kategoria})` : ""}`, html: mailKarta(panel, z.pola, z.firma, z.ocena) });
  } catch (e) {
    console.error("przetworz", id, e);
    z.status = "błąd";
    await db.ustaw("zgloszenia", id, { klucz: token, dane: z }).catch(() => {});
  }
}

export async function ankietaInfo(token: string): Promise<{ firma: string } | null> {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-nps")) return null;
  return { firma: k.dane.ustawienia.firma ?? "" };
}

export async function odpowiedzNps(token: string, wej: Record<string, unknown>): Promise<{ kod: number; blad?: string }> {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-nps")) return { kod: 404, blad: "Nieznana albo wyłączona ankieta." };
  const ocena = Number(wej.ocena);
  if (!Number.isInteger(ocena) || ocena < 0 || ocena > 10) return { kod: 400, blad: "Wybierz ocenę od 0 do 10." };
  if ((await db.licz("ankiety", { klucz: token, od: new Date().toISOString().slice(0, 10) })) >= LIMIT_DOBA * 5)
    return { kod: 429, blad: "Dzienny limit odpowiedzi wyczerpany." };
  const komentarz = String(wej.komentarz ?? "").trim().slice(0, 1000);
  await db.dodaj("ankiety", { klucz: token, dane: { ocena, komentarz } });
  const panel = k.klucz!;
  await wyslij({ do: k.dane.email, temat: `Ankieta NPS: ocena ${ocena}${ocena <= 6 ? " (krytyk)" : ""}`, html: mailNps(panel, ocena, komentarz) }).catch((e) => console.error("mail NPS", e));
  return { kod: 202 };
}

async function wolneTerminy(k: Dok<Klient>) {
  const c = parsujRez(k.dane.ustawienia);
  if (!c || typeof c === "string") return null;
  const t = terazWarszawa();
  const zajete = new Set((await db.lista<{ slot: string }>("rezerwacje", { klucz: k.id, limit: 2000 })).map((r) => r.dane.slot));
  return dniZeSlotami(c, t).map((d) => ({ data: d.data, godziny: d.godziny.filter((g) => !zajete.has(`${d.data} ${g}`)) })).filter((d) => d.godziny.length);
}

export async function rezerwacjeInfo(token: string) {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-rezerwacje")) return null;
  const dni = await wolneTerminy(k);
  return dni ? { firma: k.dane.ustawienia.firma || k.dane.nazwa || "", dni } : null;
}

export async function zarezerwuj(token: string, wej: Record<string, unknown>): Promise<{ kod: number; blad?: string; termin?: string }> {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-rezerwacje")) return { kod: 404, blad: "Nieznany albo wyłączony kalendarz." };
  const imie = String(wej.imie ?? "").trim().slice(0, 120);
  const email = String(wej.email ?? "").trim().toLowerCase().slice(0, 200);
  const telefon = String(wej.telefon ?? "").trim().slice(0, 40);
  const uwagi = String(wej.uwagi ?? "").trim().slice(0, 500);
  if (!imie) return { kod: 400, blad: "Podaj imię." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { kod: 400, blad: "Podaj poprawny adres e-mail, na który wyślemy potwierdzenie." };
  const [data, godz] = String(wej.slot ?? "").split(" ");
  const wolne = await wolneTerminy(k);
  if (!wolne?.some((d) => d.data === data && d.godziny.includes(godz))) return { kod: 409, blad: "Ten termin jest już zajęty. Wybierz inny." };
  if ((await db.licz("rezerwacje", { klucz: k.id, od: new Date().toISOString().slice(0, 10) })) >= LIMIT_DOBA) return { kod: 429, blad: "Dzienny limit rezerwacji wyczerpany." };
  try {
    await db.dodaj("rezerwacje", { id: `${k.id}_${data}_${godz.replace(":", "")}`, klucz: k.id, dane: { slot: `${data} ${godz}`, imie, email, telefon, uwagi } });
  } catch (e) {
    if (String(e).includes("409")) return { kod: 409, blad: "Ten termin właśnie ktoś zarezerwował. Wybierz inny." };
    throw e;
  }
  const termin = etykieta(data, godz);
  const nazwa = (k.dane.ustawienia.firma || k.dane.nazwa || "Fluxlab").replace(/["<>]/g, "");
  await wyslij({ do: email, temat: `Rezerwacja potwierdzona: ${termin}`, html: mailRezerwacjaGosc(nazwa, imie, termin), od: nazwa, replyTo: k.dane.email }).catch((e) => console.error("mail rezerwacji", e));
  await wyslij({ do: k.dane.email, temat: `Nowa rezerwacja: ${termin}`, html: mailRezerwacjaKlient(token, termin, { imie, email, ...(telefon ? { telefon } : {}), ...(uwagi ? { uwagi } : {}) }) }).catch((e) => console.error("mail do klienta", e));
  return { kod: 202, termin };
}

export async function czatInfo(token: string) {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-czat")) return null;
  if (!(k.dane.ustawienia.wiedza ?? "").trim()) return null;
  return { firma: k.dane.ustawienia.firma || k.dane.nazwa || "" };
}

export async function czatOdpowiedz(token: string, historia: Wiadomosc[]): Promise<{ kod: number; blad?: string; odpowiedz?: string }> {
  const k = await db.pobierz<Klient>("klienci", token);
  const wiedza = (k?.dane.ustawienia.wiedza ?? "").trim();
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-czat") || !wiedza) return { kod: 404, blad: "Czat jest wyłączony." };
  if ((await db.licz("czat", { klucz: k.id, od: new Date().toISOString().slice(0, 10) })) >= LIMIT_CZAT) return { kod: 429, blad: "Dzienny limit pytań wyczerpany. Napisz do nas bezpośrednio." };
  await db.dodaj("czat", { klucz: k.id, dane: {} });
  try {
    return { kod: 200, odpowiedz: await odpowiedzCzatu(k.dane.ustawienia.firma || k.dane.nazwa || "", wiedza, historia) };
  } catch (e) {
    console.error("czat", e);
    return { kod: 502, blad: "Nie mogę teraz odpowiedzieć. Spróbuj za chwilę." };
  }
}

export async function kalkulatorInfo(token: string) {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-kalkulator")) return null;
  const poz = parsujWycene(k.dane.ustawienia.wycena ?? "");
  if (typeof poz === "string" || !poz.length) return null;
  return { firma: k.dane.ustawienia.firma || k.dane.nazwa || "", pozycje: poz };
}

export async function cookiesAktywne(token: string) {
  const k = await db.pobierz<Klient>("klienci", token);
  return !!k && k.dane.aktywny && k.dane.produkty.includes("lead-cookies");
}

export async function widgetOpiniiInfo(token: string) {
  const k = await db.pobierz<Klient>("klienci", token);
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-widget-opinii")) return null;
  const u = parsujWidget(k.dane.ustawienia.opinie_widget);
  if (!u) return null;
  return { u, google: await ocenaGoogle(u.googleId) };
}

export async function wyslijProsbeOpinia(p: string, wej: Record<string, unknown>): Promise<{ kod: number; blad?: string }> {
  const [k] = await db.lista<Klient>("klienci", { klucz: p, limit: 1 });
  if (!k || !k.dane.aktywny || !k.dane.produkty.includes("lead-opinia")) return { kod: 404, blad: "Nieznany albo wyłączony panel." };
  const link = k.dane.ustawienia.opinia;
  if (!link) return { kod: 400, blad: "Najpierw wklej link do opinii Google w ustawieniach panelu." };
  const email = String(wej.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { kod: 400, blad: "Adres e-mail wygląda na błędny." };
  const imie = String(wej.imie ?? "").trim().slice(0, 120);
  const wyslane = await db.lista<{ email: string; imie: string }>("opinie", { klucz: k.id, limit: 5000 });
  if (wyslane.some((o) => o.dane.email === email))
    return { kod: 409, blad: "Do tego adresu prośba już poszła, drugiej nie wysyłamy." };
  if ((await db.licz("opinie", { klucz: k.id, od: new Date().toISOString().slice(0, 10) })) >= LIMIT_DOBA)
    return { kod: 429, blad: "Dzienny limit próśb wyczerpany." };
  const nazwa = (k.dane.ustawienia.firma || k.dane.nazwa || "Fluxlab").replace(/["<>]/g, "");
  await wyslij({ do: email, temat: `Jak oceniasz współpracę z firmą ${nazwa}?`, html: mailOpinia(nazwa, imie, link), od: nazwa, replyTo: k.dane.email });
  await db.dodaj("opinie", { klucz: k.id, dane: { email, imie } });
  return { kod: 202 };
}

export type ZgodaCookies = { v: string; a: 0 | 1; m: 0 | 1; akcja: string; w: string; strona: string; host: string };
const AKCJE_COOKIES = new Set(["akceptuj", "odrzuc", "wybor"]);

export async function zapiszZgodeCookies(token: string, tekst: string, origin: string): Promise<{ kod: number }> {
  if (tekst.length > 1000 || !(await cookiesAktywne(token))) return { kod: 404 };
  let o: Record<string, unknown>;
  try {
    o = JSON.parse(tekst);
  } catch {
    return { kod: 400 };
  }
  const v = String(o.v ?? "");
  const akcja = String(o.akcja ?? "");
  if (!/^[a-f0-9]{16,32}$/.test(v) || !AKCJE_COOKIES.has(akcja) || ![0, 1].includes(Number(o.a)) || ![0, 1].includes(Number(o.m))) return { kod: 400 };
  if ((await db.licz("zgody_cookies", { klucz: token, od: new Date().toISOString().slice(0, 10) })) >= 50000) return { kod: 429 };
  let host = "";
  try {
    host = new URL(origin).host;
  } catch {}
  const dane_: ZgodaCookies = { v, a: Number(o.a) as 0 | 1, m: Number(o.m) as 0 | 1, akcja, w: String(o.w ?? "").slice(0, 8), strona: String(o.p ?? "").replace(/[?#].*$/, "").slice(0, 200), host: host.slice(0, 100) };
  await db.dodaj("zgody_cookies", { klucz: token, dane: dane_ });
  return { kod: 204 };
}

export async function zgodyCookiesPanel(p: string, limit: number) {
  const [k] = await db.lista<Klient>("klienci", { klucz: p, limit: 1 });
  if (!k || !k.dane.produkty.includes("lead-cookies")) return null;
  const wiersze = (await db.lista<ZgodaCookies>("zgody_cookies", { klucz: k.id, limit, kolejnosc: "desc" })).map((d) => ({ czas: d.utworzono, ...d.dane }));
  return { razem: await db.licz("zgody_cookies", { klucz: k.id }), wiersze };
}

export async function panel(p: string) {
  const [k] = await db.lista<Klient>("klienci", { klucz: p, limit: 1 });
  if (!k) return null;
  const leady = (await db.lista<Zgloszenie>("zgloszenia", { klucz: k.id, limit: 200 })).map((d) => ({ id: d.id, czas: d.utworzono, ...d.dane }));
  const ankiety = (await db.lista<{ ocena: number; komentarz: string }>("ankiety", { klucz: k.id, limit: 500 })).map((d) => ({ id: d.id, czas: d.utworzono, ...d.dane }));
  const opinie = (await db.lista<{ email: string; imie: string }>("opinie", { klucz: k.id, limit: 200 })).map((d) => ({ id: d.id, czas: d.utworzono, ...d.dane }));
  const rezerwacje = (await db.lista<{ slot: string; imie: string; email: string; telefon: string; uwagi: string }>("rezerwacje", { klucz: k.id, limit: 300 }))
    .map((d) => ({ id: d.id, ...d.dane }))
    .sort((a, b) => a.slot.localeCompare(b.slot))
    .filter((r) => r.slot >= terazWarszawa().data);
  const bzp = (await db.lista<{ nr: string; tytul: string; org: string; miasto: string; termin: string; url: string }>("bzp", { klucz: k.id, limit: 50, kolejnosc: "desc" })).map((d) => d.dane);
  const zgody = k.dane.produkty.includes("lead-cookies") ? await zgodyCookiesPanel(p, 20) : null;
  const blokady = (await db.lista<{ ip: string }>("blokady_ip", { klucz: k.id, limit: 500 })).map((d) => d.dane.ip);
  return { token: k.id, aktywny: k.dane.aktywny, produkty: k.dane.produkty, ustawienia: k.dane.ustawienia, leady, ankiety, opinie, rezerwacje, bzp, zgody, blokady };
}

export async function zapiszUstawienia(p: string, wej: Record<string, unknown>): Promise<{ kod: number; blad?: string }> {
  const [k] = await db.lista<Klient>("klienci", { klucz: p, limit: 1 });
  if (!k) return { kod: 404, blad: "Nie ma takiego panelu." };
  const u: Record<string, string> = {};
  for (const [a, m] of [["firma", 120], ["oferta", 2000], ["kalendarz", 300], ["opinia", 500], ["wycena", 2000], ["wiedza", 6000], ["bzp_slowa", 400], ["bzp_cpv", 200], ["bzp_woj", 4], ["rez_dni", 7], ["rez_od", 5], ["rez_do", 5], ["rez_min", 3], ["opinie_widget", 60000]] as const) u[a] = String(wej[a] ?? "").trim().slice(0, m);
  if (u.kalendarz && !u.kalendarz.startsWith("https://")) return { kod: 400, blad: "Link do kalendarza musi zaczynać się od https://." };
  if (u.opinia && !u.opinia.startsWith("https://")) return { kod: 400, blad: "Link do opinii musi zaczynać się od https://." };
  const rez = parsujRez(u);
  if (typeof rez === "string") return { kod: 400, blad: rez };
  const poz = parsujWycene(u.wycena);
  if (typeof poz === "string") return { kod: 400, blad: poz };
  if (u.opinie_widget)
    try {
      u.opinie_widget = JSON.stringify(oczyscWidget(JSON.parse(u.opinie_widget)));
    } catch {
      return { kod: 400, blad: "Ustawienia widgetu opinii są uszkodzone. Odśwież panel i spróbuj ponownie." };
    }
  const bzpBlad = bladKryteriow(u);
  if (bzpBlad) return { kod: 400, blad: bzpBlad };
  const bylo = JSON.stringify(kryteria(k.dane.ustawienia));
  await db.zmien("klienci", k.id, { dane: { ustawienia: u } });
  if (k.dane.aktywny && k.dane.produkty.includes("lead-bzp") && kryteria(u) && JSON.stringify(kryteria(u)) !== bylo)
    try {
      await bzpPrzebieg({ ...k, dane: { ...k.dane, ustawienia: u } }, new Date(Date.now() - BZP_WSTECZ_DNI * 86400000).toISOString(), true);
    } catch (e) {
      console.error("bzp pierwszy przebieg", k.id, e);
      return { kod: 502, blad: "Ustawienia zapisane, ale rejestr BZP nie odpowiada. Pierwszy mail dostaniesz jutro rano." };
    }
  return { kod: 200 };
}

const BZP_WSTECZ_DNI = 2;
const idOgl = (nr: string) => nr.replace(/[^A-Za-z0-9]+/g, "_");

async function bzpPrzebieg(k: Dok<Klient>, odIso: string, pierwszy: boolean): Promise<number> {
  const kr = kryteria(k.dane.ustawienia);
  if (!kr) return 0;
  const start = new Date().toISOString();
  const trafione = bzpDopasuj(await bzpPobierz(odIso), kr);
  await db.ustaw("bzp_stan", k.id, { klucz: k.id, dane: { kursor: start, dzien: terazWarszawa().data } });
  for (const o of trafione.slice(0, 100)) await db.ustaw("bzp", `${k.id}_${idOgl(o.nr)}`, { klucz: k.id, dane: o });
  if (trafione.length || pierwszy)
    await wyslij({ do: k.dane.email, temat: trafione.length ? `Zamówienia publiczne: ${trafione.length} nowych ogłoszeń` : "Zamówienia publiczne: kryteria zapisane", html: mailBzp(trafione, pierwszy, k.klucz ?? "", BZP_WSTECZ_DNI), kopia: pierwszy });
  return trafione.length;
}

export async function bzpCodziennie() {
  const raport: string[] = [];
  const t = terazWarszawa();
  if (t.min < 7 * 60) return raport;
  for (const k of await db.lista<Klient>("klienci", { limit: 1000 })) {
    if (!k.dane.aktywny || !k.dane.produkty.includes("lead-bzp") || !kryteria(k.dane.ustawienia)) continue;
    const stan = await db.pobierz<{ kursor: string; dzien: string }>("bzp_stan", k.id);
    if (stan?.dane.dzien === t.data) continue;
    try {
      raport.push(`${k.dane.email}: bzp ${await bzpPrzebieg(k, stan?.dane.kursor ?? new Date(Date.now() - BZP_WSTECZ_DNI * 86400000).toISOString(), false)}`);
    } catch (e) {
      console.error("bzp", k.id, e);
    }
  }
  return raport;
}

async function anulujIZwroc(s: { id: string; subscription?: string; invoice?: string }) {
  if (s.subscription)
    await fetch(`https://api.stripe.com/v1/subscriptions/${s.subscription}`, { method: "DELETE", headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` } });
  if (!s.invoice) return;
  const inv = await stripe(`invoices/${s.invoice}`);
  const pi = inv.payment_intent ?? (await stripe(`invoice_payments?invoice=${s.invoice}`)).data?.[0]?.payment?.payment_intent;
  if (pi) await stripe("refunds", new URLSearchParams({ payment_intent: pi }));
}

async function realizuj(s: any, ids: string[]) {
  const email = String(s.customer_details?.email ?? "").trim().toLowerCase();
  if (!email) throw new Error("brak adresu e-mail w zamówieniu");
  const sub = s.subscription ?? s.id;
  const wpis = await db.pobierz<{ token: string }>("indeks", email);
  let token: string, panelId: string, nowy = !wpis;
  if (!wpis) {
    token = tajny(18);
    panelId = tajny(24);
    await db.dodaj("klienci", {
      id: token, klucz: panelId,
      dane: { email, nazwa: s.customer_details?.name ?? "", produkty: ids, subskrypcje: Object.fromEntries(ids.map((p) => [p, sub])), aktywny: true, ustawienia: {} } satisfies Klient,
    });
    await db.ustaw("indeks", email, { dane: { token } });
  } else {
    token = wpis.dane.token;
    const k = (await db.pobierz<Klient>("klienci", token))!;
    panelId = k.klucz!;
    await db.ustaw("klienci", token, {
      klucz: panelId,
      dane: { ...k.dane, produkty: [...new Set([...k.dane.produkty, ...ids])].sort(), subskrypcje: { ...k.dane.subskrypcje, ...Object.fromEntries(ids.map((p) => [p, sub])) }, aktywny: true, wylaczono: undefined },
    });
  }
  await wyslij({ do: email, temat: "Twoja usługa leadowa Fluxlab już działa", html: mailPowitalny(token, panelId, ids, nowy), kopia: true });
  await stripe(`checkout/sessions/${s.id}`, new URLSearchParams({ [`metadata[${ZNACZNIK}]`]: new Date().toISOString() }));
  return `${email}: ${ids.join(",")}`;
}

export async function nowe() {
  const raport: string[] = [];
  const od = Math.floor(Date.now() / 1000) - 30 * 86400;
  const lista = await stripe(`checkout/sessions?status=complete&limit=100&created[gte]=${od}`);
  for (const s of lista.data) {
    const ids = String(s.metadata?.produkt ?? "").split(",").map((x: string) => x.trim()).filter((x: string) => x in PRODUKTY);
    if (!ids.length || s.metadata?.[ZNACZNIK] || s.payment_status === "unpaid") continue;
    try {
      raport.push(await realizuj(s, ids));
    } catch (e) {
      console.error("realizacja", s.id, e);
      const email = s.customer_details?.email;
      try {
        await anulujIZwroc(s);
        if (email) await wyslij({ do: email, temat: "Przepraszamy: nie uruchomiliśmy usługi, pieniądze wracają", html: mailPrzeprosiny() });
        await stripe(`checkout/sessions/${s.id}`, new URLSearchParams({ [`metadata[${ZNACZNIK}]`]: `blad ${new Date().toISOString()}` }));
      } catch (e2) {
        console.error("zwrot", s.id, e2);
      }
      raport.push(`BŁĄD ${s.id}: ${(e as Error).message}`);
    }
  }
  return raport;
}

export async function sprzatanie() {
  const raport: string[] = [];
  const teraz = Date.now();
  for (const k of await db.lista<Klient>("klienci", { limit: 1000 })) {
    const d = k.dane;
    if (d.aktywny) {
      const zostaja: Record<string, string> = {};
      for (const [p, sub] of Object.entries(d.subskrypcje)) {
        let akt = true;
        try {
          akt = AKTYWNE.has((await stripe(`subscriptions/${sub}`)).status);
        } catch {
          /* błąd Stripe: zostaw produkt włączony */
        }
        if (akt) zostaja[p] = sub;
      }
      if (Object.keys(zostaja).length !== Object.keys(d.subskrypcje).length) {
        const wylaczone = Object.keys(d.subskrypcje).filter((p) => !(p in zostaja));
        const cookiesWylaczono = wylaczone.includes("lead-cookies") ? new Date().toISOString() : d.cookiesWylaczono;
        await db.ustaw("klienci", k.id, { klucz: k.klucz ?? undefined, dane: { ...d, produkty: Object.keys(zostaja), subskrypcje: zostaja, aktywny: Object.keys(zostaja).length > 0, wylaczono: Object.keys(zostaja).length ? undefined : new Date().toISOString(), cookiesWylaczono } });
        raport.push(`${d.email}: wyłączono ${wylaczone.join(",")}`);
      }
      if (d.cookiesWylaczono && !d.produkty.includes("lead-cookies") && teraz - Date.parse(d.cookiesWylaczono) > PO_REZYGNACJI_DNI * 86400000) {
        await db.usunKlucz(k.id, "zgody_cookies");
      await db.usunKlucz(k.id, "blokady_ip");
        await db.ustaw("klienci", k.id, { klucz: k.klucz ?? undefined, dane: { ...d, cookiesWylaczono: undefined } });
        raport.push(`${d.email}: usunięto archiwum zgód cookies po rezygnacji`);
      }
    } else if (d.wylaczono && teraz - Date.parse(d.wylaczono) > PO_REZYGNACJI_DNI * 86400000) {
      await db.usunKlucz(k.id, "zgloszenia");
      await db.usunKlucz(k.id, "ankiety");
      await db.usunKlucz(k.id, "opinie");
      await db.usunKlucz(k.id, "rezerwacje");
      await db.usunKlucz(k.id, "czat");
      await db.usunKlucz(k.id, "bzp");
      await db.usunKlucz(k.id, "bzp_stan");
      await db.usunKlucz(k.id, "zgody_cookies");
      await db.usun("klienci", k.id);
      await db.usun("indeks", d.email);
      raport.push(`${d.email}: usunięto dane po rezygnacji`);
    }
  }
  await db.usunPrzed("zgloszenia", new Date(teraz - RETENCJA_DNI * 86400000).toISOString());
  await db.usunPrzed("rezerwacje", new Date(teraz - RETENCJA_DNI * 86400000).toISOString());
  await db.usunPrzed("czat", new Date(teraz - 30 * 86400000).toISOString());
  await db.usunPrzed("oczekujace", new Date(teraz - 86400000).toISOString());
  await db.usunPrzed("zgody_cookies", new Date(teraz - 3 * 365 * 86400000).toISOString());
  await db.usunPrzed("bzp", new Date(teraz - 60 * 86400000).toISOString());
  await db.usunPrzed("opinie", new Date(teraz - RETENCJA_DNI * 86400000).toISOString());
  await db.usunPrzed("ankiety", new Date(teraz - RETENCJA_DNI * 86400000).toISOString());
  return raport;
}
