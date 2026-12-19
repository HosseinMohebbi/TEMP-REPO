"use client";

import { useEffect, useState } from "react";
import { Gender } from "@/Application/Domain/Enums/Gender";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { NeedyPeopleSearchButton } from "./NeedyPeopleSearchButton";

export type NeedyPeopleQueryFilters = {
  FirstName: string;
  LastName: string;
  NationalId: string;
  Gender: string;
  ProvinceId: string;
  CityId: string;
};

type NeedyPeopleQuerySectionProps = {
  filters: NeedyPeopleQueryFilters;
  isSearching?: boolean;
  onChange: (filters: NeedyPeopleQueryFilters) => void;
  onSearch: () => void;
};

const inputClassName =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

const selectClassName =
  "w-full appearance-none rounded-lg border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand";

const selectArrowStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
};

export const NeedyPeopleQuerySection = ({
  filters,
  isSearching = false,
  onChange,
  onSearch,
}: NeedyPeopleQuerySectionProps) => {
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);
  const provinceId = Number(filters.ProvinceId);
  const visibleCities =
    Number.isFinite(provinceId) && provinceId > 0 ? cities : [];

  useEffect(() => {
    let cancelled = false;

    const loadProvinces = async () => {
      try {
        const result = await new GetProvincesService(
          new HttpClient(),
        ).GetProvinces();
        if (!cancelled) {
          setProvinces(result);
        }
      } catch {
        if (!cancelled) {
          setProvinces([]);
        }
      }
    };

    void loadProvinces();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      return;
    }

    let cancelled = false;

    const loadCities = async () => {
      try {
        const result = await new GetCitiesService(new HttpClient()).GetCities(
          provinceId,
        );
        if (!cancelled) {
          setCities(result);
        }
      } catch {
        if (!cancelled) {
          setCities([]);
        }
      }
    };

    void loadCities();

    return () => {
      cancelled = true;
    };
  }, [provinceId]);

  const updateFilter = (
    field: keyof NeedyPeopleQueryFilters,
    value: string,
  ) => {
    if (field === "ProvinceId") {
      onChange({
        ...filters,
        ProvinceId: value,
        CityId: "",
      });
      return;
    }

    onChange({
      ...filters,
      [field]: value,
    });
  };

  return (
    <form
      className="flex flex-col gap-3 lg:flex-row lg:items-end"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">نام</span>
          <input
            type="text"
            value={filters.FirstName}
            placeholder="جستجوی نام"
            onChange={(event) => updateFilter("FirstName", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">
            نام خانوادگی
          </span>
          <input
            type="text"
            value={filters.LastName}
            placeholder="جستجوی نام خانوادگی"
            onChange={(event) => updateFilter("LastName", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">کد ملی</span>
          <input
            type="text"
            value={filters.NationalId}
            placeholder="جستجوی کد ملی"
            onChange={(event) => updateFilter("NationalId", event.target.value)}
            className={inputClassName}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">جنسیت</span>
          <select
            value={filters.Gender}
            onChange={(event) => updateFilter("Gender", event.target.value)}
            className={selectClassName}
            style={selectArrowStyle}
          >
            <option value="">همه جنسیت‌ها</option>
            <option value={String(Gender.MALE)}>مرد</option>
            <option value={String(Gender.FEMALE)}>زن</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">استان</span>
          <select
            value={filters.ProvinceId}
            onChange={(event) => updateFilter("ProvinceId", event.target.value)}
            className={selectClassName}
            style={selectArrowStyle}
          >
            <option value="">همه استان‌ها</option>
            {provinces.map((province) => (
              <option key={province.Id} value={String(province.Id)}>
                {province.Name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">شهرستان</span>
          <select
            value={filters.CityId}
            disabled={!filters.ProvinceId}
            onChange={(event) => updateFilter("CityId", event.target.value)}
            className={selectClassName}
            style={selectArrowStyle}
          >
            <option value="">همه شهرستان‌ها</option>
            {visibleCities.map((city) => (
              <option key={city.Id} value={String(city.Id)}>
                {city.Name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <NeedyPeopleSearchButton isLoading={isSearching} />
    </form>
  );
};
