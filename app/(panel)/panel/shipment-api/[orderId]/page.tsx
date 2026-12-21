import { Suspense } from "react";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import ShipmentTrackingPage from "@/Presentation/Panel/ShipmentApi/ShipmentTrackingPage";

type PageProps = {
  params: Promise<{ orderId: string }>;
};

async function ShipmentTrackingContent({ params }: PageProps) {
  const { orderId } = await params;
  return <ShipmentTrackingPage orderId={Number(orderId)} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<PlaceholderPage title="در حال بارگذاری..." />}>
      <ShipmentTrackingContent params={params} />
    </Suspense>
  );
}
