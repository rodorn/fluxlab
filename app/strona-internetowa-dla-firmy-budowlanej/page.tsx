import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("firmy-budowlanej");

export default function Page() {
  return <StronaBranzowa slug="firmy-budowlanej" />;
}
