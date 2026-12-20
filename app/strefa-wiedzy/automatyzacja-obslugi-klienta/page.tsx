import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import KalkulatorObslugi from "@/components/KalkulatorObslugi";
import d from "@/lib/wiedza-wideo/automatyzacja-obslugi-klienta.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
      wstawka={<KalkulatorObslugi />}
      kartaKoniec={{
        tytul: "Czat AI na Twoją stronę, 99 zł/mies. netto",
        tekst:
          "Czat odpowiada klientom z informacji o Twojej firmie o każdej porze i zbiera kontakt do leada. Kupujesz online, bez rozmowy.",
        href: "/czat-ai-na-strone",
        przycisk: "Zobacz demo czatu",
        kup: "lead-czat",
      }}
      ramka={{
        tytul: "Zapytania klientów giną w skrzynce?",
        tekst:
          "Czat AI odpowiada klientom o każdej porze i zbiera kontakt do leada. Włączysz go dziś.",
        href: "/czat-ai-na-strone",
        przycisk: "Zobacz demo czatu",
        kup: "lead-czat",
        wczesnie: true,
      }}
    />
  );
}
