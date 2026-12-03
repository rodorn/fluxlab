import type { Metadata } from "next";
import WidgetOpinii from "@/components/WidgetOpinii";
import { widgetOpiniiInfo } from "@/lib/leady/rdzen";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Opinie klientów",
  robots: { index: false, follow: false },
};

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const w = /^[A-Za-z0-9_-]{16,64}$/.test(token)
    ? await widgetOpiniiInfo(token)
    : null;
  return (
    <>
      <style>
        {
          "html,body{background:transparent!important;margin:0}body>*:not(main){display:none!important}"
        }
      </style>
      <main>
        {w ? (
          <WidgetOpinii u={w.u} google={w.google} osadzony />
        ) : (
          <p style={{ font: "14px system-ui", color: "#888", padding: 8 }}>
            Widget jest wyłączony.
          </p>
        )}
      </main>
    </>
  );
}
