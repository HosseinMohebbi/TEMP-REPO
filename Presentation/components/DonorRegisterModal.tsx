"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CircleCheck, X } from "lucide-react";
import { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import { GetProviderTypesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProviderTypesServiceOutputDTO";
import { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProviderTypesService } from "@/Application/Attributes/Services/GetProviderTypesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import { RegisterService } from "@/Application/Auth/Services/RegisterService";
import { ProviderTypeApiNameLabels } from "@/Application/Providers/Constants/ProviderConstants";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { PublicRegistrationUnavailableModal } from "@/Presentation/components/PublicRegistrationUnavailableModal";

function getProviderTypeLabel(name: string) {
  const normalized = name.trim().toUpperCase();
  return ProviderTypeApiNameLabels[normalized] ?? ProviderTypeApiNameLabels[name] ?? name;
}

type DonorRegisterModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type DonorRegisterFormProps = {
  onClose: () => void;
  onSuccess: () => void;
};

function DonorRegisterForm({ onClose, onSuccess }: DonorRegisterFormProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>([]);
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);
  const [providerTypes, setProviderTypes] = useState<
    GetProviderTypesServiceOutputDTO[]
  >([]);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [provinceId, setProvinceId] = useState("");
  const [cityId, setCityId] = useState("");
  const [providerTypeId, setProviderTypeId] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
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
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const http = new HttpClient();
        const [nextProvinces, nextProviderTypes] = await Promise.all([
          new GetProvincesService(http).GetProvinces(),
          new GetProviderTypesService(http).GetProviderTypes(),
        ]);

        if (cancelled) {
          return;
        }

        setProvinces(nextProvinces);
        setProviderTypes(nextProviderTypes);
        setProvinceId(String(nextProvinces[0]?.Id ?? ""));
        setProviderTypeId(String(nextProviderTypes[0]?.Id ?? ""));
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load registration options:", error);
        setFeedback(
          error instanceof Error
            ? error.message
            : "بارگذاری استان‌ها و نوع تأمین‌کننده ناموفق بود.",
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!provinceId) {
      return;
    }

    let cancelled = false;

    void (async () => {
      try {
        const nextCities = await new GetCitiesService(
          new HttpClient(),
        ).GetCities(Number(provinceId));

        if (cancelled) {
          return;
        }

        setCities(nextCities);
        setCityId(String(nextCities[0]?.Id ?? ""));
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error("Failed to load cities:", error);
        setCities([]);
        setCityId("");
        setFeedback(
          error instanceof Error
            ? error.message
            : "بارگذاری شهرها ناموفق بود.",
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [provinceId]);

  const handleSubmit = () => {
    if (
      !name.trim() ||
      !mobile.trim() ||
      !provinceId ||
      !cityId ||
      !providerTypeId
    ) {
      setFeedback("لطفاً همه فیلدهای الزامی را تکمیل کنید.");
      return;
    }

    try {
      new RegisterService(new HttpClient()).Register({
        Name: name.trim(),
        Mobile: mobile.trim(),
        ProvinceId: provinceId,
        ActivityTypeId: providerTypeId,
      });
      onSuccess();
    } catch (error) {
      console.error("Registration failed:", error);
      setFeedback(
        error instanceof Error ? error.message : "ثبت‌نام با خطا مواجه شد.",
      );
    }
  };

  const fieldClassName =
    "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
        aria-label="عضویت خیر / تأمین‌کننده"
        tabIndex={-1}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl outline-none sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            عضویت خیر / تأمین‌کننده
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="mb-5 flex items-start gap-2 rounded-xl bg-brand-soft px-3.5 py-3 text-sm leading-7 text-brand">
          <CircleCheck
            className="mt-0.5 size-5 shrink-0"
            aria-hidden
            strokeWidth={1.8}
          />
          <p>
            پس از تایید اطلاعات شما، فروشگاه کالاها و فرصت‌های حمایت فوراً برای شما
            قابل مشاهده خواهد بود.
          </p>
        </div>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit();
          }}
        >
          <label className="block text-sm font-bold text-foreground">
            نام شخص / شرکت{" "}
            <span className="text-red-500" aria-hidden>
              *
            </span>
            <input
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="همراهان فردا"
              className={fieldClassName}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold text-foreground">
              موبایل مسئول{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <input
                name="mobile"
                type="tel"
                inputMode="tel"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                placeholder={toPersianDigits("09121234567")}
                className={fieldClassName}
              />
            </label>

            <label className="block text-sm font-bold text-foreground">
              نوع تأمین‌کننده{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <select
                name="providerType"
                value={providerTypeId}
                onChange={(event) => setProviderTypeId(event.target.value)}
                className={fieldClassName}
              >
                {providerTypes.length === 0 ? (
                  <option value="">در حال بارگذاری...</option>
                ) : null}
                {providerTypes.map((providerType) => (
                  <option
                    key={providerType.Id}
                    value={String(providerType.Id)}
                  >
                    {getProviderTypeLabel(providerType.Name)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold text-foreground">
              استان فعالیت{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <select
                name="province"
                value={provinceId}
                onChange={(event) => {
                  setProvinceId(event.target.value);
                  setCities([]);
                  setCityId("");
                }}
                className={fieldClassName}
              >
                {provinces.length === 0 ? (
                  <option value="">در حال بارگذاری...</option>
                ) : null}
                {provinces.map((province) => (
                  <option key={province.Id} value={String(province.Id)}>
                    {toPersianDigits(province.Name)}
                  </option>
                ))}
              </select>
            </label>

            {/* <label className="block text-sm font-bold text-foreground">
              شهر{" "}
              <span className="text-red-500" aria-hidden>
                *
              </span>
              <select
                name="city"
                value={cityId}
                onChange={(event) => setCityId(event.target.value)}
                disabled={!provinceId || cities.length === 0}
                className={fieldClassName}
              >
                {!provinceId ? (
                  <option value="">ابتدا استان را انتخاب کنید</option>
                ) : cities.length === 0 ? (
                  <option value="">در حال بارگذاری...</option>
                ) : null}
                {cities.map((city) => (
                  <option key={city.Id} value={String(city.Id)}>
                    {toPersianDigits(city.Name)}
                  </option>
                ))}
              </select>
            </label> */}
          </div>

          {feedback ? (
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm leading-6 text-brand">
              {feedback}
            </p>
          ) : null}

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            <Check className="size-4" aria-hidden strokeWidth={2} />
            ثبت‌نام و مشاهده فروشگاه
          </button>
        </form>
      </div>
    </div>
  );
}

export function DonorRegisterModal({ isOpen, onClose }: DonorRegisterModalProps) {
  const [isUnavailableOpen, setIsUnavailableOpen] = useState(false);

  const handleClose = () => {
    setIsUnavailableOpen(false);
    onClose();
  };

  const handleUnavailableClose = () => {
    setIsUnavailableOpen(false);
    onClose();
  };

  return (
    <>
      {isOpen && !isUnavailableOpen ? (
        <DonorRegisterForm
          onClose={handleClose}
          onSuccess={() => setIsUnavailableOpen(true)}
        />
      ) : null}

      <PublicRegistrationUnavailableModal
        isOpen={isUnavailableOpen}
        onClose={handleUnavailableClose}
      />
    </>
  );
}
