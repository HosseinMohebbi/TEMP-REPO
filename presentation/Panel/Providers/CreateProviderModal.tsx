"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2, X } from "lucide-react";
import { GetActivityTypesService } from "@/Application/Attributes/Services/GetActivityTypesService";
import {
  PricingPolicy,
  ProviderTypeApiNameLabels,
  UnlimitedMaxOrdersCount,
} from "@/Application/Providers/Constants/ProviderConstants";
import { CreateProviderService } from "@/Application/Providers/Services/CreateProviderService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import type { GetAllUsersItemServiceOutputDTO } from "@/Application/Users/DTOs/Output/GetAllUsersServiceOutputDTO";
import { GetAllUsersService } from "@/Application/Users/Services/GetAllUsersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type CreateProviderModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
};

type ProviderTypeOption = {
  Id: number;
  Name: string;
  Label: string;
};

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

export function CreateProviderModal({
  isOpen,
  onClose,
  onCreated,
}: CreateProviderModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [providerType, setProviderType] = useState("");
  const [isActive, setIsActive] = useState("true");
  const [description, setDescription] = useState("");
  const [pricingPolicy, setPricingPolicy] = useState(String(PricingPolicy.Free));
  const [discountPercent, setDiscountPercent] = useState("");
  const [hasOrderLimit, setHasOrderLimit] = useState("false");
  const [maxOrdersCount, setMaxOrdersCount] = useState("");
  const [selectedUserNames, setSelectedUserNames] = useState<string[]>([]);

  const [providerTypes, setProviderTypes] = useState<ProviderTypeOption[]>([]);
  const [activeUsers, setActiveUsers] = useState<
    GetAllUsersItemServiceOutputDTO[]
  >([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);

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
    if (!isOpen) {
      setName("");
      setProviderType("");
      setIsActive("true");
      setDescription("");
      setPricingPolicy(String(PricingPolicy.Free));
      setDiscountPercent("");
      setHasOrderLimit("false");
      setMaxOrdersCount("");
      setSelectedUserNames([]);
      setFeedback(null);
      setIsSubmitting(false);
      return;
    }

    let cancelled = false;

    const loadOptions = async () => {
      setIsLoadingOptions(true);
      try {
        const http = new HttpClient();
        const [types, usersResult] = await Promise.all([
          new GetActivityTypesService(http).GetActivityTypes(),
          new GetAllUsersService(http).GetAll({
            IsActive: true,
            Page: 1,
            PageSize: 100,
          }),
        ]);

        if (cancelled) {
          return;
        }

        setProviderTypes(
          types.map((item) => ({
            Id: item.Id,
            Name: item.Name,
            Label: ProviderTypeApiNameLabels[item.Name] ?? item.Name,
          })),
        );
        setActiveUsers(usersResult.Items);
        if (types[0]) {
          setProviderType(String(types[0].Id));
        }
      } catch {
        if (!cancelled) {
          setFeedback("بارگذاری اطلاعات فرم ناموفق بود.");
        }
      } finally {
        if (!cancelled) {
          setIsLoadingOptions(false);
        }
      }
    };

    void loadOptions();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const availableUsers = activeUsers.filter(
    (user) => user.UserName && !selectedUserNames.includes(user.UserName),
  );

  const handleSelectUser = (userName: string) => {
    const normalized = userName.trim();
    if (!normalized) {
      return;
    }

    setSelectedUserNames((current) =>
      current.includes(normalized) ? current : [...current, normalized],
    );
  };

  const handleRemoveUser = (userName: string) => {
    setSelectedUserNames((current) =>
      current.filter((item) => item !== userName),
    );
  };

  const validateForm = (): string | null => {
    if (!name.trim() || !providerType || !isActive) {
      return "لطفاً فیلدهای الزامی اطلاعات تأمین‌کننده را تکمیل کنید.";
    }

    if (Number(pricingPolicy) === PricingPolicy.Off) {
      const discount = Number(discountPercent);
      if (
        !discountPercent.trim() ||
        Number.isNaN(discount) ||
        discount <= 0 ||
        discount > 100
      ) {
        return "درصد تخفیف باید عددی بین ۱ تا ۱۰۰ باشد.";
      }
    }

    if (hasOrderLimit === "true") {
      const maxOrders = Number(maxOrdersCount);
      if (
        !maxOrdersCount.trim() ||
        Number.isNaN(maxOrders) ||
        !Number.isInteger(maxOrders) ||
        maxOrders <= 0
      ) {
        return "سقف مجاز سفارش باید عدد صحیح بزرگ‌تر از صفر باشد.";
      }
    }

    if (selectedUserNames.length === 0) {
      return "حداقل یک کاربر برای تأمین‌کننده انتخاب کنید.";
    }

    return null;
  };

  const handleSubmit = async () => {
    const validationError = validateForm();
    if (validationError) {
      setFeedback(validationError);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const result = await new CreateProviderService(new HttpClient()).Create({
      Name: name.trim(),
      ProviderType: Number(providerType),
      IsActive: isActive === "true",
      Description: description.trim(),
      PricingPolicy: Number(pricingPolicy),
      MaxOrdersCount:
        hasOrderLimit === "true"
          ? Number(maxOrdersCount)
          : UnlimitedMaxOrdersCount,
      Users: selectedUserNames,
    });

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    setFeedback(result.Message);
    onCreated();
    window.setTimeout(() => {
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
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
        aria-label="ثبت تأمین‌کننده / خیر جدید"
        tabIndex={-1}
        className="relative z-10 h-[100dvh] w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">
            ثبت تأمین‌کننده / خیر جدید
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {isLoadingOptions ? (
          <p className="py-10 text-center text-sm text-muted">
            در حال بارگذاری اطلاعات فرم...
          </p>
        ) : (
          <form
            className="space-y-6"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <section className="space-y-4">
              <h3 className="text-sm font-bold text-brand">
                اطلاعات تأمین‌کننده
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-bold text-foreground sm:col-span-2">
                  نام حقیقی / حقوقی تأمین‌کننده / خیر{" "}
                  <span className="text-red-500">*</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={fieldClassName}
                  />
                </label>

                <label className="block text-sm font-bold text-foreground">
                  نوع تأمین‌کننده / خیر <span className="text-red-500">*</span>
                  <select
                    value={providerType}
                    onChange={(event) => setProviderType(event.target.value)}
                    className={fieldClassName}
                  >
                    {providerTypes.map((item) => (
                      <option key={item.Id} value={item.Id}>
                        {item.Label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-bold text-foreground">
                  وضعیت <span className="text-red-500">*</span>
                  <select
                    value={isActive}
                    onChange={(event) => setIsActive(event.target.value)}
                    className={fieldClassName}
                  >
                    <option value="true">فعال</option>
                    <option value="false">غیرفعال</option>
                  </select>
                </label>

                <label className="block text-sm font-bold text-foreground sm:col-span-2">
                  توضیح کوتاه
                  <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    rows={3}
                    className={fieldClassName}
                  />
                </label>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-bold text-brand">
                مبنای بهای کالا برای گروه
              </h3>
              <label className="block text-sm font-bold text-foreground">
                مبنای بهای کالا <span className="text-red-500">*</span>
                <select
                  value={pricingPolicy}
                  onChange={(event) => {
                    setPricingPolicy(event.target.value);
                    if (Number(event.target.value) === PricingPolicy.Free) {
                      setDiscountPercent("");
                    }
                  }}
                  className={fieldClassName}
                >
                  <option value={PricingPolicy.Free}>رایگان</option>
                  <option value={PricingPolicy.Off}>
                    اعمال درصد تخفیف از ارزش مرجع کالا
                  </option>
                </select>
              </label>

              {Number(pricingPolicy) === PricingPolicy.Off ? (
                <label className="block text-sm font-bold text-foreground">
                  درصد تخفیف از ارزش مرجع کالا{" "}
                  <span className="text-red-500">*</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={discountPercent}
                    onChange={(event) => setDiscountPercent(event.target.value)}
                    placeholder={toPersianDigits("1")}
                    className={fieldClassName}
                  />
                </label>
              ) : null}
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-bold text-brand">
                محدودیت تعداد برای هر گروه
              </h3>
              <label className="block text-sm font-bold text-foreground">
                سقف پیش‌فرض کالا <span className="text-red-500">*</span>
                <select
                  value={hasOrderLimit}
                  onChange={(event) => {
                    setHasOrderLimit(event.target.value);
                    if (event.target.value === "false") {
                      setMaxOrdersCount("");
                    }
                  }}
                  className={fieldClassName}
                >
                  <option value="false">بدون محدودیت</option>
                  <option value="true">تعیین سقف</option>
                </select>
              </label>

              {hasOrderLimit === "true" ? (
                <label className="block text-sm font-bold text-foreground">
                  سقف مجاز سفارش از کالاهای این تأمین‌کننده{" "}
                  <span className="text-red-500">*</span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={maxOrdersCount}
                    onChange={(event) => setMaxOrdersCount(event.target.value)}
                    placeholder={toPersianDigits("10")}
                    className={fieldClassName}
                  />
                </label>
              ) : null}
            </section>

            <section className="space-y-4">
              <h3 className="text-sm font-bold text-brand">
                کاربران تأمین‌کننده
              </h3>
              <label className="block text-sm font-bold text-foreground">
                انتخاب کاربر <span className="text-red-500">*</span>
                <select
                  value=""
                  onChange={(event) => handleSelectUser(event.target.value)}
                  className={fieldClassName}
                >
                  <option value="">یک کاربر فعال انتخاب کنید</option>
                  {availableUsers.map((user) => (
                    <option key={user.Id} value={user.UserName}>
                      {`${user.FirstName} ${user.LastName} (${user.UserName})`}
                    </option>
                  ))}
                </select>
              </label>

              {selectedUserNames.length > 0 ? (
                <ul className="space-y-2 rounded-xl border border-border bg-surface p-3">
                  {selectedUserNames.map((userName, index) => {
                    const user = activeUsers.find(
                      (item) => item.UserName === userName,
                    );

                    return (
                      <li
                        key={userName}
                        className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-sm"
                      >
                        <span>
                          {toPersianDigits(index + 1)}.{" "}
                          {user
                            ? `${user.FirstName} ${user.LastName} (${user.UserName})`
                            : userName}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveUser(userName)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                        >
                          <Trash2
                            className="size-3.5"
                            aria-hidden
                            strokeWidth={1.8}
                          />
                          حذف
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-xs text-muted">
                  هنوز کاربری به این تأمین‌کننده اضافه نشده است.
                </p>
              )}
            </section>

            {feedback ? (
              <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
                {feedback}
              </p>
            ) : null}

            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-start">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                ذخیره
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-brand bg-white px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:w-auto"
              >
                انصراف
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
