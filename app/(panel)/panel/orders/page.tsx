import OrdersPage, {
  type OrdersPageSearchParams,
} from "@/Presentation/Panel/Orders/OrdersPage";

type PageProps = {
  searchParams: Promise<OrdersPageSearchParams>;
};

export default function Page({ searchParams }: PageProps) {
  return <OrdersPage searchParams={searchParams} />;
}
