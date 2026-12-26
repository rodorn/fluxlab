import KontaktBezAI from "@/components/KontaktBezAI";

/** Pole kontaktu pod rozmową w czacie. Pytania klienta idą w treści zgłoszenia. */
export default function CzatKontakt({ pytania }: { pytania: string[] }) {
  return (
    <KontaktBezAI
      id="czat-kontakt"
      naglowek="Odpowie Ci człowiek, z ceną"
      wiadomosc={
        pytania.length
          ? `Z czatu na stronie. Pytania klienta:\n- ${pytania.join("\n- ")}`
          : "Prośba o kontakt z czatu na stronie."
      }
      notka={pytania.length ? "Dołączymy pytania z tej rozmowy." : "Odpisujemy w godz. 11–24."}
      typ="czat"
    />
  );
}
