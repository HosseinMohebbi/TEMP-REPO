import { Suspense } from "react";
import ReviewPage from "@/Presentation/Panel/Cart/Review/ReviewPage";

const ReviewFallback = () => (
  <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
    در حال بارگذاری نهایی کردن سفارش...
  </div>
);

export default function PanelCartReviewPage() {
  return (
    <Suspense fallback={<ReviewFallback />}>
      <ReviewPage />
    </Suspense>
  );
}
