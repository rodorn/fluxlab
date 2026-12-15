/** H1 w HTML od razu; słowa wjeżdżają kolejno wyłącznie przez CSS (opacity/transform). */
export default function NaglowekSklada({
  tekst,
  wyroznione = [],
}: {
  tekst: string;
  /** Słowa w kolorze akcentu (ten sam krój i waga), bez kresek i gradientu. */
  wyroznione?: string[];
}) {
  const slowa = tekst.split(" ");
  return (
    <h1 className="h1-waga text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
      {slowa.map((s, i) => (
        <span key={i}>
          <span
            className={`h1-sklada${wyroznione.includes(s) ? " text-accent" : ""}`}
            style={{ animationDelay: `${Math.round((i * 400) / Math.max(slowa.length - 1, 1))}ms` }}
          >
            {s}
          </span>
          {i < slowa.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
