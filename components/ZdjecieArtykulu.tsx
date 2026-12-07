import { zdjecieTekstu } from "@/lib/zdjecia-mapa";

const ALT: Record<string, string> = {
  procesy: "Biurko o zmroku z laptopem pokazującym schemat przepływu procesów",
  crm: "Tablet z tablicą lejka sprzedaży na biurku przy oknie",
  narzedzia: "Biurko z laptopem, kalkulatorem i notatnikiem z wykresami",
  badania: "Laptop z wykresami i lupa na wydrukach raportu",
  poczta: "Laptop ze skrzynką odbiorczą i stos kopert na biurku",
  ai: "Monitor z siecią świecących punktów w ciemnym gabinecie",
  ksef: "Biurko księgowej ze stosem faktur, kalkulatorem i laptopem",
  sprzedaz: "Laptop z rosnącym wykresem sprzedaży na stole spotkań",
  wideo: "Stanowisko do montażu wideo z kamerą i osią czasu na laptopie",
};

export default function ZdjecieArtykulu({ slug, szeroko }: { slug: string; szeroko?: boolean }) {
  const f = zdjecieTekstu[slug];
  if (!f) return null;
  return (
    <figure className={`mx-auto mt-6 px-6 ${szeroko ? "max-w-5xl lg:px-8" : "max-w-3xl"}`}>
      <picture>
        <source
          type="image/avif"
          srcSet={`/zdjecia/${f}-480.avif 480w, /zdjecia/${f}-960.avif 960w`}
          sizes="(min-width: 768px) 768px, 100vw"
        />
        <source
          type="image/webp"
          srcSet={`/zdjecia/${f}-480.webp 480w, /zdjecia/${f}-960.webp 960w`}
          sizes="(min-width: 768px) 768px, 100vw"
        />
        <img
          src={`/zdjecia/${f}-960.webp`}
          alt={ALT[f] ?? ""}
          width={960}
          height={640}
          fetchPriority="high"
          decoding="async"
          className="aspect-[21/9] w-full rounded-2xl object-cover"
        />
      </picture>
    </figure>
  );
}
