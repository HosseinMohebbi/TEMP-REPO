import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type OtherOptionsProps = {
  specifics?: string;
  productUnit?: string;
  className?: string;
};

const OtherOptions = ({
  specifics = "نو، سالم و قابل استفاده",
  productUnit = "تکی",
  className = "",
}: OtherOptionsProps) => {
  return (
    <div
      className={`rounded-2xl bg-surface px-4 py-4 text-sm text-foreground sm:px-5 ${className}`}
    >
      <p>
        <span className="font-bold">مشخصات فنی:</span>{" "}
        <span>{toPersianDigits(specifics)}</span>
      </p>
      <p className="mt-2">
        <span className="font-bold">نوع بسته:</span>{" "}
        <span>{toPersianDigits(productUnit)}</span>
      </p>
    </div>
  );
};

export default OtherOptions;
