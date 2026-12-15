export async function stripe(sciezka: string, body?: URLSearchParams) {
  const r = await fetch(`https://api.stripe.com/v1/${sciezka}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      ...(body && { "Content-Type": "application/x-www-form-urlencoded" }),
    },
    body,
  });
  const dane = await r.json();
  if (!r.ok) throw new Error(dane?.error?.message ?? `Stripe ${r.status}`);
  return dane;
}

/** Kwota brutto opłaconej sesji Checkout (amount_total / 100) albo null, gdy sesji nie ma lub nie jest opłacona. */
export async function kwotaBruttoSesji(id?: string): Promise<number | null> {
  if (!id || !/^cs_[A-Za-z0-9_]+$/.test(id)) return null;
  try {
    const s = await stripe(`checkout/sessions/${id}`);
    if (
      s.payment_status !== "paid" &&
      s.payment_status !== "no_payment_required"
    )
      return null;
    return typeof s.amount_total === "number" ? s.amount_total / 100 : null;
  } catch {
    return null;
  }
}
