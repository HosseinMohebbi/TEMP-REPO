import { connection } from "next/server";
import type { ReactNode } from "react";
import { GetProductOrderPanelService } from "@/Application/Products/Services/GetProductOrderPanelService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import PricingContainer from "./PricingContainer";
import ProductOptions from "./ProductOptions";
import ProductPageHeader from "./ProductPageHeader";
import ProvidersContainer from "./ProvidersContainer";

export type ProductOrderPanelSearchParams = {
  providerId?: string | string[];
  colorId?: string | string[];
  sizeUnitId?: string | string[];
  count?: string | string[];
};

export type ProductOrderPanelProps = {
  productId: number;
  searchParams: ProductOrderPanelSearchParams;
  children: ReactNode;
  className?: string;
};

const ProductOrderPanel = async ({
  productId,
  searchParams,
  children,
  className = "",
}: ProductOrderPanelProps) => {
  await connection();

  let panel;

  try {
    panel = await new GetProductOrderPanelService(new HttpServer()).Get({
      ProductId: productId,
      ProviderId: searchParams.providerId,
      ColorId: searchParams.colorId,
      SizeUnitId: searchParams.sizeUnitId,
      Count: searchParams.count,
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error &&
      (error as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw error;
    }

    return (
      <div className={className}>
        <div className="min-w-0 space-y-5">
          {children}
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error instanceof Error
              ? error.message
              : "بارگذاری اطلاعات سفارش ناموفق بود."}
          </p>
          <ProductPageHeader />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22.4rem)] xl:grid-cols-[minmax(0,1fr)_minmax(17.6rem,25.6rem)] ${className}`}
    >
      <div className="min-w-0 space-y-5">
        {children}
        <ProvidersContainer
          providers={panel.Providers}
          error={panel.ProvidersError}
        />
        {!panel.HasSelectedProvider ? (
          <section className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <p className="text-sm text-muted">
              لطفا تامین کننده مورد نظر خود را انتخاب کنید
            </p>
          </section>
        ) : panel.ColorsError ? (
          <section className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {panel.ColorsError}
            </p>
          </section>
        ) : (
          <ProductOptions colors={panel.Colors} sizes={panel.Sizes} />
        )}
      </div>

      <aside className="lg:sticky lg:top-4 lg:self-start">
        <PricingContainer panel={panel} />
      </aside>
    </div>
  );
};

export default ProductOrderPanel;
