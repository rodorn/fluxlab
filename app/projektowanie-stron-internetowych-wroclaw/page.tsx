import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("wroclaw");

export default function Page() {
  return <StronaMiasta slug="wroclaw" />;
}
