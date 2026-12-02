"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import SearchAndFilters, {
  type UserPickerFilters,
} from "./SearchAndFilters";
import SelectedUsers from "./SelectedUsers";
import UserContainter from "./UserContainter";

type UserPickerProps = {
  label: string;
  name: string;
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  className?: string;
  secondName?: string;
  required?: boolean;
  disabled?: boolean;
  validationMessage?: string;
};

const DEFAULT_FILTERS: UserPickerFilters = {
  SearchQuery: "",
  IsActive: "true",
  PageSize: 10,
};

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
        ? nested.filter((item): item is number => typeof item === "number")
        : [];
    }

    return [];
  }

  if (Array.isArray(raw)) {
    return raw.filter((item): item is number => typeof item === "number");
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

export default function UserPicker({
  label,
  name,
  state,
  setter,
  className,
  secondName,
  required = false,
  disabled = false,
  validationMessage,
}: UserPickerProps) {
  const [touched, setTouched] = useState(false);
  const [filters, setFilters] = useState<UserPickerFilters>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<UserPickerFilters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [users, setUsers] = useState<GetAllUsersItemServiceOutputDTO[]>([]);
  const [selectedUsersMap, setSelectedUsersMap] = useState<
    Record<number, GetAllUsersItemServiceOutputDTO>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedIds = getSelectedIds(state, name, secondName);
  const isEmpty = selectedIds.length === 0;
  const isInvalid = required && isEmpty;
  const showValidation = touched && isInvalid;

  const selectedUsers = useMemo(
    () =>
      selectedIds.map(
        (id) =>
          selectedUsersMap[id] ?? {
            Id: id,
            FirstName: "",
            LastName: "",
            NationalId: "",
            PhoneNumber: "",
            UserName: `کاربر ${id}`,
            IsActive: true,
          },
      ),
    [selectedIds, selectedUsersMap],
  );

  const loadUsers = useCallback(
    async (targetPage: number, nextFilters: UserPickerFilters) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetAllUsersService(new HttpClient()).GetAll({
          SearchQuery: nextFilters.SearchQuery.trim() || undefined,
          IsActive:
            nextFilters.IsActive === ""
              ? undefined
              : nextFilters.IsActive === "true",
          Page: targetPage,
          PageSize: nextFilters.PageSize,
        });

        setUsers(result.Items);
        setPage(result.Page);
        setTotalPages(Math.max(result.TotalPages, 1));
        setSelectedUsersMap((current) => {
          const next = { ...current };
          for (const user of result.Items) {
            if (selectedIds.includes(user.Id)) {
              next[user.Id] = user;
            }
          }
          return next;
        });
      } catch (loadError) {
        setUsers([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "جستجوی کاربران ناموفق بود.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [selectedIds],
  );

  useEffect(() => {
    void loadUsers(1, DEFAULT_FILTERS);
    // بارگذاری اولیه فقط یک‌بار هنگام mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    setTouched(true);
    setAppliedFilters(filters);
    setPage(1);
    void loadUsers(1, filters);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    void loadUsers(nextPage, appliedFilters);
  };

  const handleSelect = (user: GetAllUsersItemServiceOutputDTO) => {
    if (disabled || selectedIds.includes(user.Id)) {
      return;
    }

    setTouched(true);
    setSelectedUsersMap((current) => ({
      ...current,
      [user.Id]: user,
    }));
    setSelectedIds(setter, name, secondName, [...selectedIds, user.Id]);
  };

  const handleRemove = (userId: number) => {
    if (disabled) {
      return;
    }

    setTouched(true);
    setSelectedIds(
      setter,
      name,
      secondName,
      selectedIds.filter((id) => id !== userId),
    );
  };

  return (
    <div className={`flex w-full flex-col gap-3 ${className ?? ""}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>

      <SearchAndFilters
        filters={filters}
        onChange={setFilters}
        onSearch={handleSearch}
        disabled={disabled}
        isLoading={isLoading}
      />

      <UserContainter
        users={users}
        selectedIds={selectedIds}
        disabled={disabled}
        isLoading={isLoading}
        error={error}
        page={page}
        totalPages={totalPages}
        onSelect={handleSelect}
        onPageChange={handlePageChange}
      />

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          کاربران انتخاب‌شده
        </span>
        <SelectedUsers
          users={selectedUsers}
          disabled={disabled}
          onRemove={handleRemove}
        />
      </div>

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
}
