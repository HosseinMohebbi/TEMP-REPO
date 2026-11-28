import { Suspense } from "react";
import StockOutboundManagingPage, {
  type StockOutboundManagingPageSearchParams,
} from "@/Presentation/Panel/StockOutboundManaging/StockOutboundManagingPage";

type PageProps = {
  searchParams: Promise<StockOutboundManagingPageSearchParams>;
};

const StockOutboundManagingFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری...
  </div>
);

async function StockOutboundManagingContent({ searchParams }: PageProps) {
  const params = await searchParams;
  return <StockOutboundManagingPage searchParams={params} />;
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<StockOutboundManagingFallback />}>
      <StockOutboundManagingContent searchParams={searchParams} />
    </Suspense>
  );
}
