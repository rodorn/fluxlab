import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("podologa");

export default function Page() {
  return <StronaBranzowa slug="podologa" />;
}
