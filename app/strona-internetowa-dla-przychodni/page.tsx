import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("przychodni");

export default function Page() {
  return <StronaBranzowa slug="przychodni" />;
}
