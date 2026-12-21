import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("kawiarni");

export default function Page() {
  return <StronaBranzowa slug="kawiarni" />;
}
