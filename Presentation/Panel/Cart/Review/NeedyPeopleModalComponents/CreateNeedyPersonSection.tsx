"use client";

import { useEffect, useState } from "react";
import { Gender } from "@/Application/Domain/Enums/Gender";
import type { GetCitiesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetCitiesServiceOutputDTO";
import type { GetProvincesServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/GetProvincesServiceOutputDTO";
import { GetCitiesService } from "@/Application/Attributes/Services/GetCitiesService";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import type { GetNeedyPeopleItemServiceOutputDTO } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import { CreateNeedyPersonService } from "@/Application/NeedyPeople/Services/CreateNeedyPersonService";
import { UpdateNeedyPersonService } from "@/Application/NeedyPeople/Services/UpdateNeedyPersonService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { CreateNeedyPersonButton } from "./CreateNeedyPersonButton";
import {
  CreateNeedyPersonFields,
  type CreateNeedyPersonFieldErrors,
  type CreateNeedyPersonFormState,
} from "./CreateNeedyPersonFields";

type CreateNeedyPersonSectionProps = {
  editingPerson: GetNeedyPeopleItemServiceOutputDTO | null;
  onSaved: () => void;
  onCancelEdit: () => void;
};

const EMPTY_FORM: CreateNeedyPersonFormState = {
  FirstName: "",
  LastName: "",
  NationalId: "",
  Gender: "",
  PhoneNumber: "",
  ProvinceId: "",
  CityId: "",
};

const toFormState = (
  person: GetNeedyPeopleItemServiceOutputDTO | null,
): CreateNeedyPersonFormState => {
  if (!person) {
    return EMPTY_FORM;
  }

  return {
    FirstName: person.FirstName,
    LastName: person.LastName,
    NationalId: person.NationalId,
    Gender: person.Gender > 0 ? String(person.Gender) : "",
    PhoneNumber: person.PhoneNumber,
    ProvinceId: person.ProvinceId > 0 ? String(person.ProvinceId) : "",
    CityId: person.CityId > 0 ? String(person.CityId) : "",
  };
};

const validateForm = (
  form: CreateNeedyPersonFormState,
): CreateNeedyPersonFieldErrors => {
  const errors: CreateNeedyPersonFieldErrors = {};

  if (!form.FirstName.trim()) {
    errors.FirstName = "این فیلد اجباری می‌باشد";
  }
  if (!form.LastName.trim()) {
    errors.LastName = "این فیلد اجباری می‌باشد";
  }
  if (!form.NationalId.trim()) {
    errors.NationalId = "این فیلد اجباری می‌باشد";
  }
  if (!form.Gender) {
    errors.Gender = "این فیلد اجباری می‌باشد";
  }
  if (!form.PhoneNumber.trim()) {
    errors.PhoneNumber = "این فیلد اجباری می‌باشد";
  }
  if (!form.ProvinceId) {
    errors.ProvinceId = "این فیلد اجباری می‌باشد";
  }
  if (!form.CityId) {
    errors.CityId = "این فیلد اجباری می‌باشد";
  }

  return errors;
};

export const CreateNeedyPersonSection = ({
  editingPerson,
  onSaved,
  onCancelEdit,
}: CreateNeedyPersonSectionProps) => {
  const [form, setForm] = useState<CreateNeedyPersonFormState>(() =>
    toFormState(editingPerson),
  );
  const [errors, setErrors] = useState<CreateNeedyPersonFieldErrors>({});
  const [provinces, setProvinces] = useState<GetProvincesServiceOutputDTO[]>(
    [],
  );
  const [cities, setCities] = useState<GetCitiesServiceOutputDTO[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const provinceId = Number(form.ProvinceId);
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
      } catch (loadError) {
        if (!cancelled) {
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری استان‌ها ناموفق بود.",
          );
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
      } catch (loadError) {
        if (!cancelled) {
          setCities([]);
          setFeedback(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری شهرستان‌ها ناموفق بود.",
          );
        }
      }
    };

    void loadCities();

    return () => {
      cancelled = true;
    };
  }, [provinceId]);

  const handleChange = (
    field: keyof CreateNeedyPersonFormState,
    value: string,
  ) => {
    setForm((current) => {
      if (field === "ProvinceId") {
        return {
          ...current,
          ProvinceId: value,
          CityId: "",
        };
      }

      return {
        ...current,
        [field]: value,
      };
    });
    setErrors((current) => {
      if (!current[field] && field !== "ProvinceId") {
        return current;
      }

      const next = { ...current };
      delete next[field];
      if (field === "ProvinceId") {
        delete next.CityId;
      }
      return next;
    });
  };

  const handleSubmit = async () => {
    const clientErrors = validateForm(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setFeedback(null);
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const payload = {
        FirstName: form.FirstName,
        LastName: form.LastName,
        NationalId: form.NationalId,
        Gender: Number(form.Gender) as Gender,
        PhoneNumber: form.PhoneNumber,
        ProvinceId: Number(form.ProvinceId),
        CityId: Number(form.CityId),
      };

      if (editingPerson) {
        await new UpdateNeedyPersonService(new HttpClient()).Update({
          NeedyPersonId: editingPerson.NeedyPersonId,
          ...payload,
        });
      } else {
        await new CreateNeedyPersonService(new HttpClient()).Create(payload);
      }

      setForm(EMPTY_FORM);
      setErrors({});
      onSaved();
    } catch (submitError) {
      setFeedback(
        submitError instanceof Error
          ? submitError.message
          : editingPerson
            ? "ویرایش فرد نیازمند ناموفق بود."
            : "ثبت فرد نیازمند ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="space-y-4 rounded-2xl border border-border bg-surface/40 p-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <CreateNeedyPersonFields
        form={form}
        errors={errors}
        provinces={provinces}
        cities={visibleCities}
        disabled={isSubmitting}
        onChange={handleChange}
      />

      {feedback ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {feedback}
        </p>
      ) : null}

      <CreateNeedyPersonButton
        isEditing={Boolean(editingPerson)}
        isSubmitting={isSubmitting}
        onCancelEdit={onCancelEdit}
      />
    </form>
  );
};
