export type WynikWizytowki = {
  nazwa: string;
  adres: string;
  url: string;
  ocena: number;
  liczba: number;
  uwagi: string[];
};

type Miejsce = {
  displayName?: { text?: string };
  formattedAddress?: string;
  googleMapsUri?: string;
  rating?: number;
  userRatingCount?: number;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  regularOpeningHours?: unknown;
  photos?: unknown[];
};

const POLA = [
  "displayName",
  "formattedAddress",
  "googleMapsUri",
  "rating",
  "userRatingCount",
  "nationalPhoneNumber",
  "websiteUri",
  "regularOpeningHours",
  "photos",
];

/** Trzy uwagi o publicznych polach wizytówki, od najważniejszej; brak pola to brak uwagi o nim. */
export function uwagiOWizytowce(m: Miejsce): string[] {
  const u: string[] = [];
  if (!m.nationalPhoneNumber)
    u.push("Wizytówka nie ma numeru telefonu, więc klient z Map nie zadzwoni jednym kliknięciem.");
  if (!m.websiteUri)
    u.push("Wizytówka nie ma adresu strony, więc klient z Map nie przejdzie do Twojej oferty.");
  if (!m.regularOpeningHours)
    u.push("Brakuje godzin otwarcia. Bez nich Google nie pokaże, że jesteś teraz otwarty.");
  const zdjecia = m.photos?.length;
  if (zdjecia && zdjecia < 10)
    u.push(`Google pokazuje tylko ${zdjecia} ${zdjecia === 1 ? "zdjęcie" : zdjecia < 5 ? "zdjęcia" : "zdjęć"} z wizytówki, a dla pełnego widoku wystarczy co najmniej 10.`);
  const liczba = m.userRatingCount ?? 0;
  const ocena = m.rating ?? 0;
  if (liczba < 20)
    u.push(`Masz ${liczba} ${liczba === 1 ? "opinię" : "opinii"}. Klient z Map porównuje firmy po liczbie opinii, a mała liczba osłabia nawet dobrą ocenę.`);
  else if (ocena < 4.5)
    u.push(`Średnia ocena to ${String(ocena).replace(".", ",")}. Odpowiedzi na krytyczne opinie pokazują nowym klientom, jak reagujesz.`);
  if (!u.length)
    u.push("Podstawowe pola są uzupełnione. Zostają regularne posty i odpowiedzi na opinie, które widać dopiero w prowadzeniu wizytówki.");
  return u.slice(0, 3);
}

export async function kontrolaWizytowki(q: string): Promise<WynikWizytowki | null> {
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": process.env.GOOGLE_API_KEY ?? "",
      "X-Goog-FieldMask": POLA.map((p) => `places.${p}`).join(","),
    },
    body: JSON.stringify({ textQuery: q, languageCode: "pl", regionCode: "PL", pageSize: 1 }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`Places ${r.status}`);
  const d = (await r.json()) as { places?: Miejsce[] };
  const m = d.places?.[0];
  if (!m) return null;
  return {
    nazwa: m.displayName?.text ?? "",
    adres: m.formattedAddress ?? "",
    url: m.googleMapsUri ?? "",
    ocena: m.rating ?? 0,
    liczba: m.userRatingCount ?? 0,
    uwagi: uwagiOWizytowce(m),
  };
}
