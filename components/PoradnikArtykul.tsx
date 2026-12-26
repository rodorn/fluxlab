import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import FaqSekcja from "@/components/FaqSekcja";
import PrevNextArticle from "@/components/PrevNextArticle";
import RevealOnScroll from "@/components/RevealOnScroll";
import RamkaOferty from "@/components/RamkaOferty";
import IlustracjaPoradnika from "@/components/IlustracjaPoradnika";
import { dataZmiany } from "@/lib/data-zmiany";
import { ofertaPoradnika } from "@/lib/poradniki/oferty";
import type { Poradnik, Sekcja } from "@/lib/poradniki/typy";

const id = (h: string) =>
  h
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function slowa(p: Poradnik): number {
  const t = [p.lead, ...p.sekcje.flatMap((s) => [...s.p, ...(s.lista ?? []), ...(s.kroki ?? []), s.uwaga ?? "", ...(s.tabela?.wiersze.flat() ?? [])]), ...p.faq.flatMap((f) => [f.q, f.a])].join(" ");
  return t.split(/\s+/).filter(Boolean).length;
}

export function czasCzytania(p: Poradnik): number {
  return Math.max(2, Math.round(slowa(p) / 190));
}

const dataPl = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });

function Tresc({ s }: { s: Sekcja }) {
  return (
    <>
      {s.p.map((t, i) => (
        <p key={i} className="mt-4 leading-relaxed text-gray-700 [overflow-wrap:anywhere] dark:text-gray-300">
          {t}
        </p>
      ))}
      {s.lista && (
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-accent dark:text-gray-300">
          {s.lista.map((t, i) => (
            <li key={i} className="[overflow-wrap:anywhere]">{t}</li>
          ))}
        </ul>
      )}
      {s.kroki && (
        <ol className="mt-5 space-y-3">
          {s.kroki.map((t, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-gray-700 dark:text-gray-300">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">{i + 1}</span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{t}</span>
            </li>
          ))}
        </ol>
      )}
      {s.tabela && (
        <figure className="mt-5">
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr>
                  {s.tabela.naglowki.map((n) => (
                    <th key={n} scope="col" className="px-4 py-2.5 font-semibold text-gray-900 dark:text-white">
                      {n}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.tabela.wiersze.map((w, i) => (
                  <tr key={i} className="border-t border-gray-100 transition-colors hover:bg-accent/5 dark:border-gray-800">
                    {w.map((c, j) => (
                      <td key={j} className={`px-4 py-2.5 text-gray-700 dark:text-gray-300 ${j === 0 ? "font-medium text-gray-900 dark:text-white" : ""}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.tabela.podpis && <figcaption className="mt-2 text-xs text-gray-500 dark:text-gray-400">{s.tabela.podpis}</figcaption>}
        </figure>
      )}
      {s.kod && <pre className="mt-5 overflow-x-auto rounded-xl bg-gray-900 p-4 text-xs leading-relaxed text-gray-100"><code>{s.kod}</code></pre>}
      {s.uwaga && (
        <p className="mt-5 rounded-xl border-l-4 border-accent bg-accent/5 px-4 py-3 text-sm leading-relaxed text-gray-800 dark:text-gray-200">{s.uwaga}</p>
      )}
    </>
  );
}

export default function PoradnikArtykul({ p }: { p: Poradnik }) {
  const href = `/strefa-wiedzy/${p.slug}`;
  const zmiana = dataZmiany(href, p.opublikowano);
  const [przed, po] = p.tytul.split(p.akcent);
  const czas = czasCzytania(p);
  const oferta = ofertaPoradnika(p);
  const spis = [...p.sekcje.map((s) => ({ h: s.h, i: id(s.h) })), { h: "Najczęstsze pytania", i: "pytania" }];

  return (
    <>
      <Header />
      <main className="pt-16 print:pt-0">
        <Breadcrumbs
          href={href}
          items={[
            { label: "Strefa wiedzy", href: "/strefa-wiedzy" },
            { label: p.tytul },
          ]}
        />

        <section className="pt-12 pb-8">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
            <div>
              <span className="section-label">Strefa wiedzy</span>
              <h1 className="h1-artykulu mt-4 text-left">
                {przed}
                <span className="text-accent">{p.akcent}</span>
                {po}
              </h1>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-gray-600 dark:text-gray-400">{p.lead}</p>
              <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
                {czas} min czytania · zaktualizowano <time dateTime={zmiana}>{dataPl(zmiana)}</time>
              </p>
            </div>
            <div className="print:hidden" aria-hidden="true">
              <IlustracjaPoradnika motyw={p.ilustracja} />
            </div>
          </div>
        </section>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 px-6 pb-20 lg:grid-cols-[13rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:px-8">
          <nav aria-label="Spis treści" className="order-2 mb-8 lg:order-none lg:row-span-2 lg:mb-0 print:hidden">
            <div className="lg:sticky lg:top-24">
              <p className="section-label mb-3">Spis treści</p>
              <ol className="space-y-1.5 border-l border-gray-200 text-sm dark:border-gray-800">
                {spis.map((s) => (
                  <li key={s.i}>
                    <a href={`#${s.i}`} className="-ml-px block border-l border-transparent py-0.5 pl-3 text-gray-600 transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent dark:text-gray-400">
                      {s.h}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="order-1 mb-8 max-w-[44rem] empty:hidden [&>*]:!my-0 lg:order-none lg:col-start-2">
            {oferta && <RamkaOferty {...oferta} />}
          </div>

          <article className="order-3 min-w-0 max-w-[44rem] lg:order-none lg:col-start-2">
            {p.sekcje.map((s) => (
              <RevealOnScroll key={s.h} as="section" className="mt-12 first:mt-0">
                <h2 id={id(s.h)} className="scroll-mt-24 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {s.h}
                </h2>
                <Tresc s={s} />
              </RevealOnScroll>
            ))}

            <RevealOnScroll className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900/50 print:hidden">
              <p className="section-label">Dalej</p>
              <h2 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">{p.cta.tytul}</h2>
              <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">{p.cta.opis}</p>
              <Link href={p.cta.href} className="btn-primary mt-4 inline-flex">
                {p.cta.przycisk}
              </Link>
            </RevealOnScroll>

            <FaqSekcja pytania={p.faq} sciezka={href} className="mt-14 scroll-mt-24" />

            {p.powiazane.length > 0 && (
              <RevealOnScroll className="mt-14 print:hidden">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Powiązane</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {p.powiazane.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className="block rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-800 transition hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent focus-visible:border-accent dark:border-gray-800 dark:text-gray-200">
                        {r.tytul}
                      </Link>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            )}

            <div className="mt-14 print:hidden">
              <PrevNextArticle currentHref={href} />
            </div>
          </article>
        </div>

        <div className="print:hidden">
          <CTA naglowek="Masz podobną sprawę w firmie?" />
        </div>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.tytul,
            description: p.opis,
            datePublished: p.opublikowano,
            dateModified: zmiana,
            author: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
            publisher: { "@type": "Organization", name: "Fluxlab", url: "https://fluxlab.pl" },
            mainEntityOfPage: `https://fluxlab.pl${href}`,
          }),
        }}
      />
    </>
  );
}
