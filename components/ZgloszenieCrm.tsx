const POLA = [
  ["Firma", "Gabinet fizjoterapii, Wola"],
  ["Potrzeba", "Strona z zapisami online"],
  ["Źródło", "Google, fraza „fizjoterapia wola”"],
  ["Etap", "Nowy lead, przypisany: Paweł"],
];

export default function ZgloszenieCrm() {
  return (
    <figure className="animate-fade-up-1 mx-auto mt-8 w-full max-w-md rounded-2xl border border-gray-200 bg-white/90 p-5 text-left shadow-lg shadow-indigo-500/10 backdrop-blur dark:border-white/10 dark:bg-white/[0.06]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-gray-900 dark:text-white">
          Nowe zapytanie ze strony
        </span>
        <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          w CRM po 4 s
        </span>
      </div>
      <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
        {POLA.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-gray-500 dark:text-white/50">{k}</dt>
            <dd className="text-gray-800 dark:text-white/85">{v}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-xs text-gray-400 dark:text-white/40">
        Przykład zgłoszenia z formularza strony, dane zmienione
      </figcaption>
    </figure>
  );
}
