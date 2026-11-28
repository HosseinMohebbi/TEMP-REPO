import { Suspense } from "react";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import Content from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/Content";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<PlaceholderPage title="در حال بارگذاری..." />}>
      <Content params={params} />
    </Suspense>
  );
}
