import { Suspense } from "react";
import { Package, Truck } from "lucide-react";
import CountCard from "@/Presentation/Panel/Orders/CountCard";
import OrdersFallback from "@/Presentation/Panel/Orders/OrdersFallback";
import OrdersList from "@/Presentation/Panel/Orders/OrdersList";
import { DocumentIcon } from "@/Presentation/Svgs/DocumentIcon";
import { ShieldIcon } from "@/Presentation/Svgs/ShieldIcon";

const COUNT_CARDS = [
  {
    title: "کل سفارش های دریافتی",
    count: 20,
    color: "bg-[#e8f3ef]",
    subText: "تمام سفارش‌های ثبت‌شده",
    icon: <DocumentIcon className="size-5" />,
  },
  {
    title: "تعداد سفارش های در انتظار مدیر انبار",
    count: 3,
    color: "bg-[#f3eef8]",
    subText: "نیازمند تایید حواله",
    icon: <ShieldIcon className="size-5" />,
  },
  {
    title: "تعداد سفارش های در انتظار انباردار",
    count: 3,
    color: "bg-[#f8efe6]",
    subText: "در انتظار ثبت حواله خروج",
    icon: <Package className="size-5" strokeWidth={1.8} />,
  },
  {
    title: "تعداد سفارش های آماده ارسال",
    count: 3,
    color: "bg-[#e8f1f8]",
    subText: "در انتظار ثبت کد رهگیری",
    icon: <Truck className="size-5" strokeWidth={1.8} />,
  },
] as const;

export type OrdersPageSearchParams = {
  page?: string;
  pageCount?: string;
  searchQuery?: string;
  orderNumber?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
};

type OrdersPageProps = {
  searchParams: Promise<OrdersPageSearchParams>;
};

const OrdersPage = ({ searchParams }: OrdersPageProps) => {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {COUNT_CARDS.map((card) => (
          <CountCard
            key={card.title}
            title={card.title}
            count={card.count}
            color={card.color}
            icon={card.icon}
            subText={card.subText}
          />
        ))}
      </div>

      <Suspense fallback={<OrdersFallback />}>
        <OrdersList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default OrdersPage;
