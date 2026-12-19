import { GetProductsCountByProvidersService } from "@/Application/Carts/Services/GetProductsCountByProvidersService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import MinProductCountProgressBars from "@/Presentation/Panel/Shop/MinProductCountProgressBars";

export default async function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let items: Awaited<
    ReturnType<GetProductsCountByProvidersService["Get"]>
  >["Items"] = [];

  try {
    const result = await new GetProductsCountByProvidersService(
      new HttpServer(),
    ).Get();
    items = result.Items;
  } catch {
    items = [];
  }

  return (
    <div className="space-y-5">
      <MinProductCountProgressBars items={items} />
      {children}
    </div>
  );
}
