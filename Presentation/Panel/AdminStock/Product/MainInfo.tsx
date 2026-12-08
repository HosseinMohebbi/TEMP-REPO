import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type Props = {
  productName: string;
  productCode: string;
};

const MainInfo = ({ productName, productCode }: Props) => {
  return (
    <div className="space-y-1.5">
      <h1 className="text-xl font-bold text-foreground sm:text-2xl">
        {toPersianDigits(productName || "—")}
      </h1>
      <p className="text-sm font-medium tracking-wide text-muted">
        {productCode.trim() || "—"}
      </p>
    </div>
  );
};

export default MainInfo;
