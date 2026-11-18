import StockOutboundPage, {
  type StockOutboundPageSearchParams,
} from "@/presentation/Panel/StockOutbound/StockOutboundPage";

type PageProps = {
  searchParams: Promise<StockOutboundPageSearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  return <StockOutboundPage searchParams={params} />;
}
