import { Suspense } from "react";
import PanelAuthFallback from "@/presentation/Panel/PanelAuthFallback";
import PanelAuthLayout from "@/presentation/Panel/PanelAuthLayout";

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
