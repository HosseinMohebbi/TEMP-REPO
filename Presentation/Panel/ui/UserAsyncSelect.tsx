"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Select,
  useSelectContext,
  type SelectComponentProps,
  type SelectOption,
} from "react-next-select";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { SearchUsersService } from "@/Application/Users/Services/SearchUsersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import "react-next-select/style.css";

type UserSelectOption = SelectOption & {
  value: number;
  label: string;
};

export type UserAsyncSelectProps = {
  label: string;
  value: number | null;
  onChange: (userId: number | null) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
  isInvalid?: boolean;
};

const toSelectOption = (
  userId: number,
  label: string,
  description: string,
): UserSelectOption => ({
  value: userId,
  label,
  description: description ? toPersianDigits(description) : undefined,
});

function UserSelectSingleValue(
  props: SelectComponentProps<UserSelectOption>,
) {
  const { inputValue, isOpen } = useSelectContext<UserSelectOption>();

  if (isOpen || inputValue) {
    return null;
  }

  return <div className="rns__single-value">{props.children}</div>;
}

export default function UserAsyncSelect({
  label,
  value,
  onChange,
  placeholder = "انتخاب یا جستجوی کاربر...",
  required = false,
  disabled = false,
  validationMessage,
  isInvalid = false,
}: UserAsyncSelectProps) {
  const [selectedUser, setSelectedUser] = useState<UserSelectOption | null>(
    null,
  );
  const [searchError, setSearchError] = useState<string | null>(null);

  const displayedUser = useMemo(() => {
    if (value == null || value <= 0) {
      return null;
    }

    if (selectedUser?.value === value) {
      return selectedUser;
    }

    return toSelectOption(value, `کاربر ${toPersianDigits(value)}`, "");
  }, [selectedUser, value]);

  useEffect(() => {
    if (value == null || value <= 0 || selectedUser?.value === value) {
      return;
    }

    let cancelled = false;

    const loadSelectedUser = async () => {
      try {
        const option = await new SearchUsersService(
          new HttpClient(),
        ).GetOption(value);

        if (cancelled) {
          return;
        }

        setSelectedUser(
          toSelectOption(option.UserId, option.Label, option.Description),
        );
      } catch {
        if (!cancelled) {
          setSelectedUser(
            toSelectOption(value, `کاربر ${toPersianDigits(value)}`, ""),
          );
        }
      }
    };

    void loadSelectedUser();

    return () => {
      cancelled = true;
    };
  }, [selectedUser?.value, value]);

  const loadOptions = useCallback(async (inputValue: string) => {
    try {
      setSearchError(null);
      const users = await new SearchUsersService(new HttpClient()).Search({
        Query: inputValue,
      });

      return users.map((user) =>
        toSelectOption(user.UserId, user.Label, user.Description),
      );
    } catch (loadError) {
      setSearchError(
        loadError instanceof Error
          ? loadError.message
          : "جستجوی کاربران ناموفق بود.",
      );
      return [];
    }
  }, []);

  return (
    <div className="flex w-full flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      <Select<UserSelectOption>
        loadOptions={loadOptions}
        defaultOptions
        debounceMs={300}
        isSearchable
        isClearable={Boolean(displayedUser)}
        isDisabled={disabled}
        isInvalid={isInvalid}
        value={displayedUser}
        placeholder={placeholder}
        noOptionsMessage={() => searchError || "کاربری یافت نشد"}
        loadingMessage={() => "در حال جستجو..."}
        color="#0f5f56"
        borderColor="#e5e7eb"
        radius={8}
        size="md"
        menuPortalTarget={
          typeof document !== "undefined" ? document.body : null
        }
        menuPlacement="auto"
        components={{
          SingleValue: UserSelectSingleValue,
        }}
        styles={{
          menuPortal: (base) => ({
            ...base,
            zIndex: 200,
          }),
        }}
        onChange={(nextValue) => {
          const option = Array.isArray(nextValue) ? null : (nextValue ?? null);
          setSelectedUser(option);
          onChange(option?.value ?? null);
        }}
      />
      {isInvalid && validationMessage ? (
        <span className="text-xs text-red-500">{validationMessage}</span>
      ) : null}
    </div>
  );
}
