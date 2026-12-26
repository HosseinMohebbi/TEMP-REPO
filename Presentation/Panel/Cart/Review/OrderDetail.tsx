import { Package } from "lucide-react";
import type { GetCartReviewPageItemServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import StepTitleBox from "@/Presentation/Panel/createnewproduct/StepTitleBox";
import OrderDetailTable from "@/Presentation/Panel/Cart/Review/OrderDetailTable";

type Props = {
  items: GetCartReviewPageItemServiceOutputDTO[];
  className?: string;
};

const OrderDetail = ({ items, className = "" }: Props) => {
  return (
    <section
      className={`w-full rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <StepTitleBox
        title="جزئیات سفارش"
        icon={<Package className="size-5" />}
      />

      <OrderDetailTable items={items} />
    </section>
  );
};

export default OrderDetail;
