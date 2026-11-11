import { StoragePositionsPage } from "@/Presentation/admin/stocks/StoragePositionsPage";

type StoragePositionsRouteProps = {
  params: Promise<{
    stockId: string;
  }>;
};

export default async function AdminWarehouseStoragePositionsPage({
  params,
}: StoragePositionsRouteProps) {
  const { stockId } = await params;
  const parsedStockId = Number(stockId);

  if (!Number.isFinite(parsedStockId) || parsedStockId <= 0) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        شناسه انبار نامعتبر است.
      </p>
    );
  }

  return <StoragePositionsPage stockId={parsedStockId} />;
}
