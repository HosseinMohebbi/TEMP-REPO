import { Pencil } from "lucide-react";

type EditButtonForTableProps = {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const EditButtonForTable = ({
  onClick,
  label = "ویرایش",
  disabled = false,
  title,
  ariaLabel,
  className = "",
}: EditButtonForTableProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors ${
        disabled
          ? "opacity-50"
          : "cursor-pointer hover:bg-sky-100"
      } ${className}`.trim()}
    >
      <Pencil className="size-3.5" aria-hidden strokeWidth={1.8} />
      {label}
    </button>
  );
};

export default EditButtonForTable;
