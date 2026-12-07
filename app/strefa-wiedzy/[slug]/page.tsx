import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PoradnikArtykul from "@/components/PoradnikArtykul";
import { poradnikPoSlugu, wszystkiePoradniki } from "@/lib/poradniki";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return wszystkiePoradniki.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = poradnikPoSlugu((await params).slug);
  if (!p) return {};
  const tytul = `${p.tytul} | Fluxlab`;
  return {
    title: tytul,
    description: p.opis,
    alternates: { canonical: `/strefa-wiedzy/${p.slug}` },
    openGraph: {
      title: tytul,
      description: p.opis,
      locale: "pl_PL",
      type: "article",
      publishedTime: p.opublikowano,
      images: [{ url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: p.tytul }],
    },
  };
}

export default async function Page({ params }: Props) {
  const p = poradnikPoSlugu((await params).slug);
  if (!p) notFound();
  return <PoradnikArtykul p={p} />;
}
