import { FileSpreadsheet } from "lucide-react";

const ExcelExportButton = () => {
  return (
    <button
      type="button"
      disabled
      title="به‌زودی"
      className="inline-flex h-[42px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-brand bg-white px-4 text-sm font-medium text-brand opacity-70 sm:w-auto"
    >
      <FileSpreadsheet className="size-4" aria-hidden strokeWidth={2} />
      خروجی اکسل
    </button>
  );
};

export default ExcelExportButton;
