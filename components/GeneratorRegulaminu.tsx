"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";

type Uwaga = {
  ton: "zle" | "uwaga" | "ok";
  t: string;
  cta?: "naprawa" | "sklep";
};
type Skan = {
  domena: string;
  https: boolean;
  regulamin: string | null;
  uwagi: Uwaga[];
  platnosci: string[];
  dostawy: string[];
  email: string;
  nip: string;
};

const PLATNOSCI: { id: string; n: string; opis: string }[] = [
  {
    id: "p24",
    n: "Przelewy24",
    opis: "szybki przelew i karta przez Przelewy24 (PayPro S.A., Poznań)",
  },
  {
    id: "payu",
    n: "PayU",
    opis: "szybki przelew i karta przez PayU (PayU S.A., Poznań)",
  },
  {
    id: "tpay",
    n: "Tpay",
    opis: "szybki przelew i karta przez Tpay (Krajowy Integrator Płatności S.A., Poznań)",
  },
  {
    id: "stripe",
    n: "Stripe",
    opis: "karta płatnicza przez Stripe (Stripe Payments Europe Ltd., Irlandia)",
  },
  { id: "blik", n: "BLIK", opis: "BLIK" },
  {
    id: "paypal",
    n: "PayPal",
    opis: "PayPal (PayPal (Europe) S.à r.l. et Cie, S.C.A., Luksemburg)",
  },
  {
    id: "przelew",
    n: "Przelew tradycyjny",
    opis: "przelew tradycyjny na rachunek Sprzedawcy",
  },
  {
    id: "pobranie",
    n: "Za pobraniem",
    opis: "płatność przy odbiorze przesyłki (za pobraniem)",
  },
];

const DOSTAWY: { id: string; n: string; opis: string }[] = [
  { id: "inpost", n: "Paczkomat InPost", opis: "Paczkomat InPost" },
  { id: "kurier", n: "Kurier", opis: "przesyłka kurierska" },
  { id: "dpd", n: "DPD", opis: "kurier DPD" },
  { id: "dhl", n: "DHL", opis: "kurier DHL" },
  { id: "orlen", n: "ORLEN Paczka", opis: "ORLEN Paczka" },
  { id: "poczta", n: "Poczta Polska", opis: "Poczta Polska" },
  {
    id: "odbior",
    n: "Odbiór osobisty",
    opis: "odbiór osobisty w siedzibie Sprzedawcy",
  },
];

const ASORTYMENT = [
  { id: "towary", n: "Towary fizyczne" },
  { id: "cyfrowe", n: "E-booki, kursy, pliki" },
  { id: "uslugi", n: "Usługi" },
  { id: "naZamowienie", n: "Rzeczy na zamówienie klienta" },
  { id: "zywnosc", n: "Żywność, kosmetyki" },
];

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const luka = (opis: string) => `<mark>[${esc(opis)}]</mark>`;
const wart = (v: string, opis: string) =>
  v.trim() ? esc(v.trim()) : luka(opis);

function dzis() {
  return new Date().toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const lista = (el: string[]) =>
  `<ol>${el.map((x) => `<li>${x}</li>`).join("")}</ol>`;
const zLaczem = (xs: string[]) =>
  xs.length <= 1
    ? xs.join("")
    : `${xs.slice(0, -1).join(", ")} i ${xs[xs.length - 1]}`;

type Dane = {
  firma: string;
  adres: string;
  nip: string;
  regon: string;
  email: string;
  telefon: string;
  rachunek: string;
  strona: string;
  klienci: "wszyscy" | "firmy";
  asortyment: string[];
  platnosci: string[];
  dostawy: string[];
  realizacja: string;
  terminZwrotu: number;
  zwrotNaKoszt: "klienta" | "sklepu";
  ue: boolean;
  konto: boolean;
  newsletter: boolean;
  opinie: "brak" | "weryfikowane" | "bez";
  promocje: boolean;
  przycisk: boolean;
  polityka: string;
  data: string;
};

function regulaminHtml(d: Dane) {
  const konsument = d.klienci === "wszyscy";
  const ma = (id: string) => d.asortyment.includes(id);
  const towary = ma("towary") || ma("naZamowienie") || ma("zywnosc");
  const sklep = d.strona.trim() ? esc(d.strona.trim()) : luka("adres sklepu");
  const S = "Sprzedawca";
  const sekcje: [string, string][] = [];
  const terminZw = d.terminZwrotu > 14 ? `${d.terminZwrotu} dni` : "14 dni";

  sekcje.push([
    "Postanowienia ogólne",
    lista([
      `Sklep internetowy dostępny pod adresem ${sklep} (dalej: Sklep) prowadzi ${wart(d.firma, "pełna nazwa firmy")}, ${wart(d.adres, "adres siedziby")}, NIP ${wart(d.nip, "NIP")}${d.regon.trim() ? `, REGON ${esc(d.regon.trim())}` : ""} (dalej: ${S}).`,
      `Kontakt ze Sprzedawcą: e-mail ${wart(d.email, "e-mail")}${d.telefon.trim() ? `, telefon ${esc(d.telefon.trim())} (opłata jak za zwykłe połączenie według taryfy operatora)` : ""}, adres pocztowy jak wyżej.`,
      `Regulamin określa zasady korzystania ze Sklepu, składania zamówień, zawierania i wykonywania umów, odstąpienia od umowy i reklamacji. Jest regulaminem, o którym mowa w art. 8 ustawy z 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.`,
      `Regulamin jest dostępny bezpłatnie w Sklepie przed zawarciem umowy, w formie, która pozwala go pobrać, zapisać i wydrukować.`,
    ]),
  ]);

  const def = [
    `<strong>Klient</strong>: osoba fizyczna z pełną zdolnością do czynności prawnych, osoba prawna albo jednostka organizacyjna bez osobowości prawnej, której ustawa przyznaje zdolność prawną, która składa zamówienie w Sklepie.`,
    ...(konsument
      ? [
          `<strong>Konsument</strong>: osoba fizyczna, która zawiera ze Sprzedawcą umowę niezwiązaną bezpośrednio z jej działalnością gospodarczą lub zawodową (art. 22<sup>1</sup> Kodeksu cywilnego).`,
          `<strong>Przedsiębiorca na prawach konsumenta</strong>: osoba fizyczna, która zawiera umowę bezpośrednio związaną z jej działalnością gospodarczą, gdy z treści umowy wynika, że nie ma ona dla niej charakteru zawodowego, wynikającego w szczególności z przedmiotu działalności udostępnionego w CEIDG.`,
        ]
      : []),
    `<strong>Umowa</strong>: umowa ${towary ? "sprzedaży" : ""}${towary && (ma("cyfrowe") || ma("uslugi")) ? ", " : ""}${ma("cyfrowe") ? "o dostarczenie treści cyfrowych" : ""}${ma("uslugi") ? `${ma("cyfrowe") ? " lub " : ""}o świadczenie usług` : ""} zawarta na odległość między Sprzedawcą a Klientem przez Sklep.`,
    ...(towary
      ? [`<strong>Towar</strong>: rzecz ruchoma oferowana w Sklepie.`]
      : []),
    ...(ma("cyfrowe")
      ? [
          `<strong>Treść cyfrowa</strong>: dane wytwarzane i dostarczane w postaci cyfrowej, w szczególności e-booki, kursy online, pliki do pobrania.`,
        ]
      : []),
    ...(ma("uslugi")
      ? [
          `<strong>Usługa</strong>: świadczenie Sprzedawcy opisane w Sklepie, wykonywane na rzecz Klienta.`,
        ]
      : []),
    `<strong>Dzień roboczy</strong>: dzień od poniedziałku do piątku z wyjątkiem dni ustawowo wolnych od pracy.`,
  ];
  sekcje.push(["Definicje", lista(def)]);

  const uslugiEl = [
    `formularz zamówienia, który pozwala złożyć zamówienie; umowa o tę usługę jest zawierana na czas składania zamówienia i kończy się z jego złożeniem albo z wcześniejszym zaprzestaniem korzystania z formularza`,
    ...(d.konto
      ? [
          `konto Klienta, w którym Klient widzi swoje dane i historię zamówień; umowa o prowadzenie konta jest zawierana na czas nieokreślony z chwilą rejestracji, a Klient może ją wypowiedzieć w każdej chwili bez podania przyczyny, pisząc na adres e-mail Sprzedawcy albo usuwając konto`,
        ]
      : []),
    ...(d.newsletter
      ? [
          `newsletter, czyli wiadomości e-mail o nowościach i promocjach, wysyłane po zapisaniu się i potwierdzeniu adresu; Klient może się wypisać w każdej chwili linkiem w każdej wiadomości`,
        ]
      : []),
    ...(d.opinie !== "brak"
      ? [`możliwość dodania opinii o produktach albo o Sklepie`]
      : []),
  ];
  sekcje.push([
    "Usługi elektroniczne i wymagania techniczne",
    lista([
      `${S} świadczy w Sklepie bezpłatnie usługi elektroniczne: ${zLaczem(uslugiEl)}.`,
      `Do korzystania ze Sklepu potrzebne są: urządzenie z dostępem do internetu, aktualna przeglądarka internetowa z włączoną obsługą JavaScript i plików cookies oraz aktywny adres e-mail.`,
      `Klient nie może dostarczać treści o charakterze bezprawnym, w szczególności naruszających dobra osobiste, prawa autorskie lub przepisy prawa.`,
      `Reklamacje usług elektronicznych Klient może składać na adres e-mail Sprzedawcy. ${S} odpowiada w ciągu 14 dni od otrzymania reklamacji.`,
    ]),
  ]);

  const zam = [
    `Ceny w Sklepie są podane w złotych polskich i są cenami brutto (zawierają podatek VAT${d.nip.trim() ? "" : ", jeśli Sprzedawca jest jego podatnikiem"}). Koszty dostawy i inne opłaty Klient widzi przed złożeniem zamówienia.`,
    `Klient składa zamówienie, wybierając produkty, sposób dostawy i płatności, podając dane potrzebne do realizacji i klikając przycisk „Zamawiam z obowiązkiem zapłaty” albo inny o jednoznacznej treści.`,
    `Po złożeniu zamówienia ${S} wysyła na adres e-mail Klienta potwierdzenie jego przyjęcia. Z chwilą otrzymania tej wiadomości umowa zostaje zawarta.`,
    `Treść umowy jest utrwalana i przekazywana Klientowi w wiadomości e-mail z potwierdzeniem zamówienia, razem z niniejszym regulaminem${konsument ? " i wzorem formularza odstąpienia od umowy" : ""}.`,
  ];
  if (d.promocje)
    zam.push(
      `Przy każdej obniżce ceny ${S} podaje obok ceny obniżonej najniższą cenę danego produktu z 30 dni przed wprowadzeniem obniżki (art. 4 ust. 2 ustawy o informowaniu o cenach towarów i usług). Promocje nie łączą się, chyba że ich zasady stanowią inaczej.`,
    );
  sekcje.push(["Zamówienia i zawarcie umowy", lista(zam)]);

  const pl = PLATNOSCI.filter((p) => d.platnosci.includes(p.id)).map(
    (p) => p.opis,
  );
  const plat = [
    `Klient może zapłacić w następujący sposób: ${pl.length ? zLaczem(pl) : luka("metody płatności")}.`,
    ...(d.platnosci.includes("przelew")
      ? [
          `Przy przelewie tradycyjnym Klient płaci na rachunek ${wart(d.rachunek, "numer rachunku")} w ciągu 3 dni roboczych od zawarcia umowy. Po tym terminie ${S} może odstąpić od umowy, informując o tym Klienta e-mailem.`,
        ]
      : []),
    `${S} wystawia paragon albo fakturę. Fakturę z NIP Klient zaznacza w zamówieniu. Klient zgadza się na otrzymanie faktury drogą elektroniczną${d.nip.trim() ? "; od 2026 r. faktury dla firm mogą być wystawiane w Krajowym Systemie e-Faktur (KSeF)" : ""}.`,
  ];
  sekcje.push(["Płatności", lista(plat)]);

  if (towary) {
    const ds = DOSTAWY.filter((x) => d.dostawy.includes(x.id)).map(
      (x) => x.opis,
    );
    sekcje.push([
      "Dostawa",
      lista([
        `Towary są dostarczane na terenie ${d.ue ? "Polski i innych krajów Unii Europejskiej wskazanych w Sklepie" : "Polski"}. Dostępne sposoby dostawy: ${ds.length ? zLaczem(ds) : luka("sposoby dostawy")}.`,
        `Koszt dostawy zależy od wybranego sposobu i jest pokazany w koszyku przed złożeniem zamówienia.`,
        `${S} wysyła zamówienie w ciągu ${wart(d.realizacja, "liczba")} dni roboczych od zawarcia umowy, a przy płatności z góry od uznania płatności. Do tego dochodzi czas doręczenia przez przewoźnika. Termin przy produkcie, jeśli jest inny, ma pierwszeństwo.`,
        ...(konsument
          ? [
              `Ryzyko przypadkowej utraty lub uszkodzenia Towaru przechodzi na Konsumenta z chwilą, gdy Konsument albo wskazana przez niego osoba inna niż przewoźnik obejmie Towar w posiadanie.`,
            ]
          : []),
      ]),
    ]);
  }

  if (ma("cyfrowe"))
    sekcje.push([
      "Treści cyfrowe",
      lista([
        `Treść cyfrowa jest dostarczana niezwłocznie po zaksięgowaniu płatności: link do pobrania albo dostęp do platformy przychodzi na adres e-mail Klienta${d.konto ? " i jest widoczny w koncie Klienta" : ""}.`,
        `Do korzystania z treści cyfrowej potrzebne jest urządzenie z przeglądarką albo programem, który otwiera dany format (np. PDF, EPUB, MP4), opisany przy produkcie.`,
        `Klient otrzymuje licencję niewyłączną na własny użytek. Udostępnianie i odsprzedaż treści cyfrowych bez zgody Sprzedawcy są zabronione.`,
      ]),
    ]);

  if (konsument) {
    const odst = [
      `Konsument może odstąpić od umowy zawartej na odległość w ciągu ${terminZw} bez podania przyczyny i bez kosztów, poza kosztami opisanymi niżej.${d.terminZwrotu > 14 ? ` Termin dłuższy niż ustawowe 14 dni to dobrowolne zobowiązanie Sprzedawcy.` : ""}`,
      `Termin biegnie: ${towary ? "przy umowie sprzedaży od objęcia Towaru w posiadanie przez Konsumenta albo wskazaną przez niego osobę inną niż przewoźnik, a przy kilku Towarach dostarczanych osobno od objęcia ostatniego z nich" : ""}${towary && (ma("uslugi") || ma("cyfrowe")) ? "; " : ""}${ma("uslugi") || ma("cyfrowe") ? `przy umowie o świadczenie usług${ma("cyfrowe") ? " i dostarczanie treści cyfrowych" : ""} od dnia zawarcia umowy` : ""}.`,
      `Żeby odstąpić od umowy, wystarczy wysłać przed upływem terminu oświadczenie, np. e-mailem na ${wart(d.email, "e-mail")} albo pocztą${d.przycisk ? `, albo skorzystać z funkcji „Odstąp od umowy tutaj” dostępnej w Sklepie${d.konto ? " i w koncie Klienta" : ""}` : ""}. Można użyć wzoru z załącznika do regulaminu, ale nie jest to obowiązkowe. ${S} niezwłocznie potwierdza otrzymanie oświadczenia e-mailem.`,
      `${S} zwraca wszystkie płatności, w tym koszt najtańszego zwykłego sposobu dostawy oferowanego w Sklepie, w ciągu 14 dni od otrzymania oświadczenia, tym samym sposobem płatności, którego użył Konsument, chyba że Konsument zgodzi się na inny sposób bez kosztów.`,
    ];
    if (towary)
      odst.push(
        `Konsument odsyła Towar na adres ${wart(d.adres, "adres do zwrotów")} w ciągu 14 dni od odstąpienia. ${S} może wstrzymać zwrot płatności do otrzymania Towaru albo dowodu jego odesłania, zależnie od tego, co nastąpi wcześniej.`,
        d.zwrotNaKoszt === "sklepu"
          ? `Koszt odesłania Towaru pokrywa ${S}.`
          : `Bezpośredni koszt odesłania Towaru ponosi Konsument.`,
        `Konsument odpowiada za zmniejszenie wartości Towaru wynikające z korzystania z niego w sposób wykraczający poza konieczny do stwierdzenia jego charakteru, cech i funkcjonowania.`,
      );
    if (ma("uslugi"))
      odst.push(
        `Jeśli Konsument żąda rozpoczęcia usługi przed upływem terminu na odstąpienie i odstąpi od umowy po jej rozpoczęciu, płaci za świadczenia spełnione do chwili odstąpienia (art. 35 ustawy o prawach konsumenta).`,
      );
    const wyj = [
      ...(ma("uslugi")
        ? [
            `usług, które ${S} wykonał w pełni za wyraźną i uprzednią zgodą Konsumenta, poinformowanego przed rozpoczęciem, że po wykonaniu usługi utraci prawo odstąpienia`,
          ]
        : []),
      ...(ma("naZamowienie")
        ? [
            `Towarów nieprefabrykowanych, wyprodukowanych według specyfikacji Konsumenta albo służących zaspokojeniu jego zindywidualizowanych potrzeb`,
          ]
        : []),
      ...(ma("zywnosc")
        ? [
            `Towarów ulegających szybkiemu zepsuciu albo z krótkim terminem przydatności do użycia`,
            `Towarów dostarczanych w zapieczętowanym opakowaniu, których po otwarciu nie można zwrócić ze względu na ochronę zdrowia lub higienę, jeśli opakowanie otwarto po dostarczeniu`,
          ]
        : []),
      ...(ma("cyfrowe")
        ? [
            `treści cyfrowych niedostarczanych na nośniku materialnym, jeśli ${S} rozpoczął ich dostarczanie za wyraźną i uprzednią zgodą Konsumenta, poinformowanego przed rozpoczęciem, że utraci prawo odstąpienia, i ${S} przekazał mu potwierdzenie`,
          ]
        : []),
    ];
    if (wyj.length)
      odst.push(
        `Prawo odstąpienia nie przysługuje przy umowach dotyczących (art. 38 ust. 1 ustawy o prawach konsumenta): ${wyj.join("; ")}.`,
      );
    odst.push(
      `Postanowienia tego paragrafu stosuje się także do Przedsiębiorcy na prawach konsumenta.`,
    );
    sekcje.push(["Odstąpienie od umowy", lista(odst)]);
  }

  const rekl = konsument
    ? [
        `${S} odpowiada wobec Konsumenta za brak zgodności ${towary ? "Towaru" : "świadczenia"} z umową istniejący w chwili dostarczenia i ujawniony w ciągu 2 lat od tej chwili (art. 43a–43g ustawy o prawach konsumenta${ma("cyfrowe") ? "; dla treści cyfrowych art. 43h–43q" : ""}).`,
        `Konsument może żądać naprawy albo wymiany. ${S} może wybrać drugą możliwość, jeśli wybrana przez Konsumenta jest niemożliwa albo wymaga nadmiernych kosztów. Koszt naprawy, wymiany i odbioru ${towary ? "Towaru" : ""} ponosi ${S}.`,
        `Konsument może złożyć oświadczenie o obniżeniu ceny albo o odstąpieniu od umowy, gdy: ${S} odmówił albo nie doprowadził do zgodności, brak zgodności występuje nadal, jest tak istotny, że uzasadnia to od razu, albo ${S} zapowiedział, że nie doprowadzi do zgodności w rozsądnym czasie lub bez nadmiernych niedogodności. Nie można odstąpić od umowy, gdy brak zgodności jest nieistotny.`,
        `Reklamację można złożyć e-mailem na ${wart(d.email, "e-mail")} albo pisemnie na adres Sprzedawcy. Warto opisać problem, podać datę zakupu i oczekiwane rozwiązanie oraz dołączyć zdjęcia. Dowód zakupu nie musi być paragonem.`,
        `${S} odpowiada na reklamację w ciągu 14 dni od jej otrzymania. Brak odpowiedzi w tym terminie oznacza uznanie reklamacji (art. 7a ustawy o prawach konsumenta).`,
      ]
    : [
        `Odpowiedzialność Sprzedawcy z tytułu rękojmi wobec Klientów będących przedsiębiorcami jest wyłączona (art. 558 § 1 Kodeksu cywilnego), poza przypadkami, w których wyłączenie nie jest dopuszczalne.`,
        `Reklamacje Klient zgłasza e-mailem na ${wart(d.email, "e-mail")}. ${S} odpowiada w ciągu 14 dni.`,
      ];
  sekcje.push(["Reklamacje", lista(rekl)]);

  if (konsument)
    sekcje.push([
      "Pozasądowe rozwiązywanie sporów",
      lista([
        `Konsument może skorzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, np. zwrócić się do miejskiego lub powiatowego rzecznika konsumentów, organizacji konsumenckiej (np. Federacji Konsumentów) albo wystąpić do stałego polubownego sądu konsumenckiego przy Wojewódzkim Inspektoracie Inspekcji Handlowej.`,
        `Lista podmiotów uprawnionych do pozasądowego rozwiązywania sporów konsumenckich jest dostępna na stronie polubowne.uokik.gov.pl. Udział w takim postępowaniu jest dobrowolny dla obu stron.`,
      ]),
    ]);

  if (d.klienci === "firmy" || konsument) {
    const b2b = [
      `W umowach z Klientami będącymi przedsiębiorcami${konsument ? " (z wyłączeniem Przedsiębiorców na prawach konsumenta)" : ""}: ${S} może odstąpić od umowy do chwili wydania ${towary ? "Towaru" : "świadczenia"} w ciągu 14 dni od jej zawarcia; ${towary ? "ryzyko utraty lub uszkodzenia Towaru przechodzi na Klienta z chwilą wydania go przewoźnikowi; " : ""}odpowiedzialność Sprzedawcy jest ograniczona do ceny zamówienia i nie obejmuje utraconych korzyści; spory rozstrzyga sąd właściwy dla siedziby Sprzedawcy.`,
    ];
    if (konsument)
      b2b.push(
        `Odpowiedzialność Sprzedawcy z tytułu rękojmi wobec tych Klientów jest wyłączona (art. 558 § 1 Kodeksu cywilnego).`,
      );
    sekcje.push(["Klienci będący przedsiębiorcami", lista(b2b)]);
  }

  if (d.opinie !== "brak")
    sekcje.push([
      "Opinie",
      lista(
        d.opinie === "weryfikowane"
          ? [
              `Opinię o produkcie może dodać tylko osoba, która go kupiła: link do formularza opinii ${S} wysyła e-mailem po realizacji zamówienia i sprawdza, czy opinia jest powiązana z zamówieniem.`,
              `${S} publikuje opinie pozytywne i negatywne, nie zleca pisania opinii i nie zmienia ich treści. Opinie naruszające prawo albo niezwiązane z produktem mogą zostać usunięte.`,
            ]
          : [
              `${S} nie sprawdza, czy opinie pochodzą od osób, które kupiły produkt (art. 7 pkt 19 ustawy o przeciwdziałaniu nieuczciwym praktykom rynkowym wymaga podania tej informacji).`,
              `Opinie naruszające prawo albo niezwiązane z produktem mogą zostać usunięte.`,
            ],
      ),
    ]);

  sekcje.push([
    "Dane osobowe",
    `<p>Administratorem danych osobowych Klientów jest ${S}. Zasady przetwarzania danych i prawa Klientów opisuje polityka prywatności${d.polityka.trim() ? ` dostępna pod adresem ${esc(d.polityka.trim())}` : " dostępna w Sklepie"}.</p>`,
  ]);

  sekcje.push([
    "Postanowienia końcowe",
    lista([
      `${S} może zmienić regulamin z ważnych przyczyn: zmiany przepisów, sposobów płatności lub dostawy, zakresu usług elektronicznych. ${d.konto || d.newsletter ? "Użytkowników konta i newslettera informuje e-mailem co najmniej 14 dni przed wejściem zmian w życie. " : ""}Zamówienia złożone przed zmianą są realizowane według regulaminu z dnia złożenia zamówienia.`,
      `W sprawach nieuregulowanych stosuje się prawo polskie, w szczególności Kodeks cywilny i ustawę o prawach konsumenta. Wybór prawa polskiego nie pozbawia Konsumenta ochrony, jaką dają mu bezwzględnie obowiązujące przepisy państwa jego zwykłego pobytu.`,
      `Regulamin obowiązuje od ${esc(d.data)}.`,
    ]),
  ]);

  let html = `<h1>Regulamin sklepu internetowego ${sklep}</h1>`;
  sekcje.forEach(([t, tresc], i) => {
    html += `<h2>§ ${i + 1}. ${t}</h2>${tresc}`;
  });
  if (konsument)
    html += `<h2>Załącznik. Wzór formularza odstąpienia od umowy</h2><p><em>(formularz należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od umowy)</em></p><p>Adresat: ${wart(d.firma, "nazwa firmy")}, ${wart(d.adres, "adres")}, ${wart(d.email, "e-mail")}</p><p>Ja/My(*) niniejszym informuję/informujemy(*) o moim/naszym odstąpieniu od umowy sprzedaży następujących rzeczy(*) umowy dostawy następujących rzeczy(*) umowy o dzieło polegającej na wykonaniu następujących rzeczy(*)/o świadczenie następującej usługi(*)</p><p>Data zawarcia umowy(*)/odbioru(*): ………………</p><p>Imię i nazwisko konsumenta(-ów): ………………</p><p>Adres konsumenta(-ów): ………………</p><p>Podpis konsumenta(-ów) (tylko jeżeli formularz jest przesyłany w wersji papierowej): ………………</p><p>Data: ………………</p><p>(*) Niepotrzebne skreślić.</p>`;
  return html;
}

const UTM = "utm_source=narzedzie&utm_campaign=generator-regulaminu";

export default function GeneratorRegulaminu() {
  const [adresSklepu, setAdresSklepu] = useState("");
  const [skan, setSkan] = useState<Skan | null>(null);
  const [skanuje, setSkanuje] = useState(false);
  const [blad, setBlad] = useState("");
  const [firma, setFirma] = useState("");
  const [adres, setAdres] = useState("");
  const [nip, setNip] = useState("");
  const [regon, setRegon] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [rachunek, setRachunek] = useState("");
  const [strona, setStrona] = useState("");
  const [nipStan, setNipStan] = useState("");
  const [klienci, setKlienci] = useState<"wszyscy" | "firmy">("wszyscy");
  const [asortyment, setAsortyment] = useState<string[]>(["towary"]);
  const [platnosci, setPlatnosci] = useState<string[]>(["p24", "blik"]);
  const [dostawy, setDostawy] = useState<string[]>(["inpost", "kurier"]);
  const [realizacja, setRealizacja] = useState("2");
  const [terminZwrotu, setTerminZwrotu] = useState(14);
  const [zwrotNaKoszt, setZwrotNaKoszt] = useState<"klienta" | "sklepu">(
    "klienta",
  );
  const [ue, setUe] = useState(false);
  const [konto, setKonto] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [opinie, setOpinie] = useState<"brak" | "weryfikowane" | "bez">("brak");
  const [promocje, setPromocje] = useState(true);
  const [przycisk, setPrzycisk] = useState(false);
  const [skopiowano, setSkopiowano] = useState("");
  const podglad = useRef<HTMLDivElement>(null);
  const start = useRef(false);
  const [data, setData] = useState("");
  useEffect(() => setData(dzis()), []);

  function ruszyl() {
    if (start.current) return;
    start.current = true;
    zglosZdarzenie("narzedzie_start");
  }

  async function skanuj() {
    ruszyl();
    setBlad("");
    setSkanuje(true);
    try {
      const r = await fetch("/api/skan-regulaminu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adres: adresSklepu }),
      });
      const j = await r.json();
      if (!r.ok) {
        setBlad(j.blad || "Nie udało się sprawdzić sklepu.");
        setSkan(null);
        return;
      }
      const s = j as Skan;
      setSkan(s);
      zglosZdarzenie("regulamin_skan");
      if (!strona) setStrona(s.domena);
      if (s.platnosci.length) setPlatnosci(s.platnosci);
      if (s.dostawy.length) setDostawy(s.dostawy);
      if (s.email && !email) setEmail(s.email);
      if (s.nip && !nip) {
        setNip(s.nip);
        pobierzNip(s.nip);
      }
    } catch {
      setBlad("Brak połączenia. Spróbuj jeszcze raz.");
    } finally {
      setSkanuje(false);
    }
  }

  async function pobierzNip(n = nip) {
    ruszyl();
    setNipStan("Szukam w rejestrze…");
    try {
      const r = await fetch("/api/dane-firmy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nip: n.replace(/\D/g, "") }),
      });
      const j = await r.json();
      if (!r.ok) return setNipStan(j.error || "Nie znaleźliśmy tego NIP.");
      if (j.nazwa) setFirma(j.nazwa);
      if (j.adres) setAdres(j.adres);
      if (j.regon) setRegon(j.regon);
      setNipStan("Dane z wykazu podatników VAT Ministerstwa Finansów.");
      zglosZdarzenie("regulamin_nip");
    } catch {
      setNipStan("Rejestr nie odpowiedział. Wpisz dane ręcznie.");
    }
  }

  const html = useMemo(
    () =>
      regulaminHtml({
        firma,
        adres,
        nip,
        regon,
        email,
        telefon,
        rachunek,
        strona,
        klienci,
        asortyment,
        platnosci,
        dostawy,
        realizacja,
        terminZwrotu,
        zwrotNaKoszt,
        ue,
        konto,
        newsletter,
        opinie,
        promocje,
        przycisk,
        polityka: strona
          ? `${strona.replace(/\/$/, "")}/polityka-prywatnosci`
          : "",
        data,
      }),
    [
      firma,
      adres,
      nip,
      regon,
      email,
      telefon,
      rachunek,
      strona,
      klienci,
      asortyment,
      platnosci,
      dostawy,
      realizacja,
      terminZwrotu,
      zwrotNaKoszt,
      ue,
      konto,
      newsletter,
      opinie,
      promocje,
      przycisk,
      data,
    ],
  );

  const braki = (html.match(/<mark>/g) ?? []).length;

  const podpowiedzi = useMemo(() => {
    const u: { ton: "uwaga" | "ok"; t: string; link?: [string, string] }[] = [];
    if (klienci === "wszyscy" && !przycisk)
      u.push({
        ton: "uwaga",
        t: "Dyrektywa UE 2023/2673 wymaga od 19 czerwca 2026 r. przycisku „Odstąp od umowy tutaj” w sklepach dla konsumentów. Polska ustawa jeszcze czeka, ale po jej wejściu brak przycisku oznacza ryzyko kary UOKiK.",
        link: [
          `/naprawa-strony?${UTM}`,
          "Dodamy przycisk odstąpienia do Twojego sklepu, od 250 zł",
        ],
      });
    if (promocje)
      u.push({
        ton: "uwaga",
        t: "Masz promocje: przy każdej obniżce sklep musi sam pokazywać najniższą cenę z 30 dni. Regulamin to opisuje, ale cenę liczy sklep.",
        link: [
          `/omnibus-w-sklepie?${UTM}`,
          "Sprawdź, czy Twój sklep pokazuje cenę Omnibus",
        ],
      });
    if (asortyment.includes("cyfrowe"))
      u.push({
        ton: "uwaga",
        t: "Przy e-bookach i kursach prawo zwrotu wygasa tylko wtedy, gdy klient w koszyku zaznaczy zgodę na dostarczenie przed upływem 14 dni i przyjmie do wiadomości utratę prawa. Bez takiego pola musisz przyjmować zwroty.",
      });
    if (opinie === "bez")
      u.push({
        ton: "uwaga",
        t: "Opinie niezweryfikowane są legalne, ale musisz o tym napisać przy opiniach. Weryfikacja przez link po zakupie podnosi zaufanie i konwersję.",
      });
    return u;
  }, [klienci, przycisk, promocje, asortyment, opinie]);

  function przelacz(lista: string[], set: (v: string[]) => void, id: string) {
    ruszyl();
    set(lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id]);
  }

  async function kopiuj(jak: "tekst" | "html") {
    const t =
      jak === "html"
        ? html.replace(/<\/?mark>/g, "")
        : (podglad.current?.innerText ?? "");
    try {
      await navigator.clipboard.writeText(t);
      setSkopiowano(jak);
      setTimeout(() => setSkopiowano(""), 1800);
    } catch {}
    zglosZdarzenie("regulamin_kopiuj");
  }

  function pobierz() {
    const plik = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><title>Regulamin sklepu${strona ? ` ${esc(strona)}` : ""}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:860px;margin:40px auto;padding:0 20px;color:#111}h2{margin-top:28px}li{margin:6px 0}mark{background:#fde68a}</style>
</head><body>
${html}
</body></html>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([plik], { type: "text/html" }));
    a.download = "regulamin-sklepu.html";
    a.click();
    URL.revokeObjectURL(a.href);
    zglosZdarzenie("regulamin_pobierz");
  }

  const pole =
    "mt-1 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-accent focus:outline-none";
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs transition ${
      on
        ? "border-accent bg-accent/10 text-accent"
        : "border-gray-200 text-gray-600 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300"
    }`;
  const kolor = {
    zle: "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-100",
    uwaga:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100",
    ok: "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100",
  };
  const ctaSkanu = {
    naprawa: [
      `/naprawa-strony?${UTM}`,
      "Poprawimy regulamin i sklep, od 250 zł",
    ],
    sklep: [`/strony-www?${UTM}`, "Nowy sklep w 7 dni"],
  } as const;
  const zle = skan?.uwagi.filter((x) => x.ton === "zle").length ?? 0;

  const Wybor = <T extends string | number>({
    wartosc,
    opcje,
    ustaw,
  }: {
    wartosc: T;
    opcje: [T, string][];
    ustaw: (v: T) => void;
  }) => (
    <div className="mt-1 flex flex-wrap gap-1.5">
      {opcje.map(([v, n]) => (
        <button
          key={String(v)}
          type="button"
          aria-pressed={wartosc === v}
          onClick={() => (ruszyl(), ustaw(v))}
          className={chip(wartosc === v)}
        >
          {n}
        </button>
      ))}
    </div>
  );

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 space-y-6">
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-4">
          <label className="block text-sm font-medium text-gray-900 dark:text-white">
            Masz już sklep? Sprawdzimy obecny regulamin
            <span className="mt-1 flex gap-2">
              <input
                value={adresSklepu}
                onChange={(e) => setAdresSklepu(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && adresSklepu.trim() && skanuj()
                }
                placeholder="mojsklep.pl albo adres regulaminu"
                inputMode="url"
                autoCapitalize="none"
                className={`${pole} mt-0`}
              />
              <button
                type="button"
                onClick={skanuj}
                disabled={!adresSklepu.trim() || skanuje}
                className="btn-primary shrink-0 px-4 py-2 text-sm disabled:opacity-50"
              >
                {skanuje ? "Czytam…" : "Sprawdź"}
              </button>
            </span>
          </label>
          <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
            Szukamy nieaktualnych zapisów: platforma ODR, rękojmia zamiast
            niezgodności z umową, brak Omnibus i przycisku odstąpienia.
            Płatności, dostawy i NIP przepiszemy do wzoru.
          </p>
          {blad && <p className="mt-2 text-sm text-rose-600">{blad}</p>}
          {skan && (
            <div className="mt-3 animate-[fade-up_.4s_ease-out] space-y-2">
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                {skan.regulamin ? (
                  <>
                    Przeczytaliśmy{" "}
                    <a
                      href={skan.regulamin}
                      target="_blank"
                      rel="noopener nofollow"
                      className="underline"
                    >
                      regulamin {skan.domena}
                    </a>
                    :{" "}
                    {zle
                      ? `${zle} ${zle === 1 ? "błąd" : zle < 5 ? "błędy" : "błędów"} do poprawy`
                      : "bez poważnych błędów"}
                  </>
                ) : (
                  <>Sklep {skan.domena}</>
                )}
              </p>
              {skan.uwagi.map((u) => (
                <div
                  key={u.t}
                  className={`rounded-xl border p-3 text-sm ${kolor[u.ton]}`}
                >
                  {u.t}
                  {u.cta && (
                    <Link
                      href={ctaSkanu[u.cta][0]}
                      onClick={() => zglosZdarzenie("klik_po_wyniku")}
                      className="mt-1 block font-semibold underline"
                    >
                      {ctaSkanu[u.cta][1]}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Dane sprzedawcy
          </legend>
          <div>
            <label
              className="block text-sm text-gray-700 dark:text-gray-300"
              htmlFor="reg-nip"
            >
              NIP
            </label>
            <span className="mt-1 flex gap-2">
              <input
                id="reg-nip"
                value={nip}
                onChange={(e) => (ruszyl(), setNip(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && pobierzNip()}
                inputMode="numeric"
                placeholder="10 cyfr"
                className={`${pole} mt-0`}
              />
              <button
                type="button"
                onClick={() => pobierzNip()}
                disabled={nip.replace(/\D/g, "").length !== 10}
                className="shrink-0 rounded-lg border border-accent px-3 py-2 text-xs font-semibold text-accent disabled:opacity-40"
              >
                Uzupełnij z rejestru
              </button>
            </span>
            {nipStan && <p className="mt-1 text-xs text-gray-500">{nipStan}</p>}
          </div>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Pełna nazwa firmy
            <input
              value={firma}
              onChange={(e) => setFirma(e.target.value)}
              placeholder="np. Anna Kowalska Sklep Mila"
              className={pole}
            />
          </label>
          <label className="block text-sm text-gray-700 dark:text-gray-300">
            Adres siedziby (i zwrotów)
            <input
              value={adres}
              onChange={(e) => setAdres(e.target.value)}
              placeholder="ul. Polna 5, 00-001 Warszawa"
              className={pole}
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Adres sklepu
              <input
                value={strona}
                onChange={(e) => setStrona(e.target.value)}
                placeholder="mojsklep.pl"
                inputMode="url"
                autoCapitalize="none"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              E-mail sklepu
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Telefon (opcjonalnie)
              <input
                value={telefon}
                onChange={(e) => setTelefon(e.target.value)}
                type="tel"
                className={pole}
              />
            </label>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              REGON (opcjonalnie)
              <input
                value={regon}
                onChange={(e) => setRegon(e.target.value)}
                inputMode="numeric"
                className={pole}
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Co i komu sprzedajesz
          </legend>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Klienci
            </p>
            <Wybor
              wartosc={klienci}
              ustaw={setKlienci}
              opcje={[
                ["wszyscy", "Osoby prywatne i firmy"],
                ["firmy", "Tylko firmy (B2B)"],
              ]}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Asortyment
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {ASORTYMENT.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={asortyment.includes(a.id)}
                  onClick={() => przelacz(asortyment, setAsortyment, a.id)}
                  className={chip(asortyment.includes(a.id))}
                >
                  {a.n}
                </button>
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Płatności i dostawa
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {PLATNOSCI.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={platnosci.includes(p.id)}
                onClick={() => przelacz(platnosci, setPlatnosci, p.id)}
                className={chip(platnosci.includes(p.id))}
              >
                {p.n}
                {skan?.platnosci.includes(p.id) && (
                  <span className="ml-1 text-[10px] font-semibold uppercase text-emerald-600">
                    wykryte
                  </span>
                )}
              </button>
            ))}
          </div>
          {platnosci.includes("przelew") && (
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Numer rachunku do przelewów
              <input
                value={rachunek}
                onChange={(e) => setRachunek(e.target.value)}
                inputMode="numeric"
                className={pole}
              />
            </label>
          )}
          {asortyment.some((a) => a !== "cyfrowe" && a !== "uslugi") && (
            <>
              <div className="flex flex-wrap gap-1.5">
                {DOSTAWY.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={dostawy.includes(p.id)}
                    onClick={() => przelacz(dostawy, setDostawy, p.id)}
                    className={chip(dostawy.includes(p.id))}
                  >
                    {p.n}
                    {skan?.dostawy.includes(p.id) && (
                      <span className="ml-1 text-[10px] font-semibold uppercase text-emerald-600">
                        wykryte
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm text-gray-700 dark:text-gray-300">
                  Wysyłka w ciągu (dni robocze)
                  <input
                    value={realizacja}
                    onChange={(e) =>
                      setRealizacja(
                        e.target.value.replace(/\D/g, "").slice(0, 2),
                      )
                    }
                    inputMode="numeric"
                    className={pole}
                  />
                </label>
                <label className="mt-6 flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={ue}
                    onChange={(e) => setUe(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-accent,#4f46e5)]"
                  />
                  Wysyłam też do UE
                </label>
              </div>
            </>
          )}
        </fieldset>

        {klienci === "wszyscy" && (
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-gray-900 dark:text-white">
              Zwroty
            </legend>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Czas na zwrot
              </p>
              <Wybor
                wartosc={terminZwrotu}
                ustaw={setTerminZwrotu}
                opcje={[
                  [14, "14 dni (ustawowo)"],
                  [30, "30 dni"],
                  [60, "60 dni"],
                ]}
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Kto płaci za odesłanie
              </p>
              <Wybor
                wartosc={zwrotNaKoszt}
                ustaw={setZwrotNaKoszt}
                opcje={[
                  ["klienta", "Klient"],
                  ["sklepu", "Sklep (darmowy zwrot)"],
                ]}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={przycisk}
                onChange={(e) => (ruszyl(), setPrzycisk(e.target.checked))}
                className="h-4 w-4 accent-[var(--color-accent,#4f46e5)]"
              />
              Sklep ma przycisk „Odstąp od umowy tutaj”
            </label>
          </fieldset>
        )}

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-900 dark:text-white">
            Funkcje sklepu
          </legend>
          {(
            [
              [konto, setKonto, "Konto klienta"],
              [newsletter, setNewsletter, "Newsletter"],
              [promocje, setPromocje, "Promocje i obniżki cen"],
            ] as const
          ).map(([v, set, n]) => (
            <label
              key={n}
              className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
            >
              <input
                type="checkbox"
                checked={v}
                onChange={(e) => (ruszyl(), set(e.target.checked))}
                className="h-4 w-4 accent-[var(--color-accent,#4f46e5)]"
              />
              {n}
            </label>
          ))}
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Opinie o produktach
            </p>
            <Wybor
              wartosc={opinie}
              ustaw={setOpinie}
              opcje={[
                ["brak", "Nie ma"],
                ["weryfikowane", "Tylko od kupujących"],
                ["bez", "Każdy może dodać"],
              ]}
            />
          </div>
        </fieldset>

        {podpowiedzi.map((u) => (
          <div
            key={u.t}
            className={`rounded-xl border p-3 text-sm ${kolor[u.ton]}`}
          >
            {u.t}
            {u.link && (
              <Link
                href={u.link[0]}
                onClick={() => zglosZdarzenie("klik_po_wyniku")}
                className="mt-1 block font-semibold underline"
              >
                {u.link[1]}
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-2xl shadow-gray-900/10 dark:border-gray-800">
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-800 dark:bg-gray-900">
            <span className="mr-auto text-xs text-gray-500">
              {braki ? (
                <span className="font-medium text-amber-700 dark:text-amber-400">
                  {braki} {braki === 1 ? "pole" : braki < 5 ? "pola" : "pól"} do
                  uzupełnienia
                </span>
              ) : (
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  Gotowy do wklejenia
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => kopiuj("tekst")}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-accent dark:border-gray-700 dark:bg-gray-950"
            >
              {skopiowano === "tekst" ? "Skopiowano" : "Kopiuj tekst"}
            </button>
            <button
              type="button"
              onClick={() => kopiuj("html")}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-accent dark:border-gray-700 dark:bg-gray-950"
            >
              {skopiowano === "html" ? "Skopiowano" : "Kopiuj HTML"}
            </button>
            <button
              type="button"
              onClick={pobierz}
              className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white"
            >
              Pobierz plik
            </button>
          </div>
          <div
            ref={podglad}
            className="bez-szeryfu max-h-[75vh] overflow-auto bg-white p-5 text-sm leading-relaxed text-gray-800 dark:bg-gray-950 dark:text-gray-200 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-gray-900 dark:[&_h1]:text-white [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-gray-900 dark:[&_h2]:text-white [&_li]:ml-5 [&_li]:mt-1.5 [&_li]:list-decimal [&_mark]:rounded [&_mark]:bg-amber-200 [&_mark]:px-1 [&_mark]:text-amber-950 [&_ol]:mt-2 [&_p]:mt-2"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          Wzór według ustawy o prawach konsumenta, Kodeksu cywilnego i ustawy o
          świadczeniu usług drogą elektroniczną, stan na {data}. Bez platformy
          ODR, zamkniętej 20 lipca 2025 r. Przy nietypowej sprzedaży (leki,
          alkohol, subskrypcje) skonsultuj go z prawnikiem.
        </p>
        <Link
          href="/regulamin-sklepu-z-ankiety?utm_source=narzedzie&utm_campaign=generator-regulaminu"
          onClick={() => zglosZdarzenie("regulamin99_klik")}
          className="mt-4 flex items-center gap-3 rounded-2xl border border-gray-200 p-4 text-sm transition hover:border-accent dark:border-gray-800"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-gray-900 dark:text-white">
              Potrzebujesz od razu obu dokumentów?
            </span>
            <span className="mt-0.5 block text-gray-600 dark:text-gray-400">
              Regulamin i polityka prywatności razem, z 15 pytań, pliki w mailu.
            </span>
          </span>
          <span className="shrink-0 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-white">
            99&nbsp;zł
          </span>
        </Link>
        <div className="mt-4 rounded-2xl bg-gray-900 p-5 text-white">
          <p className="font-semibold">
            Regulamin jest. Teraz sklep, który sam sprzedaje
          </p>
          <p className="mt-1 text-sm text-white/75">
            Sklep z koszykiem, płatnościami, paczkomatami, regulaminem i
            polityką prywatności w 7 dni, od 9 900 zł netto. Prosta strona z
            ofertą w 2 dni za 1 050 zł.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link
              href={`/strony-www?${UTM}`}
              onClick={() => zglosZdarzenie("klik_po_wyniku")}
              className="btn-primary inline-block px-5 py-2.5 text-sm"
            >
              Zobacz, jak wyglądałby Twój sklep
            </Link>
            <Link
              href={`/narzedzia/generator-polityki-prywatnosci?${UTM}`}
              className="inline-block rounded-xl border border-white/30 px-4 py-2.5 text-sm font-medium text-white hover:border-white"
            >
              Wygeneruj politykę prywatności
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
