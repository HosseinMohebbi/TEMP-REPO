import type { GetProductsCountByProvidersItemServiceOutputDTO } from "@/Application/Carts/Services/GetProductsCountByProvidersService";
import MinProductCountProgressBar from "./MinProductCountProgressBar";

type MinProductCountProgressBarsProps = {
  items: GetProductsCountByProvidersItemServiceOutputDTO[];
};

export default function MinProductCountProgressBars({
  items,
}: MinProductCountProgressBarsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <div className="space-y-4">
        {items.map((item) => (
          <MinProductCountProgressBar
            key={`${item.DepositWalletId}-${item.ProviderId}`}
            providerName={item.ProviderName}
            min={item.Min}
            count={item.Count}
          />
        ))}
      </div>
    </section>
  );
}
