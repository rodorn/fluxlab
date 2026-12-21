import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("zabrze");

export default function Page() {
  return <StronaMiasta slug="zabrze" />;
}
