const LACZNIK = /^(któr[aey]|którzy|co|że|bo|aby|żeby|gdy|kiedy|zanim|jak|gdzie)$/i;

/** Druga część: po przecinku (łącznik zostaje w pierwszej linii), a bez przecinka dwa ostatnie słowa. */
function podzial(slowa: string[]) {
  const przecinek = slowa.findIndex((s) => s.endsWith(","));
  if (przecinek >= 0 && przecinek < slowa.length - 1) {
    const od = przecinek + 1;
    return LACZNIK.test(slowa[od]) && od < slowa.length - 1 ? od + 1 : od;
  }
  return Math.max(1, slowa.length - 2);
}

/** H1 w HTML od razu; słowa wjeżdżają kolejno wyłącznie przez CSS (opacity/transform). */
export default function NaglowekSklada({ tekst }: { tekst: string }) {
  const slowa = tekst.split(" ");
  const od = podzial(slowa);
  return (
    <h1 className="h1-waga text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
      {slowa.map((s, i) => (
        <span key={i} className={i >= od ? "szeryf-ciag" : undefined}>
          {i === od && <br className="hidden sm:inline" />}
          <span
            data-t={s}
            className={
              i >= od ? "h1-sklada h1-szeryf" : "h1-sklada"
            }
            style={{
              animationDelay: `${Math.round((i * 400) / Math.max(slowa.length - 1, 1))}ms`,
            }}
          >
            {s}
          </span>
          {i < slowa.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
