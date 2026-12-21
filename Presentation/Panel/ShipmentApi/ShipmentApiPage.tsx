import { Suspense } from "react";
import ShipmentApiList from "@/Presentation/Panel/ShipmentApi/ShipmentApiList";

export type ShipmentApiPageSearchParams = {
  page?: string;
  pageCount?: string;
  orderCodeQuery?: string;
  phoneQuery?: string;
  peopleGroupId?: string;
};

type ShipmentApiPageProps = {
  searchParams: Promise<ShipmentApiPageSearchParams>;
};

const ShipmentApiFallback = () => {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center text-sm text-muted shadow-sm">
      در حال بارگذاری سفارش‌ها...
    </div>
  );
};

const ShipmentApiPage = ({ searchParams }: ShipmentApiPageProps) => {
  return (
    <div className="space-y-5">
      <Suspense fallback={<ShipmentApiFallback />}>
        <ShipmentApiList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default ShipmentApiPage;
