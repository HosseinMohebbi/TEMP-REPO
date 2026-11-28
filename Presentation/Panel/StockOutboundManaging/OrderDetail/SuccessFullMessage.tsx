import { toPersianDigits } from "@/Application/utils/toPersianDigits";

type SuccessFullMessageProps = {
  voucherNumber: string | number;
  title?: string;
};

const SuccessIcon = () => (
  <span
    className="flex size-16 items-center justify-center rounded-full bg-[#076159] text-white shadow-md"
    aria-hidden
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-8"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </span>
);

const SuccessFullMessage = ({
  voucherNumber,
  title = "صدور حواله خروج انبار با موفقیت انجام شد.",
}: SuccessFullMessageProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6 text-center sm:py-8">
      <SuccessIcon />
      <h2 className="text-base font-bold text-foreground sm:text-lg">
        {title}
      </h2>
      <p className="text-sm text-muted">
        شماره حواله: {toPersianDigits(voucherNumber)}
      </p>
    </div>
  );
};

export default SuccessFullMessage;
