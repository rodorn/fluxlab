/** Wspólne ustawienia Checkout: okres próbny, treści po polsku, odzyskiwanie porzuconych płatności. */
export const DNI_PROBY = 14;

/** To samo zdanie w Checkout, przy przycisku, w koszyku i na stronie po zakupie. */
export const BEZ_PROBY =
  "Płacisz od razu za pierwszy miesiąc. Rezygnujesz jednym mailem w dowolnym dniu, a za niewykorzystane dni zwracamy pieniądze.";

/** Abonament do tej kwoty netto miesięcznie startuje bez karty. */
export const LIMIT_BEZ_KARTY = 100;

export function opcjeCheckout(
  p: URLSearchParams,
  abonament: boolean,
  zaCoPlaci: string,
  bezKarty = false,
  proba = true,
) {
  if (abonament && !proba) {
    p.set("payment_method_collection", "always");
    p.set("custom_text[submit][message]", BEZ_PROBY);
  } else if (abonament) {
    p.set("subscription_data[trial_period_days]", String(DNI_PROBY));
    if (bezKarty) {
      p.set("payment_method_collection", "if_required");
      p.set(
        "subscription_data[trial_settings][end_behavior][missing_payment_method]",
        "cancel",
      );
      p.set(
        "custom_text[submit][message]",
        `${DNI_PROBY} dni za darmo, bez podawania karty. Przed końcem próby przypomnimy Ci mailem. Jeśli nie dodasz karty, abonament sam wygaśnie.`,
      );
    } else {
      p.set("payment_method_collection", "always");
      p.set(
        "custom_text[submit][message]",
        `${DNI_PROBY} dni za darmo. Karta zostanie obciążona dopiero po okresie próbnym, rezygnujesz jednym mailem w dowolnym momencie.`,
      );
    }
  }
  p.set(
    "custom_text[after_submit][message]",
    `${zaCoPlaci} Fakturę VAT wystawimy na dane podane w tym formularzu.`,
  );
  p.set("allow_promotion_codes", "true");
  p.set("expires_at", String(Math.floor(Date.now() / 1000) + 24 * 3600 - 300));
  p.set("after_expiration[recovery][enabled]", "true");
}
