"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
} from "react";
import { createPortal } from "react-dom";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";

type DropDownOption = {
  name: string;
  id: number;
};

type MultiSelectDropDownProps = {
  label: string;
  name: string;
  placeholder: string;
  options: DropDownOption[];
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
};

const MENU_MAX_HEIGHT = 224;

const isNestedRecord = (
  value: CreateProductFormDataValue | undefined,
): value is Record<string, string | number | number[]> =>
  value != null && typeof value === "object" && !Array.isArray(value);

const getSelectedIds = (
  state: CreateProductFormData,
  name: string,
  secondName?: string,
): number[] => {
  const raw = state[name];

  if (secondName) {
    if (isNestedRecord(raw)) {
      const nested = raw[secondName];
      return Array.isArray(nested)
        ? nested.filter((item) => typeof item === "number")
        : [];
    }

    return [];
  }

  if (Array.isArray(raw)) {
    return raw.filter((item) => typeof item === "number");
  }

  return [];
};

const setSelectedIds = (
  setter: Dispatch<SetStateAction<CreateProductFormData>>,
  name: string,
  secondName: string | undefined,
  nextIds: number[],
) => {
  setter((prev) => {
    if (secondName) {
      const existing = prev[name];
      const nested = isNestedRecord(existing) ? existing : {};

      return {
        ...prev,
        [name]: {
          ...nested,
          [secondName]: nextIds,
        },
      };
    }

    return {
      ...prev,
      [name]: nextIds,
    };
  });
};

const MultiSelectDropDown = ({
  label,
  name,
  placeholder,
  options,
  state,
  setter,
  className,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
}: MultiSelectDropDownProps) => {
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const [mounted, setMounted] = useState(false);

  const selectedIds = getSelectedIds(state, name, secondName);
  const isEmpty = selectedIds.length === 0;
  const isInvalid = required && isEmpty;
  const showValidation = touched && isInvalid;

  const selectedLabels = options
    .filter((option) => selectedIds.includes(option.id))
    .map((option) => option.name);

  const displayText =
    selectedLabels.length > 0 ? selectedLabels.join("، ") : placeholder;

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) {
      return;
    }

    const updatePosition = () => {
      const button = buttonRef.current;
      if (!button) {
        return;
      }

      const rect = button.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const openUpward =
        spaceBelow < MENU_MAX_HEIGHT + 12 && spaceAbove > spaceBelow;
      const availableHeight = Math.max(
        120,
        Math.min(
          MENU_MAX_HEIGHT,
          openUpward ? spaceAbove - 12 : spaceBelow - 12,
        ),
      );

      setMenuStyle({
        position: "fixed",
        left: rect.left,
        width: rect.width,
        maxHeight: availableHeight,
        zIndex: 10000,
        ...(openUpward
          ? {
              top: "auto",
              bottom: window.innerHeight - rect.top + 6,
            }
          : {
              top: rect.bottom + 6,
              bottom: "auto",
            }),
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, options.length, selectedIds.length]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const close = () => {
      setIsOpen(false);
      setTouched(true);
    };

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      close();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const toggleOption = (optionId: number) => {
    if (disabled) {
      return;
    }

    const nextIds = selectedIds.includes(optionId)
      ? selectedIds.filter((id) => id !== optionId)
      : [...selectedIds, optionId];

    setSelectedIds(setter, name, secondName, nextIds);
  };

  const menu =
    isOpen && mounted
      ? createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            style={menuStyle}
            className="overflow-y-auto rounded-lg border border-border bg-white p-1.5 shadow-lg"
          >
            {options.length === 0 ? (
              <p className="px-2.5 py-2 text-sm text-muted">موردی یافت نشد.</p>
            ) : (
              options.map((option) => {
                const checked = selectedIds.includes(option.id);

                return (
                  <label
                    key={option.id}
                    className="flex cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-brand-soft"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleOption(option.id)}
                      className="mt-0.5 size-4 shrink-0 accent-brand"
                    />
                    <span className="min-w-0 flex-1 whitespace-normal break-words leading-5">
                      {option.name}
                    </span>
                  </label>
                );
              })
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      ref={rootRef}
      className={`relative flex w-full flex-col gap-1.5 ${className ?? ""}`}
    >
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>

      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-invalid={showValidation}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => {
          if (disabled) {
            return;
          }

          if (isOpen) {
            setTouched(true);
            setIsOpen(false);
            return;
          }

          setIsOpen(true);
        }}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-white px-3.5 py-2.5 text-start text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70"
      >
        <span
          className={`min-w-0 flex-1 truncate ${
            isEmpty ? "text-muted" : "text-foreground"
          }`}
        >
          {displayText}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-4 shrink-0 text-muted transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {menu}

      <input
        type="hidden"
        name={secondName ? `${name}.${secondName}` : name}
        value={selectedIds.join(",")}
        readOnly
      />

      {showValidation && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </div>
  );
};

export default MultiSelectDropDown;
