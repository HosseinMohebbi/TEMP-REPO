import AdminStockPage, {
  type AdminStockPageSearchParams,
} from "@/Presentation/Panel/AdminStock/AdminStockPage";

type PageProps = {
  searchParams: Promise<AdminStockPageSearchParams>;
};

export default function Page({ searchParams }: PageProps) {
  return <AdminStockPage searchParams={searchParams} />;
}
