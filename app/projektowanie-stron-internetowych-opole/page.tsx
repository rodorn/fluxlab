import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("opole");

export default function Page() {
  return <StronaMiasta slug="opole" />;
}
