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
      <ReviewCheckoutForm
        review={review}
        orderDetail={<OrderDetail items={review.Items} />}
        needyPeople={<NeedyPeopleSection rows={review.NeedyPeopleRows} />}
        pricing={<PricingSection bill={review.Bill} error={review.BillError} />}
      />
    </div>
  );
}
