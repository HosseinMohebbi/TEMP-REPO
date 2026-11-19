import { Suspense } from "react";
import StockOutboundPage, {
  type StockOutboundPageSearchParams,
} from "@/presentation/Panel/StockOutbound/StockOutboundPage";

type PageProps = {
  searchParams: Promise<StockOutboundPageSearchParams>;
};

const StockOutboundFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری...
  </div>
);

async function StockOutboundContent({ searchParams }: PageProps) {
  const params = await searchParams;
  return <StockOutboundPage searchParams={params} />;
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<StockOutboundFallback />}>
      <StockOutboundContent searchParams={searchParams} />
    </Suspense>
  );
}
