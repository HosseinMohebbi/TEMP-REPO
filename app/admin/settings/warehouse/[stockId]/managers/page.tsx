import {
  StockManagersPage,
  type StockManagerRole,
} from "@/Presentation/admin/stocks/StockManagersPage";

type ManagersRouteProps = {
  params: Promise<{
    stockId: string;
  }>;
  searchParams: Promise<{
    role?: string;
  }>;
};

function resolveRole(role: string | undefined): StockManagerRole {
  return role === "storekeeper" ? "storekeeper" : "manager";
}

export default async function AdminWarehouseManagersPage({
  params,
  searchParams,
}: ManagersRouteProps) {
  const { stockId } = await params;
  const { role } = await searchParams;
  const parsedStockId = Number(stockId);

  if (!Number.isFinite(parsedStockId) || parsedStockId <= 0) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        شناسه انبار نامعتبر است.
      </p>
    );
  }

  return (
    <StockManagersPage stockId={parsedStockId} role={resolveRole(role)} />
  );
}
