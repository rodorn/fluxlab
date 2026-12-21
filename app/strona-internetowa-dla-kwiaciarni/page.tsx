import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("kwiaciarni");

export default function Page() {
  return <StronaBranzowa slug="kwiaciarni" />;
}
