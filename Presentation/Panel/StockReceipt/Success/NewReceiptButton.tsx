import Link from "next/link";
import { Plus } from "lucide-react";

type NewReceiptButtonProps = {
  className?: string;
  label?: string;
  href?: string;
};

const NewReceiptButton = ({
  className = "",
  label = "ثبت رسید جدید",
  href = "/panel/lot-editor",
}: NewReceiptButtonProps) => {
  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 text-sm font-bold text-[#076159] transition-colors hover:bg-surface ${className}`}
    >
      <Plus className="size-4 shrink-0" aria-hidden />
      <span>{label}</span>
    </Link>
  );
};

export default NewReceiptButton;
