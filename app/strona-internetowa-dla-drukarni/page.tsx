import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("drukarni");

export default function Page() {
  return <StronaBranzowa slug="drukarni" />;
}
