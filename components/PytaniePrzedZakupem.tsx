"use client";

import KontaktBezAI from "@/components/KontaktBezAI";

/** Po powrocie z ekranu płatności: link do dokończenia i pole kontaktu. Nic nie wysyłamy, dopóki klient nie zostawi kontaktu. */
export default function PytaniePrzedZakupem({
  id,
  url,
  zamowienie,
}: {
  id: string;
  url: string;
  /** Co klient wybrał, trafia do treści zgłoszenia. */
  zamowienie: string;
}) {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-accent/40 bg-white text-left text-gray-900 dark:bg-gray-900 dark:text-white">
      <p role="status" className="px-4 py-3 text-sm">
        Twój wybór czeka: <b>{zamowienie}</b>. Nic nie pobraliśmy.{" "}
        <a
          href={url}
          className="font-semibold text-accent underline underline-offset-2"
        >
          Wróć do płatności
        </a>
      </p>
      <KontaktBezAI
        id={`pytanie-${id}`}
        naglowek="Masz pytanie przed zakupem? Zostaw kontakt"
        wiadomosc={`Pytanie przed zakupem. Klient wrócił z ekranu płatności bez zapłaty. Wybór: ${zamowienie}.`}
        notka="Odpisujemy w godz. 11–24."
        typ="przed_zakupem"
      />
    </div>
  );
}
