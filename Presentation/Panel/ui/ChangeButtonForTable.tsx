import { KeyRound } from "lucide-react";

type ChangeButtonForTableProps = {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const ChangeButtonForTable = ({
  onClick,
  label,
  disabled = false,
  title = "تغییر رمز عبور",
  ariaLabel = "تغییر رمز عبور",
  className = "",
}: ChangeButtonForTableProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-lg bg-amber-50 text-amber-700 transition-colors ${
        label ? "gap-1.5 px-3 py-1.5 text-xs font-medium" : "p-2"
      } ${
        disabled
          ? "opacity-50"
          : "cursor-pointer hover:bg-amber-100"
      } ${className}`.trim()}
    >
      <KeyRound className="size-3.5" aria-hidden strokeWidth={1.8} />
      {label ? <span>{label}</span> : null}
    </button>
  );
};

export default ChangeButtonForTable;
