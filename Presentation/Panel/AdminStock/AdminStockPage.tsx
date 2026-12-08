import { Suspense } from "react";
import AdminStockFallback from "@/Presentation/Panel/AdminStock/AdminStockFallback";
import AdminStockList from "@/Presentation/Panel/AdminStock/AdminStockList";
import AdminStockStatusCards from "@/Presentation/Panel/AdminStock/AdminStockStatusCards";

export type AdminStockPageSearchParams = {
  page?: string;
  pageCount?: string;
  searchQuery?: string;
  productName?: string;
  productCode?: string;
};

type AdminStockPageProps = {
  searchParams: Promise<AdminStockPageSearchParams>;
};

const statusCardsFallback = (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {Array.from({ length: 4 }).map((_, index) => (
      <div
        key={index}
        className="h-[7.5rem] animate-pulse rounded-2xl border border-border/60 bg-surface"
      />
    ))}
  </div>
);

const AdminStockPage = ({ searchParams }: AdminStockPageProps) => {
  return (
    <div className="space-y-5">
      <Suspense fallback={statusCardsFallback}>
        <AdminStockStatusCards />
      </Suspense>

      <Suspense fallback={<AdminStockFallback />}>
        <AdminStockList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminStockPage;
