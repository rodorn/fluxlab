import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("sklepu-zoologicznego");

export default function Page() {
  return <StronaBranzowa slug="sklepu-zoologicznego" />;
}
