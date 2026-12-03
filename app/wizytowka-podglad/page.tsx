import type { Metadata } from "next";

import WizytowkaPodglad from "@/components/WizytowkaPodglad";

export const metadata: Metadata = {
  title: "Nowa wizytówka FluxLab",
  robots: { index: false, follow: false },
};

export default function Strona() {
  return (
    <main id="tresc" className="px-4 pb-20 pt-28 sm:pt-32">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          Moja nowa wizytówka
        </h1>
        <p className="mt-3 text-base text-gray-600 dark:text-white/70">
          Zanim rozdam ją klientom, chcę znać Twoje zdanie: kliknij ocenę albo
          napisz, co byś zmienił.
        </p>
      </div>
      <WizytowkaPodglad />
    </main>
  );
}
