import { Package, Truck, Inbox, Boxes } from "lucide-react";
import { GetInventoryStatusesService } from "@/Application/Stocks/Services/GetInventoryStatusesService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import CountCard from "@/Presentation/Panel/AdminStock/CountCard";

const AdminStockStatusCards = async () => {
  let orderableCount = 0;
  let currentCount = 0;
  let outboundCount = 0;
  let inboundCount = 0;

  try {
    const statuses = await new GetInventoryStatusesService(
      new HttpServer(),
    ).GetStatuses();

    orderableCount = statuses.TotalAvailable;
    currentCount = statuses.TotalInStockCount;
    outboundCount = statuses.TotalSendCount;
    inboundCount = statuses.TotalReceiptCount;
  } catch {
    // Count cards stay at zero when statuses are unavailable.
  }

  const countCards = [
    {
      title: "تعداد کالای قابل سفارش",
      count: orderableCount,
      color: "bg-[#e8f1f8]",
      icon: <Boxes className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "موجودی فعلی",
      count: currentCount,
      color: "bg-[#f8efe6]",
      icon: <Package className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "تعداد ارسال شده تا کنون",
      count: outboundCount,
      color: "bg-[#f3eef8]",
      icon: <Truck className="size-5" strokeWidth={1.8} />,
    },
    {
      title: "تعداد رسید شده تا کنون",
      count: inboundCount,
      color: "bg-[#e8f3ef]",
      icon: <Inbox className="size-5" strokeWidth={1.8} />,
    },
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {countCards.map((card) => (
        <CountCard
          key={card.title}
          title={card.title}
          count={card.count}
          color={card.color}
          icon={card.icon}
        />
      ))}
    </div>
  );
};

export default AdminStockStatusCards;
