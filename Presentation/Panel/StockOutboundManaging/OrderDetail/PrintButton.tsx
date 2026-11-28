import { FileText } from "lucide-react";

type PrintButtonProps = {
  className?: string;
  label?: string;
};

const PrintButton = ({
  className = "",
  label = "چاپ حواله",
}: PrintButtonProps) => {
  return (
    <button
      type="button"
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#076159] px-5 text-sm font-bold text-white transition-colors hover:bg-[#065048] ${className}`}
    >
      <span>{label}</span>
      <FileText className="size-4 shrink-0" aria-hidden />
    </button>
  );
};

export default PrintButton;
