import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Mail firmowy we własnej domenie: koszt i test | Fluxlab",
  description:
    "Ile kosztuje poczta firmowa w Google Workspace, Microsoft 365 i Zoho, które trzy wpisy w DNS decydują o spamie i jak sprawdzić swoją domenę w 10 sekund.",
  alternates: { canonical: "/mail-firmowy" },
  openGraph: {
    title: "Mail firmowy we własnej domenie: koszt i test | Fluxlab",
    description:
      "Ceny skrzynek w domenie, SPF, DKIM i DMARC jednym zdaniem każde oraz darmowy test domeny bez rejestracji.",
    locale: "pl_PL",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, mail firmowy we własnej domenie",
      },
    ],
  },
};

const faqItems = [
  {
    question: "Ile kosztuje mail firmowy?",
    answer:
      "Google Workspace Business Starter 31,50 zł, Microsoft 365 Business Basic 6,07 €, a Zoho Mail Lite 0,90 € netto miesięcznie za osobę przy umowie rocznej. Do tego opłata za domenę.",
  },
  {
    question: "Czy da się mieć mail firmowy za darmo?",
    answer:
      "Zoho Mail ma darmowy plan do 5 osób, ale bez IMAP, więc tylko w przeglądarce i aplikacji Zoho. Domenę i tak trzeba opłacić.",
  },
  {
    question: "Czym poczta firmowa różni się od Gmaila?",
    answer:
      "Działa w twojej domenie, więc chronią ją SPF, DKIM i DMARC. W Gmailu domena nie jest twoja.",
  },
  {
    question: "Dlaczego nasze maile trafiają do spamu?",
    answer:
      "Najczęściej brakuje DKIM albo DMARC. Gmail od 2024, a Outlook od 2025 roku odrzucają albo odkładają taką pocztę.",
  },
];

const tekst = { color: "var(--article-text)", lineHeight: 1.7 };

export default function MailFirmowy() {
  return (
    <>
      <Header />
      <main
        className="container-wide"
        style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: "6.5rem 1.5rem 4rem",
        }}
      >
        <Breadcrumbs href="/mail-firmowy"
          items={[{ label: "Mail firmowy", href: "/mail-firmowy" }]}
        />

        <p className="section-label mb-3">Usługa</p>
        <h1 className="h1-strony mb-6">
          Mail firmowy we własnej domenie: koszt, konfiguracja i test, czy nie
          wpada do spamu
        </h1>
        <p style={{ ...tekst, fontSize: "1.05rem" }}>
          Adres w stylu biuro@twoja-firma.pl wymaga domeny i skrzynki u dostawcy
          poczty. O tym, czy maile dochodzą, decydują trzy wpisy w DNS domeny.
        </p>

        <div
          style={{
            margin: "2rem 0",
            padding: "1.25rem 1.5rem",
            background: "var(--article-box)",
            border: "1px solid var(--article-box-border)",
            borderRadius: 12,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <strong style={{ fontSize: "1.05rem" }}>
              Czy Twoja poczta wpada do spamu?
            </strong>
            <div style={{ color: "var(--article-muted)", fontSize: "0.9rem" }}>
              Test SPF, DKIM i DMARC w 10 sekund, bez rejestracji.
            </div>
          </div>
          <Link
            href="/audyt-poczty"
            className="btn-primary"
            style={{ padding: "0.7rem 1.5rem", whiteSpace: "nowrap" }}
          >
            Sprawdź domenę
          </Link>
        </div>

        <h2 className="h2-sekcji mt-10 mb-3">Ile kosztuje skrzynka</h2>
        <p style={tekst}>
          Google Workspace Business Starter kosztuje 31,50 zł, Microsoft 365
          Business Basic 6,07 €, a Zoho Mail Lite 0,90 € netto miesięcznie za
          osobę przy umowie rocznej (cenniki z 8.10.2026).
        </p>

        <h2 className="h2-sekcji mt-10 mb-3">Co ustawić, żeby maile dochodziły</h2>
        <p style={tekst}>
          SPF to lista serwerów, które mogą wysyłać pocztę z Twojej domeny. DKIM
          podpisuje każdą wiadomość. DMARC mówi serwerom odbiorców, co zrobić z
          mailem, który nie przeszedł tych dwóch sprawdzeń, i chroni przed{" "}
          <Link
            href="/strefa-wiedzy/podszywanie-sie-pod-firmowy-email"
            style={{ textDecoration: "underline" }}
          >
            podszywaniem się pod Twój adres
          </Link>
          .
        </p>

        <p style={{ ...tekst, marginTop: "1rem" }}>
          Nie chcesz szukać, co wpisać? Za 19 zł netto dostajesz{" "}
          <Link
            href="/spf-dkim-dmarc"
            className="font-semibold text-accent"
            style={{ textDecoration: "underline" }}
          >
            gotowe rekordy SPF i DMARC dla Twojej domeny z instrukcją
          </Link>
          , a klucz DKIM ustawiasz według kroków dla swojego dostawcy.
        </p>

        <h2 className="h2-sekcji mt-10 mb-3">Jak sprawdzić własną domenę</h2>
        <p style={tekst}>
          Wpisz domenę w{" "}
          <Link href="/audyt-poczty" style={{ textDecoration: "underline" }}>
            darmowym audycie poczty
          </Link>
          , a po 10 sekundach zobaczysz, którego wpisu brakuje i co dokładnie
          dopisać w DNS.
        </p>

        <h2 className="h2-sekcji mt-10 mb-3">Najczęstsze pytania</h2>
        <div style={{ marginTop: "1rem" }}>
          {faqItems.map((item, i) => (
            <details
              key={i}
              style={{ borderBottom: "1px solid var(--article-box-border)", padding: "0.85rem 0" }}
            >
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>
                {item.question}
              </summary>
              <p
                style={{
                  color: "var(--article-muted)",
                  lineHeight: 1.7,
                  marginTop: "0.5rem",
                }}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <CTA naglowek="Sprawdź, czy Twoja poczta firmowa jest ustawiona bez błędów" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </>
  );
}
