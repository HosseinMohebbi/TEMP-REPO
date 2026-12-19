import {
  GetCartBillService,
  type GetCartBillServiceOutputDTO,
} from "@/Application/Carts/Services/GetCartBillService";
import type { GetCartPageServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartPageServiceOutputDTO";
import { GetCartPageService } from "@/Application/Carts/Services/GetCartPageService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import FinancialSection from "@/Presentation/Panel/Cart/FinancialSection";
import SelectedItemsList from "@/Presentation/Panel/Cart/SelectedItemsList";

export default async function CartPage() {
  let cartPage: GetCartPageServiceOutputDTO;

  try {
    cartPage = await new GetCartPageService(new HttpServer()).Get();
  } catch (error) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        {error instanceof Error
          ? error.message
          : "بارگذاری سبد خرید ناموفق بود."}
      </p>
    );
  }

  if (cartPage.Items.length === 0) {
    return <EmptyCart />;
  }

  let bill: GetCartBillServiceOutputDTO | null = null;
  let billError: string | null = null;

  try {
    bill = await new GetCartBillService(new HttpServer()).Get();
  } catch (error) {
    billError =
      error instanceof Error
        ? error.message
        : "بارگذاری صورتحساب سبد خرید ناموفق بود.";
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,28rem)]">
      <SelectedItemsList items={cartPage.Items} className="min-w-0" />

      {bill ? (
        <FinancialSection
          className="lg:sticky lg:top-4"
          bill={bill}
          confirmDisabled={cartPage.Items.length === 0}
        />
      ) : (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 lg:sticky lg:top-4">
          {billError}
        </p>
      )}
    </div>
  );
}
