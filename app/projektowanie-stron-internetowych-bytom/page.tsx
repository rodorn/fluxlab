import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("bytom");

export default function Page() {
  return <StronaMiasta slug="bytom" />;
}
