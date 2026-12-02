import { Trash2 } from "lucide-react";

type DeletButtonForTableProps = {
  onClick?: () => void;
  label?: string;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const DeletButtonForTable = ({
  onClick,
  label = "حذف",
  disabled = false,
  title,
  ariaLabel,
  className = "",
}: DeletButtonForTableProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors ${
        disabled
          ? "opacity-50"
          : "cursor-pointer hover:bg-red-100"
      } ${className}`.trim()}
    >
      <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
      {label}
    </button>
  );
};

export default DeletButtonForTable;
