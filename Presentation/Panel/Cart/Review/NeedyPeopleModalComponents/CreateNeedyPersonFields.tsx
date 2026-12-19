"use client";

import { Gender } from "@/Application/Domain/Enums/Gender";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";

export type CreateNeedyPersonFormState = {
  FirstName: string;
  LastName: string;
  NationalId: string;
  Gender: string;
  PhoneNumber: string;
  ProvinceId: string;
  CityId: string;
};

export type CreateNeedyPersonFieldErrors = Partial<
  Record<keyof CreateNeedyPersonFormState, string>
>;

type CreateNeedyPersonFieldsProps = {
  form: CreateNeedyPersonFormState;
  errors: CreateNeedyPersonFieldErrors;
  provinces: GetProvincesServiceOutputDTO[];
  cities: GetCitiesServiceOutputDTO[];
  disabled?: boolean;
  onChange: (field: keyof CreateNeedyPersonFormState, value: string) => void;
};

const inputClassName =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70";

const selectClassName =
  "w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70";

const selectArrowStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
};

export const CreateNeedyPersonFields = ({
  form,
  errors,
  provinces,
  cities,
  disabled = false,
  onChange,
}: CreateNeedyPersonFieldsProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          نام <span className="text-red-500">*</span>
        </span>
        <input
          type="text"
          value={form.FirstName}
          disabled={disabled}
          onChange={(event) => onChange("FirstName", event.target.value)}
          className={inputClassName}
        />
        {errors.FirstName ? (
          <span className="text-xs text-red-500">{errors.FirstName}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          نام خانوادگی <span className="text-red-500">*</span>
        </span>
        <input
          type="text"
          value={form.LastName}
          disabled={disabled}
          onChange={(event) => onChange("LastName", event.target.value)}
          className={inputClassName}
        />
        {errors.LastName ? (
          <span className="text-xs text-red-500">{errors.LastName}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          کد ملی <span className="text-red-500">*</span>
        </span>
        <input
          type="text"
          value={form.NationalId}
          disabled={disabled}
          onChange={(event) => onChange("NationalId", event.target.value)}
          className={inputClassName}
        />
        {errors.NationalId ? (
          <span className="text-xs text-red-500">{errors.NationalId}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          جنسیت <span className="text-red-500">*</span>
        </span>
        <select
          value={form.Gender}
          disabled={disabled}
          onChange={(event) => onChange("Gender", event.target.value)}
          className={selectClassName}
          style={selectArrowStyle}
        >
          <option value="">انتخاب جنسیت</option>
          <option value={String(Gender.MALE)}>مرد</option>
          <option value={String(Gender.FEMALE)}>زن</option>
        </select>
        {errors.Gender ? (
          <span className="text-xs text-red-500">{errors.Gender}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          شماره تماس <span className="text-red-500">*</span>
        </span>
        <input
          type="text"
          value={form.PhoneNumber}
          disabled={disabled}
          onChange={(event) => onChange("PhoneNumber", event.target.value)}
          className={inputClassName}
        />
        {errors.PhoneNumber ? (
          <span className="text-xs text-red-500">{errors.PhoneNumber}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          استان <span className="text-red-500">*</span>
        </span>
        <select
          value={form.ProvinceId}
          disabled={disabled}
          onChange={(event) => onChange("ProvinceId", event.target.value)}
          className={selectClassName}
          style={selectArrowStyle}
        >
          <option value="">انتخاب استان</option>
          {provinces.map((province) => (
            <option key={province.Id} value={String(province.Id)}>
              {province.Name}
            </option>
          ))}
        </select>
        {errors.ProvinceId ? (
          <span className="text-xs text-red-500">{errors.ProvinceId}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">
          شهرستان <span className="text-red-500">*</span>
        </span>
        <select
          value={form.CityId}
          disabled={disabled || !form.ProvinceId}
          onChange={(event) => onChange("CityId", event.target.value)}
          className={selectClassName}
          style={selectArrowStyle}
        >
          <option value="">
            {form.ProvinceId ? "انتخاب شهرستان" : "ابتدا استان را انتخاب کنید"}
          </option>
          {cities.map((city) => (
            <option key={city.Id} value={String(city.Id)}>
              {city.Name}
            </option>
          ))}
        </select>
        {errors.CityId ? (
          <span className="text-xs text-red-500">{errors.CityId}</span>
        ) : null}
      </label>
    </div>
  );
};
