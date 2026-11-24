"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import { GetPeopleGroupService } from "@/Application/PeopleGroups/Services/GetPeopleGroupService";
import { UpdatePeopleGroupService } from "@/Application/PeopleGroups/Services/UpdatePeopleGroupService";
import type { GetAvailableProvidersItemServiceOutputDTO } from "@/Application/Providers/DTOs/Output/GetAvailableProvidersServiceOutputDTO";
import { GetAvailableProvidersService } from "@/Application/Providers/Services/GetAvailableProvidersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type EditGroupModalProps = {
  isOpen: boolean;
  groupId: number | null;
  isActive: boolean;
  onClose: () => void;
  onUpdated: () => void;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

function formatUserLabel(user: GetAllUsersItemServiceOutputDTO) {
  const fullName = `${user.FirstName ?? ""} ${user.LastName ?? ""}`.trim();
  if (fullName && user.UserName) {
    return `${fullName} – ${user.UserName}`;
  }
  return fullName || user.UserName || String(user.Id);
}

export function EditGroupModal({
  isOpen,
  groupId,
  isActive,
  onClose,
  onUpdated,
}: EditGroupModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [providerIds, setProviderIds] = useState<number[]>([]);
  const [managerUserId, setManagerUserId] = useState("");
  const [provinceId, setProvinceId] = useState("");
  const [cityId, setCityId] = useState("");
  const [address, setAddress] = useState("");

  const [providers, setProviders] = useState<
    GetAvailableProvidersItemServiceOutputDTO[]
  >([]);
  const [users, setUsers] = useState<GetAllUsersItemServiceOutputDTO[]>([]);
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const skipNextCityResetRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || groupId === null) {
      return;
    }

    let cancelled = false;

    const loadData = async () => {
      setIsLoading(true);
      setFeedback(null);

      try {
        const http = new HttpClient();
        const [group, providersResult, usersResult, provincesResult] =
          await Promise.all([
            new GetPeopleGroupService(http).GetById(groupId),
            new GetAvailableProvidersService(http).GetAvailable(),
            new GetAllUsersService(http).GetAll({
              IsActive: true,
              Page: 1,
              PageSize: 100,
            }),
            new GetProvincesService(http).GetProvinces(),
          ]);

        if (cancelled) {
          return;
        }

        skipNextCityResetRef.current = true;
        setName(group.Name);
        setProviderIds(group.Providers.map((provider) => provider.Id));
        setManagerUserId(String(group.ManagerUserId));
        setProvinceId(String(group.ProvinceId));
        setCityId(String(group.CityId));
        setAddress(group.Address);

        const availableById = new Map(
          providersResult.Items.map((item) => [item.Id, item]),
        );
        for (const provider of group.Providers) {
          if (!availableById.has(provider.Id)) {
            availableById.set(provider.Id, {
              Id: provider.Id,
              Name: provider.Name,
              ProviderType: provider.Type,
              ProviderTypeLabel: String(provider.Type),
              IsActive: provider.IsActive,
            });
          }
        }
        setProviders([...availableById.values()]);
        setUsers(usersResult.Items);
        setProvinces(provincesResult);
      } catch (loadError) {
        if (!cancelled) {
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری اطلاعات گروه ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [isOpen, groupId]);

  useEffect(() => {
    if (!isOpen || !provinceId) {
      setCities([]);
      return;
    }

    let cancelled = false;

    const loadCities = async () => {
      setIsLoadingCities(true);
      try {
        const result = await new GetCitiesService(new HttpClient()).GetCities(
          Number(provinceId),
        );
        if (!cancelled) {
          setCities(result);
          if (skipNextCityResetRef.current) {
            skipNextCityResetRef.current = false;
          } else {
            setCityId("");
          }
        }
      } catch {
        if (!cancelled) {
          setCities([]);
          setFeedback("بارگذاری شهرستان‌ها ناموفق بود.");
        }
      } finally {
        if (!cancelled) {
          setIsLoadingCities(false);
        }
      }
    };

    void loadCities();

    return () => {
      cancelled = true;
    };
  }, [isOpen, provinceId]);

  if (!isOpen || groupId === null) {
    return null;
  }

  const toggleProvider = (providerId: number) => {
    setProviderIds((previous) =>
      previous.includes(providerId)
        ? previous.filter((id) => id !== providerId)
        : [...previous, providerId],
    );
  };

  const handleSubmit = async () => {
    if (
      !name.trim() ||
      providerIds.length === 0 ||
      !managerUserId ||
      !provinceId ||
      !cityId ||
      !address.trim()
    ) {
      setFeedback("لطفاً همه فیلدهای الزامی را تکمیل کنید.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const result = await new UpdatePeopleGroupService(new HttpClient()).Update({
      Id: groupId,
      Name: name.trim(),
      ProviderIds: providerIds,
      ManagerUserId: Number(managerUserId),
      ProvinceId: Number(provinceId),
      CityId: Number(cityId),
      Address: address.trim(),
      IsActive: isActive,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="ویرایش گروه"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">ویرایش گروه</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات گروه...
          </p>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-bold text-foreground">
                نام گروه <span className="text-red-500">*</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClassName}
                />
              </label>

              <label className="block text-sm font-bold text-foreground">
                شناسه گروه
                <input
                  value={toPersianDigits(groupId)}
                  disabled
                  className={`${fieldClassName} cursor-not-allowed opacity-70`}
                />
              </label>

              <fieldset className="block text-sm font-bold text-foreground sm:col-span-2">
                <legend>
                  تأمین‌کننده‌ها / معرف‌ها{" "}
                  <span className="text-red-500">*</span>
                </legend>
                <div className="mt-1.5 max-h-40 space-y-2 overflow-y-auto rounded-xl border border-border bg-surface p-3">
                  {providers.length === 0 ? (
                    <p className="text-sm font-normal text-muted">
                      تأمین‌کننده‌ای یافت نشد.
                    </p>
                  ) : (
                    providers.map((provider) => {
                      const checked = providerIds.includes(provider.Id);
                      return (
                        <label
                          key={provider.Id}
                          className="flex cursor-pointer items-center gap-2 text-sm font-normal text-foreground"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleProvider(provider.Id)}
                            className="size-4 accent-brand"
                          />
                          <span>{toPersianDigits(provider.Name)}</span>
                        </label>
                      );
                    })
                  )}
                </div>
              </fieldset>

              <label className="block text-sm font-bold text-foreground">
                مسئول گروه <span className="text-red-500">*</span>
                <select
                  value={managerUserId}
                  onChange={(event) => setManagerUserId(event.target.value)}
                  className={fieldClassName}
                >
                  <option value="">انتخاب مسئول گروه</option>
                  {users.map((user) => (
                    <option key={user.Id} value={user.Id}>
                      {toPersianDigits(formatUserLabel(user))}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-bold text-foreground">
                استان <span className="text-red-500">*</span>
                <select
                  value={provinceId}
                  onChange={(event) => setProvinceId(event.target.value)}
                  className={fieldClassName}
                >
                  <option value="">انتخاب استان</option>
                  {provinces.map((province) => (
                    <option key={province.Id} value={province.Id}>
                      {toPersianDigits(province.Name)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-bold text-foreground">
                شهرستان <span className="text-red-500">*</span>
                <select
                  value={cityId}
                  onChange={(event) => setCityId(event.target.value)}
                  disabled={!provinceId || isLoadingCities}
                  className={fieldClassName}
                >
                  <option value="">
                    {isLoadingCities
                      ? "در حال بارگذاری..."
                      : "انتخاب شهرستان"}
                  </option>
                  {cities.map((city) => (
                    <option key={city.Id} value={city.Id}>
                      {toPersianDigits(city.Name)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-sm font-bold text-foreground">
              آدرس گروه <span className="text-red-500">*</span>
              <textarea
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                rows={3}
                className={fieldClassName}
              />
            </label>

            {feedback ? (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
                {feedback}
              </p>
            ) : null}

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                ذخیره تغییرات
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
