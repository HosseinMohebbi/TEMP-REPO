import type { GetProductOrderPanelProviderServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import ProviderCard from "./ProviderCard";

export type ProvidersContainerProps = {
  providers: GetProductOrderPanelProviderServiceOutputDTO[];
  error?: string | null;
  className?: string;
};

const ProvidersContainer = ({
  providers,
  error = null,
  className = "",
}: ProvidersContainerProps) => {
  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          منابع تأمین این کالا
        </h2>
        <span className="text-sm text-muted">
          (منبع مناسب را برای ثبت درخواست انتخاب کنید)
        </span>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {!error && providers.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted">
          منبع تأمینی برای این کالا یافت نشد.
        </p>
      ) : null}

      {!error && providers.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {providers.map((provider) => (
            <ProviderCard
              key={provider.Id}
              name={provider.Name}
              inStock={provider.InStock}
              maxOrderCount={provider.MaxOrdersCount}
              creditWalletBalance={provider.AvailableBalance}
              ApplicantPayable={provider.ApplicantPrice}
              selected={provider.Selected}
              href={provider.Href}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default ProvidersContainer;
