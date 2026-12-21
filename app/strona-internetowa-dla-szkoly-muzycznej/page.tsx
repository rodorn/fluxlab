import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("szkoly-muzycznej");

export default function Page() {
  return <StronaBranzowa slug="szkoly-muzycznej" />;
}
