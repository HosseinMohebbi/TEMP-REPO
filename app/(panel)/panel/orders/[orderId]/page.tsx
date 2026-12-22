import { Suspense } from "react";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import OrderDetailPage from "@/Presentation/Panel/Orders/OrderDetailPage";

type PageProps = {
  params: Promise<{ orderId: string }>;
};

async function OrderDetailContent({ params }: PageProps) {
  const { orderId } = await params;
  return <OrderDetailPage orderId={Number(orderId)} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<PlaceholderPage title="در حال بارگذاری..." />}>
      <OrderDetailContent params={params} />
    </Suspense>
  );
}
