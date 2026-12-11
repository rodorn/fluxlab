import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import d from "@/lib/wiedza-wideo/automatyzacja-obslugi-klienta.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
      formularz={{
        formId: "obsluga",
        naglowek:
          "Zautomatyzuj obsługę klienta. Zostaw kontakt, odpiszemy z wyceną w godzinę",
        opis: "Co chcesz zautomatyzować? Jedno zdanie *",
        przycisk: "Wyślij, bezpłatna wycena",
      }}
      ramka={{
        tytul: "Zapytania klientów giną w skrzynce?",
        tekst:
          "Czat AI na Twoją stronę odpowiada klientom o każdej porze i zbiera kontakt do leada. Włączysz go dziś, bez wdrożenia.",
        href: "/czat-ai-na-strone",
        przycisk: "Zobacz demo czatu",
        kup: "lead-czat",
        wczesnie: true,
      }}
    />
  );
}
