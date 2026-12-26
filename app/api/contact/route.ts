import { timingSafeEqual } from "node:crypto";
import { Resend } from "resend";
import { powodZBody, skadZBody } from "@/lib/skad";
import nodemailer from "nodemailer";
import { after, NextResponse } from "next/server";
import { ladunekZgloszenia, wyslijZgloszenie } from "@/lib/zgloszenie-kolektor";

// Klient tworzony dopiero przy pierwszym zgloszeniu, a nie przy wczytaniu
// modulu. Inaczej `next build` bez ustawionego klucza wywala sie na etapie
// zbierania danych o trasie i wyglada jak zepsuta galaz, choc na produkcji
// klucz jest ustawiony i wszystko dziala.
let klientResend: Resend | null = null;
function resendKlient(): Resend {
  if (!klientResend) klientResend = new Resend(process.env.RESEND_API_KEY);
  return klientResend;
}

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_COMPANY = 200;
const MAX_EMAIL = 320;
const MAX_VALUE = 200;
const MAX_MESSAGE = 5000;
const MAX_UTM = 200;

function str(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, max);
}

import { akapityPotwierdzenia, esc, potwierdzenieHtml, zdanieKontaktu } from "@/lib/mailPotwierdzenia";
import { terminWolny } from "@/lib/terminy";
import { PROBLEM_TYPE_LABELS, PROBLEM_SCALE_LABELS } from "@/lib/form-options";

const CONTACT_PREF_LABELS: Record<string, string> = {
  email: "E-mail",
  phone: "Telefon",
  meet: "Google Meet",
};

// Domena fluxlab.pl jest w Resend zweryfikowana (status verified, sending
// enabled), wiec wysylka idzie z wlasnego adresu i dociera do KAZDEGO
// odbiorcy. Wczesniejszy domyslny nadawca z piaskownicy pozwalal pisac
// wylacznie do wlasciciela konta, przez co realny klient nie dostawal
// potwierdzenia. Zmienne srodowiskowe nadal nadpisuja te wartosci.
const DO_PAWLA = "iwanekpawel55@gmail.com";
const KOPIA_DO = process.env.AUDYT_KOPIA_DO ?? "skiwojtner@gmail.com";

const SKRZYNKA_TESTOWA = "kontakt@fluxlab.com.pl";

const FROM_FORMULARZ =
  process.env.RESEND_FROM_FORMULARZ ?? "Formularz Fluxlab <formularz@fluxlab.pl>";
// Sciezka awaryjna. Piaskownica Resend wysyla wylacznie do wlasciciela konta,
// wiec potwierdzenie do prawdziwego klienta nie dociera (zweryfikowane na
// produkcji 19.09.2026: zgloszenie z obcego adresu dostalo alert ODPISZ
// RECZNIE zamiast potwierdzenia). Gdy ustawione sa dane SMTP, potwierdzenie
// idzie nimi i problem znika bez czekania na weryfikacje domeny.
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const SMTP_FROM = process.env.SMTP_FROM ?? SMTP_USER;

async function wyslijPrzezSmtp(
  to: string,
  subject: string,
  text: string,
  html: string,
  replyTo?: string,
) {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Brak konfiguracji SMTP");
  }
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transport.sendMail({ from: SMTP_FROM, to, subject, text, html, replyTo });
}

const POTWIERDZENIE_EN = `Hello,

thank you, we have your request. We will reply to this email with scope, price and timeline. We answer every day between 11:00 and 24:00 Warsaw time.

If you want to add anything, simply reply to this message.

Paweł Iwanek
FluxLab, https://fluxlab.pl/en/n8n-automation
`;

const POLECENIE = "polecenie_crm_posrednik";

const FROM_PAWEL =
  process.env.RESEND_FROM_PAWEL ?? "Paweł, Fluxlab <pawel@fluxlab.pl>";

function potwierdzenie(pref: string, termin: string, telefon: string, polecenie: boolean, krotki = false) {
  const kontakt = zdanieKontaktu(pref, termin, telefon);
  return `Cześć,

${akapityPotwierdzenia(polecenie, krotki).join("\n\n")}

${kontakt}

Paweł
Fluxlab, automatyzacja leadów, CRM i raportowania dla firm B2B
fluxlab.pl
Filmy: https://www.youtube.com/channel/UC2SCC43QCFkncFMNK1AxXfA
`;
}

// Link "dodaj do Kalendarza Google" na 30 minut od terminu (czas warszawski),
// z klientem jako gościem. Meet dokłada się przyciskiem w oknie wydarzenia.
function linkKalendarza(termin: string, email: string, company: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/.exec(termin);
  if (!m) return "";
  const [, r, mi, d, g, mn] = m;
  const start = `${r}${mi}${d}T${g}${mn}00`;
  const koniecMin = Number(g) * 60 + Number(mn) + 30;
  const koniec = `${r}${mi}${d}T${String(Math.floor(koniecMin / 60)).padStart(2, "0")}${String(koniecMin % 60).padStart(2, "0")}00`;
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `FluxLab: rozmowa${company ? ` z ${company}` : ""}`,
    dates: `${start}/${koniec}`,
    ctz: "Europe/Warsaw",
    add: email,
    details: "Rozmowa o zgłoszeniu z formularza fluxlab.pl",
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (hits.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, hits);
    return true;
  }
  hits.push(now);
  requestLog.set(ip, hits);
  return false;
}

function originDozwolony(origin: string): boolean {
  return (
    origin === "https://fluxlab.pl" ||
    origin === "https://www.fluxlab.pl" ||
    /^http:\/\/localhost(:\d+)?$/.test(origin)
  );
}

/** Cichy test: nagłówek z sekretem z env. Kolektor dostaje X-Cichy-Test
 *  i FluxCRM zapisuje lead od razu jako testowy, a żaden mail nie wychodzi. */
function cichyTest(req: Request): boolean {
  const sekret = process.env.CICHY_TEST_SEKRET ?? "";
  const podany = req.headers.get("x-cichy-test") ?? "";
  if (sekret.length < 32) return false;
  const a = Buffer.from(podany);
  const b = Buffer.from(sekret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && !originDozwolony(origin)) {
    return NextResponse.json({ error: "Niedozwolone źródło żądania." }, { status: 403 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Za dużo zapytań, odczekaj chwilę i spróbuj ponownie." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot, dla botów udajemy sukces.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = str(body.email, MAX_EMAIL);
  const company = str(body.company, MAX_COMPANY);
  const imie = str(body.imie, 100);
  const problemType = str(body.problemType, MAX_VALUE);
  const problemScale = str(body.problemScale, MAX_VALUE);
  const message = str(body.message, MAX_MESSAGE);
  const skad = skadZBody(str(body.skad, 80));
  const powod = powodZBody(str(body.powod, 40));
  const contactPref = str(body.contactPref, MAX_VALUE) || "email";
  const telefon = str(body.phone, 40);
  const termin = str(body.termin, 20);

  // Telefon zamiast e-maila wystarcza (formularz „telefon albo e-mail”).
  const telefonWystarcza = telefon.replace(/\D/g, "").length >= 9;
  if ((!email && !telefonWystarcza) || !problemType || !problemScale) {
    return NextResponse.json(
      { error: "Wypełnij wymagane pola." },
      { status: 400 },
    );
  }
  if (email && !EMAIL_RX.test(email)) {
    return NextResponse.json(
      { error: "Nieprawidłowy adres e-mail." },
      { status: 400 },
    );
  }

  if (contactPref === "meet" && !(await terminWolny(termin))) {
    return NextResponse.json(
      { error: "Ten termin właśnie się zajął. Wybierz inną godzinę." },
      { status: 409 },
    );
  }

  const utm = {
    utm_source: str(body.utm_source, MAX_UTM),
    utm_medium: str(body.utm_medium, MAX_UTM),
    utm_campaign: str(body.utm_campaign, MAX_UTM),
    utm_term: str(body.utm_term, MAX_UTM),
    utm_content: str(body.utm_content, MAX_UTM),
    landing_page: str(body.landing_page, MAX_UTM),
    referrer: str(body.referrer, MAX_UTM),
    gclid: str(body.gclid, 300),
    gbraid: str(body.gbraid, 300),
    wbraid: str(body.wbraid, 300),
    fbclid: str(body.fbclid, 500),
    fbc: str(body.fbc, 600),
    fbp: str(body.fbp, 200),
  };
  if (!utm.utm_source) {
    const ciastko = /(?:^|;\s*)fl_zrodlo=([^;]+)/.exec(
      req.headers.get("cookie") ?? "",
    );
    try {
      const z = ciastko ? JSON.parse(decodeURIComponent(ciastko[1])) : null;
      if (z) {
        utm.utm_source = str(z.utm_source, MAX_UTM);
        utm.utm_medium = str(z.utm_medium, MAX_UTM);
        utm.utm_campaign = str(z.utm_campaign, MAX_UTM);
        utm.landing_page = utm.landing_page || str(z.landing_page, MAX_UTM);
      }
    } catch {
      /* uszkodzone ciasteczko: zgloszenie bez atrybucji */
    }
  }

  let stronaFormularza = "";
  try {
    const ref = req.headers.get("referer");
    if (ref) stronaFormularza = new URL(ref).pathname.slice(0, 120);
  } catch {
    /* brak lub zly Referer: zgloszenie bez strony formularza */
  }

  // Rekord w kolektorze powstaje w chwili zdarzenia, przed mailem. Awaria
  // kolektora nie blokuje maila (blad tylko w konsoli), a awaria maila nie
  // kasuje rekordu.
  const cichy = cichyTest(req);
  const zapisane = await wyslijZgloszenie(
    ladunekZgloszenia({
      // Kolektor wymaga adresu: przy samym telefonie zapisujemy adres
      // zastępczy, a numer jest w opisie.
      email: cichy
        ? "cichy-test@fluxlab.pl"
        : email || `telefon-${telefon.replace(/\D/g, "")}@brak-emaila.invalid`,
      imie,
      firma: cichy ? `TEST ${company}`.trim() : company,
      rodzaj_problemu: problemType,
      skala: problemScale,
      preferowany_kontakt: contactPref,
      opis: [
        telefon && `Telefon: ${telefon}`,
        termin && `Termin Meet: ${termin}`,
        skad && `Skąd o nas wie: ${skad}`,
        powod && `Powód kontaktu teraz: ${powod}`,
        stronaFormularza && `Formularz na stronie: ${stronaFormularza}`,
        message,
      ]
        .filter(Boolean)
        .join("\n"),
      ...utm,
    }),
    cichy,
  );

  // x-cichy-awaria: cichy test, w którym Resend odrzuca powiadomienie.
  const awariaTestowa = cichy && req.headers.get("x-cichy-awaria") === "1";
  // Nagłówek x-cichy-maile: cichy test z mailami, które idą tylko do nas.
  if (cichy && req.headers.get("x-cichy-maile") !== "1")
    return NextResponse.json({ ok: zapisane, test: true });

  const polecenie = problemType === POLECENIE;
  const problemTypeLabel = polecenie
    ? "Polecenie klienta, CRM dla pośredników"
    : (PROBLEM_TYPE_LABELS[problemType] ?? problemType);
  const problemScaleLabel = PROBLEM_SCALE_LABELS[problemScale] ?? problemScale;
  const contactPrefLabel = CONTACT_PREF_LABELS[contactPref] ?? contactPref;

  const utmLines = Object.entries(utm)
    .filter(([, v]) => v.length > 0)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const zReklamyGoogle =
    Boolean(utm.gclid || utm.gbraid || utm.wbraid) ||
    (/google/i.test(utm.utm_source) && /cpc|ppc|paid/i.test(utm.utm_medium));
  const KAMPANIE: Record<string, string> = {
    "24471841621": "e-Doręczenia",
    "24456876167": "n8n i procesy",
  };
  let zrodlo = "brak danych (wejście bezpośrednie albo bez zgody na pomiar)";
  if (zReklamyGoogle) {
    zrodlo = [
      "REKLAMA GOOGLE",
      utm.utm_campaign &&
        `kampania ${KAMPANIE[utm.utm_campaign] ? `${KAMPANIE[utm.utm_campaign]} (${utm.utm_campaign})` : utm.utm_campaign}`,
      utm.utm_term && `fraza „${utm.utm_term}”`,
    ]
      .filter(Boolean)
      .join(", ");
  } else if (utm.utm_source) {
    zrodlo = [
      `${utm.utm_source}${utm.utm_medium ? ` / ${utm.utm_medium}` : ""}`,
      utm.utm_campaign && `kampania ${utm.utm_campaign}`,
    ]
      .filter(Boolean)
      .join(", ");
  } else if (utm.referrer) {
    try {
      zrodlo = `link z ${new URL(utm.referrer).hostname}`;
    } catch {
      zrodlo = `link z ${utm.referrer}`;
    }
  }
  const wejscie = [
    utm.landing_page && `wejście ${utm.landing_page}`,
    stronaFormularza && `formularz na ${stronaFormularza}`,
  ]
    .filter(Boolean)
    .join(", ");

  const text = [
    `Źródło: ${zrodlo}`,
    wejscie ? `Ścieżka: ${wejscie}` : "",
    "",
    `Imię: ${imie || "-"}`,
    `E-mail: ${email || "-"}`,
    `Firma: ${company || "-"}`,
    `Co chce usprawnić: ${problemTypeLabel}`,
    `Skala: ${problemScaleLabel}`,
    `Preferowany kontakt: ${contactPrefLabel}`,
    `Skąd o nas wie: ${skad || "-"}`,
    `Powód kontaktu teraz: ${powod || "-"}`,
    telefon ? `Telefon: ${telefon}` : "",
    termin ? `Termin Meet: ${termin}` : "",
    termin ? `Dodaj do kalendarza: ${linkKalendarza(termin, email, company)}` : "",
    "",
    "Opis:",
    message || "(brak)",
    "",
    utmLines ? `--- Atrybucja ---\n${utmLines}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const subjectCompany = company ? ` (${company})` : "";
  // Zgłoszenie testowe (cichy test albo adres z +test w domenie fluxlab.pl)
  // idzie tylko na skrzynkę techniczną, nie do Pawła ani Wojtka.
  const testowe = cichy || /\+test@fluxlab\.pl$/i.test(email);

  const wyslijMaile = async (): Promise<boolean> => {
    const temat = `${
        contactPref === "meet" && termin
          ? `MEET ${termin}: `
          : contactPref === "phone" && telefon
            ? `ZADZWOŃ ${telefon}: `
            : ""
      }${zReklamyGoogle ? "[Reklama Google] " : ""}${polecenie ? "Nowe polecenie" : "Nowa diagnoza"}: ${problemTypeLabel}${subjectCompany}`;
    const odbiorcy = testowe ? [SKRZYNKA_TESTOWA] : [DO_PAWLA, KOPIA_DO];
    // Powiadomienie do nas ma dwie drogi: Resend, a po błędzie własny SMTP.
    // (SMTP_HOST, SMTP_USER i SMTP_PASS w Vercelu od 26.12.2026).
    // Potwierdzenie do klienta od wyniku nie zależy, bo zgłoszenie jest zapisane.
    let powiadomienie = true;
    try {
      const { error } = await resendKlient().emails.send({
        from: awariaTestowa ? "zly-nadawca" : FROM_FORMULARZ,
        to: odbiorcy,
        ...(email ? { replyTo: email } : {}),
        subject: temat,
        text,
      });
      if (error) throw error;
    } catch (e) {
      console.error("[contact] powiadomienie przez Resend nie przeszlo:", e);
      try {
        await wyslijPrzezSmtp(
          odbiorcy.join(", "),
          temat,
          text,
          `<pre style="font-family:inherit;white-space:pre-wrap">${esc(text)}</pre>`,
          email || undefined,
        );
      } catch (e2) {
        powiadomienie = false;
        console.error("[contact] powiadomienie przez SMTP tez nie przeszlo:", e2);
      }
    }
    if (!powiadomienie && !zapisane) return false;

    // Klient podał sam telefon: nie ma dokąd wysłać potwierdzenia.
    if (!email) return true;

    // Auto-potwierdzenie do klienta. Nie blokuje sukcesu zgloszenia, ale gdy sie
    // nie uda (np. nadawca z piaskownicy Resend moze pisac tylko do wlasciciela
    // konta), leci alert do Pawla, zeby odpisal recznie. Bez tego lead wyglada
    // dla klienta jak wrzucony w prozne.
    const en = body.jezyk === "en";
    const tematPotwierdzenia = en
      ? "We received your request, FluxLab"
      : "Dostaliśmy zgłoszenie, Fluxlab";
    const tekstPotwierdzenia = en
      ? POTWIERDZENIE_EN
      : potwierdzenie(contactPref, termin, telefon, polecenie, body.krotki === true);
    const htmlPotwierdzenia = en
      ? POTWIERDZENIE_EN.trim()
          .split("\n\n")
          .map((a) => `<p>${a.replace(/\n/g, "<br>")}</p>`)
          .join("")
      : potwierdzenieHtml(
      contactPref,
      termin,
      telefon,
      termin ? linkKalendarza(termin, email, company) : "",
      polecenie,
      body.krotki === true,
    );
    try {
      const { error: replyError } = await resendKlient().emails.send({
        from: FROM_PAWEL,
        to: email,
        subject: tematPotwierdzenia,
        text: tekstPotwierdzenia,
        html: htmlPotwierdzenia,
      });

      if (replyError) {
        throw replyError;
      }
    } catch (e) {
      console.error("[contact] auto-reply przez Resend nie przeszedl do", email, "-", e);

      // Druga proba: wlasny serwer pocztowy. Jesli sie uda, klient dostaje
      // potwierdzenie i alert jest niepotrzebny.
      try {
        await wyslijPrzezSmtp(
          email,
          tematPotwierdzenia,
          tekstPotwierdzenia,
          htmlPotwierdzenia,
        );
        return true;
      } catch (e2) {
        console.error("[contact] auto-reply przez SMTP tez nie przeszedl -", e2);
      }


      // Alert do siebie. Ten adres zawsze dziala, bo jest wlascicielem konta.
      if (!testowe) await resendKlient().emails
        .send({
          from: FROM_FORMULARZ,
          to: DO_PAWLA,
          replyTo: email,
          subject: `ODPISZ RĘCZNIE: klient nie dostał potwierdzenia (${email})`,
          text: `Zgłoszenie z formularza dotarło, ale automatyczne potwierdzenie do klienta NIE zostało wysłane.

Klient: ${email}
Temat zgłoszenia: ${problemTypeLabel}${subjectCompany}

Z jego perspektywy wysłał formularz i nie dostał żadnej odpowiedzi, więc odpisz mu ręcznie, najlepiej od razu. Wystarczy odpowiedzieć na tego maila, bo adres zwrotny jest ustawiony na klienta.

Przyczyna techniczna: ${e instanceof Error ? e.message : String(e)}

Trwałe rozwiązanie: zweryfikować domenę fluxlab.pl w Resend i ustawić RESEND_FROM_FORMULARZ oraz RESEND_FROM_PAWEL w zmiennych środowiskowych, żeby maile wychodziły z adresu w tej domenie zamiast z piaskownicy.
`,
        })
        .catch((alertError) =>
          console.error(
            "[contact] alert o nieudanym potwierdzeniu tez padl:",
            alertError,
          ),
        );
    }
    return true;
  };

  // Zgłoszenie jest już w kolektorze i CRM: klient dostaje potwierdzenie od
  // razu, a maile idą w tle. Wcześniej czekał na dwie wysyłki, a błąd maila
  // pokazywał mu porażkę mimo zapisanego zgłoszenia.
  if (zapisane) {
    after(() =>
      wyslijMaile().catch((e) => console.error("[contact] maile:", e)),
    );
    return NextResponse.json({ ok: true });
  }

  if (!(await wyslijMaile().catch(() => false))) {
    return NextResponse.json(
      { error: "Nie udało się wysłać wiadomości." },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}
