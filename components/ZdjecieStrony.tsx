import { podpisyZdjec } from "@/lib/zdjecia-podpisy";
import { zdjecieStrony } from "@/lib/zdjecia-mapa";
import { ALT } from "@/components/ZdjecieArtykulu";

export default function ZdjecieStrony({ slug }: { slug: string }) {
  const f = zdjecieStrony[slug];
  if (!f) return null;
  return (
    <figure data-poza-reklama="" className="mx-auto mt-10 max-w-3xl px-6">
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
          loading="lazy"
          decoding="async"
          className="aspect-[21/9] w-full rounded-2xl object-cover"
        />
      </picture>
      {podpisyZdjec[f] && (
        <figcaption
          className="mt-2 text-xs text-gray-500 dark:text-white/50 [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: podpisyZdjec[f] }}
        />
      )}
    </figure>
  );
}
