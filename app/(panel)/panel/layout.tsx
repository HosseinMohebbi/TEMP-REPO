import { Suspense } from "react";
import PanelAuthFallback from "@/Presentation/Panel/PanelAuthFallback";
import PanelAuthLayout from "@/Presentation/Panel/PanelAuthLayout";

export default function PanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={<PanelAuthFallback />}>
      <PanelAuthLayout>{children}</PanelAuthLayout>
    </Suspense>
  );
}
