import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StronaGlowna from "@/components/StronaGlowna";
import { WARIANTY_HAKA, type WariantHaka } from "@/lib/warianty-haka";

export const dynamicParams = false;

export function generateStaticParams() {
  return WARIANTY_HAKA.map((wariant) => ({ wariant }));
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default async function Page({ params }: { params: Promise<{ wariant: string }> }) {
  const { wariant } = await params;
  if (!WARIANTY_HAKA.includes(wariant as WariantHaka)) notFound();
  return <StronaGlowna wariant={wariant as WariantHaka} />;
}
