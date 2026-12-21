import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("piekarni");

export default function Page() {
  return <StronaBranzowa slug="piekarni" />;
}
