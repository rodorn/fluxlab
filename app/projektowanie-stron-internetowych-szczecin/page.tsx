import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("szczecin");

export default function Page() {
  return <StronaMiasta slug="szczecin" />;
}
