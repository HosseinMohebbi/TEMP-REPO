"use client";

import { useState } from "react";
import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import CommitmentsSection, {
  COMMITMENTS_COUNT,
} from "@/Presentation/Panel/Cart/CommitmentsSection";
import CreateOrderButton from "@/Presentation/Panel/Cart/CreateOrderButton";
import DeliveryAddressSection from "@/Presentation/Panel/Cart/DeliveryAddressSection";
import FinancialDetails from "@/Presentation/Panel/Cart/FinancialDetails";
import type { CartItemDisplay } from "@/Presentation/Panel/Cart/SelectedItemsList";

export type FinalizeOrderStepProps = {
  items: CartItemDisplay[];
  orderTotal: number;
  walletTotal: number;
  requesterTotal: number;
  serviceTotal: number;
  payableTotal: number;
  onBack: () => void;
  onOrderSuccess: (result: CreateOrderOutputDTO) => void;
};

const FinalizeOrderStep = ({
  items,
  orderTotal,
  walletTotal,
  requesterTotal,
  serviceTotal,
  payableTotal,
  onBack,
  onOrderSuccess,
}: FinalizeOrderStepProps) => {
  const [checked, setChecked] = useState<boolean[]>(() =>
    Array.from({ length: COMMITMENTS_COUNT }, () => false),
  );
  const [commitmentsError, setCommitmentsError] = useState<string | null>(null);

  const allCommitmentsAccepted = checked.every(Boolean);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          نهایی کردن سفارش
        </h2>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 items-center justify-center rounded-2xl bg-brand-soft px-4 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80"
        >
          بازگشت به سبد خرید
        </button>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
        <div className="min-w-0 space-y-4">
          <section className="overflow-x-auto rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <h3 className="mb-3 text-base font-bold text-foreground">
              اقلام انتخاب شده
            </h3>
            <table className="w-full min-w-[36rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="px-2 py-2 text-right font-medium">نام کالا</th>
                  <th className="px-2 py-2 text-right font-medium">
                    تأمین‌کننده
                  </th>
                  <th className="px-2 py-2 text-right font-medium">سایز</th>
                  <th className="px-2 py-2 text-right font-medium">رنگ</th>
                  <th className="px-2 py-2 text-right font-medium">تعداد</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={`${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`}
                    className="border-b border-border/70 last:border-b-0"
                  >
                    <td className="px-2 py-3 text-foreground">
                      {item.productName}
                    </td>
                    <td className="px-2 py-3 text-foreground">
                      {item.providerName}
                    </td>
                    <td className="px-2 py-3 text-foreground">
                      {item.sizeName}
                    </td>
                    <td className="px-2 py-3 text-foreground">
                      {item.colorName}
                    </td>
                    <td className="px-2 py-3 text-foreground">
                      {toPersianDigits(String(item.count))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <CommitmentsSection
            checked={checked}
            error={commitmentsError}
            onChange={(index, value) => {
              setChecked((previous) => {
                const next = [...previous];
                next[index] = value;
                return next;
              });
              setCommitmentsError(null);
            }}
          />

          <DeliveryAddressSection />
        </div>

        <aside className="space-y-3 lg:sticky lg:top-4">
          <FinancialDetails
            orderTotal={orderTotal}
            walletTotal={walletTotal}
            requesterTotal={requesterTotal}
            serviceTotal={serviceTotal}
            payableTotal={payableTotal}
          />

          <CreateOrderButton
            label="ثبت سفارش"
            acceptTerms={allCommitmentsAccepted}
            address={{
              ReceiverName: "",
              ReceiverPhoneNumber: "",
              CityId: 0,
              ProvinceId: 0,
              PostalCode: "",
              Address: "",
            }}
            onSuccess={onOrderSuccess}
            onBeforeSubmit={() => {
              if (!allCommitmentsAccepted) {
                setCommitmentsError(
                  "برای ثبت سفارش باید همه تعهدات را بپذیرید.",
                );
                return false;
              }
              setCommitmentsError(null);
              return true;
            }}
          />
        </aside>
      </div>
    </div>
  );
};

export default FinalizeOrderStep;
