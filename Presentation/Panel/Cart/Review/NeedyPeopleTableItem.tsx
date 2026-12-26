"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Select, type SelectOption } from "react-next-select";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetCartReviewNeedyPeopleRowServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import { CreateCartItemNeedyPersonService } from "@/Application/Carts/Services/CreateCartItemNeedyPersonService";
import { DeleteCartItemNeedyPersonService } from "@/Application/Carts/Services/DeleteCartItemNeedyPersonService";
import { UpdateCartItemNeedyPersonService } from "@/Application/Carts/Services/UpdateCartItemNeedyPersonService";
import { SearchNeedyPeopleService } from "@/Application/NeedyPeople/Services/SearchNeedyPeopleService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import "react-next-select/style.css";

type NeedyPersonOption = SelectOption & {
  value: number;
  label: string;
  NationalId: string;
  GenderName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
};

export type NeedyPeopleTableItemProps =
  GetCartReviewNeedyPeopleRowServiceOutputDTO;

function displayValue(value: string): string {
  const trimmed = value.trim();
  return trimmed ? toPersianDigits(trimmed) : "—";
}

function formatPersonLabel(
  fullName: string,
  nationalId: string,
  fallbackId?: number | null,
): string {
  const name = fullName.trim();
  const id = nationalId.trim();

  if (name && id) {
    return `${name} - ${toPersianDigits(id)}`;
  }

  if (name) {
    return name;
  }

  return fallbackId ? `فرد ${toPersianDigits(fallbackId)}` : "";
}

const NeedyPeopleTableItem = ({
  RowNumber,
  CartItemId,
  CartItemNeedyPersonId,
  NeedyPersonId,
  ProductName,
  DeliveryCount,
  ColorName,
  SizeName,
  FullName,
  NationalId,
  GenderName,
  PhoneNumber,
  ProvinceName,
  CityName,
}: NeedyPeopleTableItemProps) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<NeedyPersonOption | null>(
    NeedyPersonId
      ? {
          value: NeedyPersonId,
          label: formatPersonLabel(FullName, NationalId, NeedyPersonId),
          NationalId,
          GenderName,
          PhoneNumber,
          ProvinceName,
          CityName,
        }
      : null,
  );

  const shownGenderName = selectedPerson?.GenderName ?? GenderName;
  const shownPhoneNumber = selectedPerson?.PhoneNumber ?? PhoneNumber;
  const shownProvinceName = selectedPerson?.ProvinceName ?? ProvinceName;
  const shownCityName = selectedPerson?.CityName ?? CityName;

  const persistSelection = async (option: NeedyPersonOption | null) => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const http = new HttpClient();

      if (!option) {
        if (!CartItemNeedyPersonId) {
          throw new Error(
            "شناسه ارتباط نیازمند با آیتم سبد برای حذف در دسترس نیست.",
          );
        }

        await new DeleteCartItemNeedyPersonService(http).Delete(
          CartItemNeedyPersonId,
        );
      } else if (!NeedyPersonId) {
        await new CreateCartItemNeedyPersonService(http).Create({
          CartItemId,
          NeedyPersonId: option.value,
        });
      } else if (CartItemNeedyPersonId) {
        if (option.value === NeedyPersonId) {
          setSelectedPerson(option);
          return;
        }

        await new UpdateCartItemNeedyPersonService(http).Update({
          CartItemNeedyPersonId,
          NeedyPersonId: option.value,
        });
      } else {
        throw new Error(
          "شناسه ارتباط نیازمند با آیتم سبد برای ویرایش در دسترس نیست.",
        );
      }

      setSelectedPerson(option);
      router.refresh();
    } catch (submitError) {
      setSelectedPerson(
        NeedyPersonId
          ? {
              value: NeedyPersonId,
              label: formatPersonLabel(FullName, NationalId, NeedyPersonId),
              NationalId,
              GenderName,
              PhoneNumber,
              ProvinceName,
              CityName,
            }
          : null,
      );
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ثبت فرد نیازمند برای این ردیف ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="panel-table-row w-full gap-0.5">
      <div className="panel-table-col w-10 shrink-0">
        {toPersianDigits(RowNumber)}
      </div>
      <div className="panel-table-col-flex min-w-32 overflow-hidden truncate !text-start font-medium">
        {ProductName}
      </div>
      <div className="panel-table-col w-20 shrink-0">
        {toPersianDigits(DeliveryCount)}
      </div>
      <div className="panel-table-col w-24 shrink-0 overflow-hidden truncate">
        {ColorName}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {toPersianDigits(SizeName)}
      </div>
      <div className="panel-table-col w-72 shrink-0 whitespace-normal">
        <Select<NeedyPersonOption>
          loadOptions={async (inputValue) => {
            try {
              setSearchError(null);
              const people = await new SearchNeedyPeopleService(
                new HttpClient(),
              ).Search({ Query: inputValue });

              return people.map((person) => ({
                value: person.NeedyPersonId,
                label: formatPersonLabel(person.FullName, person.NationalId),
                NationalId: person.NationalId,
                GenderName: person.GenderName,
                PhoneNumber: person.PhoneNumber,
                ProvinceName: person.ProvinceName,
                CityName: person.CityName,
              }));
            } catch (loadError) {
              setSearchError(
                loadError instanceof Error
                  ? loadError.message
                  : "جستجوی افراد نیازمند ناموفق بود.",
              );
              return [];
            }
          }}
          defaultOptions
          debounceMs={300}
          isSearchable
          isClearable={Boolean(selectedPerson)}
          isDisabled={isSubmitting}
          value={selectedPerson}
          placeholder="انتخاب یا جستجوی فرد..."
          noOptionsMessage={() => searchError || "فردی یافت نشد"}
          loadingMessage={() => "در حال جستجو..."}
          color="#0f5f56"
          borderColor="#e5e7eb"
          radius={8}
          size="sm"
          menuPortalTarget={
            typeof document !== "undefined" ? document.body : null
          }
          menuPlacement="auto"
          onChange={(value) => {
            const option = Array.isArray(value) ? null : (value ?? null);
            setSelectedPerson(option);
            void persistSelection(option);
          }}
        />
        {error ? (
          <p className="mt-1 text-[11px] leading-4 text-red-700">{error}</p>
        ) : null}
      </div>
      <div className="panel-table-col w-16 shrink-0 overflow-hidden truncate">
        {shownGenderName.trim() || "—"}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {displayValue(shownPhoneNumber)}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {shownProvinceName.trim() || "—"}
      </div>
      <div className="panel-table-col w-28 shrink-0 overflow-hidden truncate">
        {shownCityName.trim() || "—"}
      </div>
    </div>
  );
};

export default NeedyPeopleTableItem;
