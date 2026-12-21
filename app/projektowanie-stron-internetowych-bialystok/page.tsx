import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("bialystok");

export default function Page() {
  return <StronaMiasta slug="bialystok" />;
}
