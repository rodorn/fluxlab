import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("stowarzyszenia");

export default function Page() {
  return <StronaBranzowa slug="stowarzyszenia" />;
}
