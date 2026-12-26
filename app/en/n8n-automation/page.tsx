import type { Metadata } from "next";
import Link from "next/link";
import FormularzEn from "@/components/FormularzEn";

const HREF = "/en/n8n-automation";
const TITLE = "n8n automation services, fixed prices | Fluxlab";
const DESCRIPTION =
  "We build n8n workflows and API integrations: CRM, ERP, databases and online stores. Self-hosted or cloud. Fixed price from 790 PLN net, agreed before we start.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: HREF,
    languages: { pl: "/n8n", en: HREF, "x-default": HREF },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: HREF,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
};

const KARTA =
  "rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/60";

const PRICES = [
  [
    "Simple workflow",
    "790–1,500 PLN",
    "Two systems, one direction, e.g. a web form that creates a CRM record and sends an alert.",
  ],
  [
    "Starter set",
    "2,400 PLN",
    "n8n on your own server, three workflows, failure alerts and the first month of support.",
  ],
  [
    "Complex workflow",
    "1,500–3,500 PLN",
    "Several systems, conditions, custom code or an AI assistant answering from your documents.",
  ],
];

const EXAMPLES = [
  [
    "Over 10,000",
    "listings reviewed per day without manual work",
    "Finding cars worth buying",
    "The system collects offers daily, scores them and creates tasks for the team only for those worth checking.",
  ],
  [
    "8 steps",
    "of a form filled in automatically",
    "Leasing application filled from the CRM",
    "Customer and car data moves from Pipedrive through 8 steps of the application. It stops before submission, so a person checks it and sends it.",
  ],
];

const FAQ = [
  [
    "Who owns the workflows?",
    "You do. n8n runs on your server or your cloud account, and you get the full configuration.",
  ],
  [
    "Can you move our automations from Zapier or Make?",
    "Yes. Most scenarios can be rebuilt in n8n, and we simplify them along the way.",
  ],
  [
    "How do we work together?",
    "In writing. You describe the process, we reply by email with scope, price and timeline. Work starts after you accept them.",
  ],
];

export default function Page() {
  return (
    <div lang="en">
      <header className="container-wide flex items-center justify-between py-5">
        <Link
          href="/"
          className="text-xl font-bold text-gray-900 dark:text-white"
        >
          fluxlab
        </Link>
        <Link
          href="/n8n"
          hrefLang="pl"
          lang="pl"
          className="text-sm text-accent underline underline-offset-2"
        >
          Polski
        </Link>
      </header>

      <main id="tresc" className="pb-16">
        <section className="container-wide pb-14 pt-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="h1-strony mb-5">n8n automation services</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We connect your CRM, ERP, databases and any API in n8n, so nobody
              copies data by hand. Workflows from 790 PLN net, with the price
              fixed before we start.
            </p>
            <FormularzEn id="form-en" />
          </div>
        </section>

        <section className="container-wide pb-14">
          <div className="mx-auto max-w-4xl">
            <h2 className="h2-sekcji mb-6">What we do</h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              <li>Workflows that link CRM, ERP, databases and any API.</li>
              <li>Webhooks and custom logic in JavaScript or Python.</li>
              <li>Self-hosted n8n or n8n Cloud. Your data stays with you.</li>
              <li>
                Direct API integration between two systems, one way: 299–990
                PLN.
              </li>
            </ul>

            <h2 className="h2-sekcji mb-6 mt-14">Prices, net</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {PRICES.map(([t, c, o]) => (
                <div key={t} className={KARTA}>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {t}
                  </h3>
                  <p className="mt-2 text-xl font-bold text-accent">{c}</p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {o}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Prices in Polish zloty (PLN). Self-hosted n8n licence 0 PLN,
              server 30–90 PLN per month, optional support 190 PLN per month.
            </p>

            <h2 className="h2-sekcji mb-3 mt-14">Automations already running</h2>
            <p className="mb-6 text-gray-600 dark:text-gray-400">
              Built by Paweł Iwanek, who will also run your project. Both are
              custom code, not n8n. Sample n8n workflows, lead scoring and price
              monitoring, are{" "}
              <a
                href="https://github.com/rodorn/fluxlab-n8n-lead-workflow"
                target="_blank"
                rel="noopener"
                className="text-accent underline underline-offset-2"
              >
                on GitHub
              </a>
              .
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {EXAMPLES.map(([l, lo, t, o]) => (
                <div key={t} className={KARTA}>
                  <p className="text-2xl font-bold text-accent">{l}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {lo}
                  </p>
                  <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
                    {t}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {o}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="h2-sekcji mb-6 mt-14">Questions</h2>
            <dl className="space-y-5">
              {FAQ.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-semibold text-gray-900 dark:text-white">
                    {q}
                  </dt>
                  <dd className="mt-1 text-gray-600 dark:text-gray-300">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-center">
              <a href="#form-en" className="btn-primary inline-block">
                Get a free quote
              </a>
            </p>
          </div>
        </section>
      </main>

      <div
        role="contentinfo"
        className="container-wide border-t border-gray-200 py-8 text-center text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400"
      >
        Paweł Iwanek (FluxLab), ul. Żołnierska 10/36, 20-801 Lublin, Poland, tax
        ID (NIP) 7123336008.{" "}
        <a href="mailto:pawel@fluxlab.pl" className="text-accent underline">
          pawel@fluxlab.pl
        </a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "n8n automation services",
            serviceType: "Business process automation",
            description: DESCRIPTION,
            inLanguage: "en",
            url: `https://fluxlab.pl${HREF}`,
            provider: { "@id": "https://fluxlab.pl/#organization" },
            offers: {
              "@type": "Offer",
              price: "790",
              priceCurrency: "PLN",
              description: "Simple workflow, from, net",
            },
          }),
        }}
      />
    </div>
  );
}
