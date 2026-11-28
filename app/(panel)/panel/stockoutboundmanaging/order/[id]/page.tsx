import { Suspense } from "react";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";
import Content from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/Content";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ success?: string }>;
};

export default function Page({ params, searchParams }: PageProps) {
  return (
    <Suspense fallback={<PlaceholderPage title="در حال بارگذاری..." />}>
      <Content params={params} searchParams={searchParams} />
    </Suspense>
  );
}
