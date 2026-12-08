import DetailItem from "@/Presentation/Panel/AdminStock/Product/DetailItem";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type Props = {
  Items: {
    title: string;
    value: string | string[];
  }[];
  Description: string;
  Details: string;
};

const DetailsContainer = ({ Items, Description, Details }: Props) => {
  return (
    <div className="space-y-5">
      <div className="grid gap-x-8 sm:grid-cols-2">
        {Items.map((item) => (
          <DetailItem key={item.title} title={item.title} value={item.value} />
        ))}
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted">توضیحات برای فروشگاه</p>
        <p className="text-sm leading-7 text-foreground">
          {toPersianDigits(Description.trim() || "—")}
        </p>
      </div>

      <div className="rounded-2xl bg-[#e8f3ef] px-4 py-3">
        <p className="text-sm text-muted">مشخصات فنی کالا</p>
        <p className="mt-1 text-sm font-semibold text-foreground">
          {toPersianDigits(Details.trim() || "—")}
        </p>
      </div>
    </div>
  );
};

export default DetailsContainer;
