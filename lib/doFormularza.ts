/** Wpisuje tekst z narzędzia do opisu w formularzu na tej stronie, przewija do niego
 *  i ustawia kursor w polu kontaktu. Bez formularza na stronie: szkic trafia
 *  do formularza na stronie głównej. */
export function doFormularza(tekst: string) {
  const widoczne = [
    ...document.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>(
      'textarea[name="message"], input[name="message"]',
    ),
  ].filter((p) => p.offsetParent !== null);
  const pole = widoczne.find((p) => p instanceof HTMLTextAreaElement) ?? widoczne[0];
  const formularz = pole?.form;
  if (!pole || !formularz) {
    try {
      localStorage.setItem("fluxlab_szkic", JSON.stringify({ kontakt: "", message: tekst }));
    } catch {}
    window.location.href = "/#kontakt";
    return;
  }
  pole.value = pole instanceof HTMLInputElement ? tekst.replace(/\s*\n\s*/g, "; ") : tekst;
  pole.dispatchEvent(new Event("input", { bubbles: true }));
  const kontakt = formularz.elements.namedItem("kontakt");
  (kontakt instanceof HTMLElement ? kontakt : formularz).scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => {
    if (kontakt instanceof HTMLInputElement) kontakt.focus({ preventScroll: true });
  }, 600);
}
