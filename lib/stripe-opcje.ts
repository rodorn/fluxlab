/** Wspólne ustawienia Checkout: okres próbny, treści po polsku, odzyskiwanie porzuconych płatności. */
export const DNI_PROBY = 14;

export function opcjeCheckout(
  p: URLSearchParams,
  abonament: boolean,
  zaCoPlaci: string,
) {
  if (abonament) {
    p.set("subscription_data[trial_period_days]", String(DNI_PROBY));
    p.set("payment_method_collection", "always");
    p.set(
      "custom_text[submit][message]",
      `${DNI_PROBY} dni za darmo. Karta zostanie obciążona dopiero po okresie próbnym, rezygnujesz jednym mailem w dowolnym momencie.`,
    );
  }
  p.set(
    "custom_text[after_submit][message]",
    `${zaCoPlaci} Fakturę VAT wystawimy na dane podane w tym formularzu.`,
  );
  p.set("consent_collection[promotions]", "auto");
  p.set("expires_at", String(Math.floor(Date.now() / 1000) + 3600));
  p.set("after_expiration[recovery][enabled]", "true");
}
