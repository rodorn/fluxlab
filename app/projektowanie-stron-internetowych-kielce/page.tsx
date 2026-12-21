import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("kielce");

export default function Page() {
  return <StronaMiasta slug="kielce" />;
}
