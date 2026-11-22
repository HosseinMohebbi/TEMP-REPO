import { Suspense } from "react";
import PageContent, {
  type ShopSearchParams,
} from "@/Presentation/Panel/Shop/PageContent";

type PageProps = {
  searchParams: Promise<ShopSearchParams>;
};

const ShopFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری فروشگاه...
  </div>
);

async function ShopContent({ searchParams }: PageProps) {
  const params = await searchParams;
  return <PageContent searchParams={params} />;
}

export default function PanelShopPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}
