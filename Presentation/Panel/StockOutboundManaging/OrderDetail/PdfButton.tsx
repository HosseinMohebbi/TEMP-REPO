import { FileText } from "lucide-react";

type PdfButtonProps = {
  className?: string;
  label?: string;
};

const PdfButton = ({
  className = "",
  label = "دریافت PDF",
}: PdfButtonProps) => {
  return (
    <button
      type="button"
      className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 text-sm font-bold text-[#076159] transition-colors hover:bg-surface ${className}`}
    >
      <span>{label}</span>
      <FileText className="size-4 shrink-0" aria-hidden />
    </button>
  );
};

export default PdfButton;
