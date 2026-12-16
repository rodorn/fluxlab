import { Instrument_Serif } from "next/font/google";

const szeryf = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/** Druga część: po przecinku, a bez przecinka dwa ostatnie słowa. */
function podzial(slowa: string[]) {
  const przecinek = slowa.findIndex((s) => s.endsWith(","));
  if (przecinek >= 0 && przecinek < slowa.length - 1) return przecinek + 1;
  return Math.max(1, slowa.length - 2);
}

/** H1 w HTML od razu; słowa wjeżdżają kolejno wyłącznie przez CSS (opacity/transform). */
export default function NaglowekSklada({ tekst }: { tekst: string }) {
  const slowa = tekst.split(" ");
  const od = podzial(slowa);
  return (
    <h1 className="h1-waga text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
      {slowa.map((s, i) => (
        <span key={i} className={i >= od ? szeryf.className : undefined}>
          {i === od && <br className="hidden sm:inline" />}
          <span
            className={
              i >= od ? `h1-sklada h1-szeryf ${szeryf.className}` : "h1-sklada"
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
