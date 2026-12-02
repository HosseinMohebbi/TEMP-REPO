type SwitchButtonProps = {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  className?: string;
  activeLabel?: string;
  inactiveLabel?: string;
  showLabel?: boolean;
};

const SwitchButton = ({
  checked,
  onChange,
  disabled = false,
  className = "",
  activeLabel = "فعال",
  inactiveLabel = "غیرفعال",
  showLabel = true,
}: SwitchButtonProps) => {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-2 ${className}`.trim()}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-brand" : "bg-border"
        }`}
      >
        <span
          className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
            checked ? "start-6" : "start-1"
          }`}
        />
      </span>
      {showLabel ? (
        <span className="text-xs text-muted">
          {checked ? activeLabel : inactiveLabel}
        </span>
      ) : null}
    </label>
  );
};

export default SwitchButton;
