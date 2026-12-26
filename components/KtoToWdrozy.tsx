/** Odpowiedź na pytanie „komu to zlecić” przed końcowym formularzem strony usługi.
 *  Search Console 26.12.2026: 20 takich pytań kupujących, miejsca 1–11. */
export default function KtoToWdrozy({
  pytanie,
  children,
}: {
  pytanie: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-wide pb-12">
      <div className="mx-auto max-w-3xl rounded-2xl border border-accent/30 bg-accent/5 p-6 dark:bg-accent/10 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {pytanie}
        </h2>
        <div className="mt-3 space-y-3 text-gray-700 dark:text-gray-300">
          {children}
        </div>
      </div>
    </section>
  );
}
