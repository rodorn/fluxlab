/** Data „Ostatnia aktualizacja” z /regulamin. Zapisujemy ją przy zamówieniu razem z godziną zgody. */
export const WERSJA_REGULAMINU = "2026-11-04";

/** Metadane Stripe potwierdzające zgodę klienta. */
export const zgodaRegulaminu = () => ({
  regulamin: new Date().toISOString(),
  regulamin_wersja: WERSJA_REGULAMINU,
});
