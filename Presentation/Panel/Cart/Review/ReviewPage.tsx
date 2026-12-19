import Link from "next/link";
import type { GetCartReviewPageServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import { GetCartReviewPageService } from "@/Application/Carts/Services/GetCartReviewPageService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import NeedyPeopleSection from "@/Presentation/Panel/Cart/Review/NeedyPeopleSection";
import OrderDetail from "@/Presentation/Panel/Cart/Review/OrderDetail";
import PricingSection from "@/Presentation/Panel/Cart/Review/PricingSection";
import ReviewCheckoutForm from "@/Presentation/Panel/Cart/Review/ReviewCheckoutForm";

export default async function ReviewPage() {
  let review: GetCartReviewPageServiceOutputDTO;

  try {
    review = await new GetCartReviewPageService(new HttpServer()).Get();
  } catch (error) {
    return (
      <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
        {error instanceof Error
          ? error.message
          : "بارگذاری صفحه نهایی کردن سفارش ناموفق بود."}
      </p>
    );
  }

  if (review.Items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          نهایی کردن سفارش
        </h2>
        <Link
          href="/panel/cart"
          className="inline-flex h-10 items-center justify-center rounded-2xl bg-brand-soft px-4 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80"
        >
          بازگشت به سبد خرید
        </Link>
      </div>

      <ReviewCheckoutForm
        review={review}
        orderDetail={<OrderDetail items={review.Items} />}
        needyPeople={<NeedyPeopleSection rows={review.NeedyPeopleRows} />}
        pricing={<PricingSection bill={review.Bill} error={review.BillError} />}
      />
    </div>
  );
}
