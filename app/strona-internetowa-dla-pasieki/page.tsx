import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("pasieki");

export default function Page() {
  return <StronaBranzowa slug="pasieki" />;
}
