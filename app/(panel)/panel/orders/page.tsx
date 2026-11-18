import OrdersPage, {
  type OrdersPageSearchParams,
} from "@/presentation/Panel/Orders/OrdersPage";

type PageProps = {
  searchParams: Promise<OrdersPageSearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  return <OrdersPage searchParams={params} />;
}
