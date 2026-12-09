"use client";

import {
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";

export type WalletProviderOption = {
  id: number;
  name: string;
  type?: number;
};

type DepositContainerProps = {
  peopleGroupId: number;
  providers: WalletProviderOption[];
  defaultProviderId?: number | null;
  onCancel: () => void;
  onSuccess: (message: string) => void;
};

type FieldName = "ProviderId" | "Amount";
type FieldErrors = Partial<Record<FieldName, string>>;

const getScalar = (value: CreateProductFormData[string] | undefined): string => {
  if (value == null || typeof value === "object") {
    return "";
  }
  return String(value);
};

const DepositContainer = ({
  peopleGroupId,
  providers,
  defaultProviderId = null,
  onCancel,
  onSuccess,
}: DepositContainerProps) => {
  const [formState, setFormState] = useState<CreateProductFormData>({
    ProviderId: defaultProviderId ?? "",
    Amount: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formKey, setFormKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const setFormStateWithErrorClear: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (action) => {
    setFormState((previous) => {
      const nextRaw = typeof action === "function" ? action(previous) : action;
      const next: CreateProductFormData = {
        ...nextRaw,
        Amount:
          typeof nextRaw.Amount === "string" ||
          typeof nextRaw.Amount === "number"
            ? String(nextRaw.Amount).replace(/[^\d]/g, "")
            : "",
      };

      if (next.Amount !== previous.Amount && fieldErrors.Amount) {
        setFieldErrors((current) => {
          const updated = { ...current };
          delete updated.Amount;
          return updated;
        });
      }

      if (next.ProviderId !== previous.ProviderId && fieldErrors.ProviderId) {
        setFieldErrors((current) => {
          const updated = { ...current };
          delete updated.ProviderId;
          return updated;
        });
      }

      return next;
    });
  };

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const providerId = Number(getScalar(formState.ProviderId));
    const amountText = getScalar(formState.Amount).trim();
    const amount = Number(amountText);

    if (!Number.isFinite(providerId) || providerId <= 0) {
      errors.ProviderId = "تأمین‌کننده را انتخاب کنید.";
    }

    if (!amountText) {
      errors.Amount = "این فیلد اجباری می‌باشد";
    } else if (!Number.isFinite(amount) || amount <= 0) {
      errors.Amount = "مبلغ باید عددی بزرگ‌تر از صفر باشد.";
    }

    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormKey((current) => current + 1);
      return;
    }

    const providerId = Number(getScalar(formState.ProviderId));
    const amount = Number(getScalar(formState.Amount).trim());
    const service = new PeopleGroupWalletService(new HttpClient());

    setIsSubmitting(true);

    let result = await service.Deposit({
      PeopleGroupId: peopleGroupId,
      ProviderId: providerId,
      Amount: amount,
    });

    if (!result.Success) {
      const createResult = await service.CreateWallet({
        PeopleGroupId: peopleGroupId,
        ProviderId: providerId,
      });

      if (createResult.Success) {
        result = await service.Deposit({
          PeopleGroupId: peopleGroupId,
          ProviderId: providerId,
          Amount: amount,
        });
      } else if (!result.Message) {
        result = {
          ...result,
          Message: createResult.Message,
        };
      }
    }

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    onSuccess(result.Message);
  };

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-white p-4"
      noValidate
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
    >
      <h3 className="text-sm font-bold text-foreground">تخصیص اعتبار (واریز)</h3>

      <div key={formKey} className="grid gap-4 sm:grid-cols-2">
        <div className="flex w-full flex-col gap-1.5">
          <DropDownField
            label="تأمین‌کننده"
            name="ProviderId"
            placeholder="انتخاب کنید..."
            options={providers}
            state={formState}
            setter={setFormStateWithErrorClear}
            required
            disabled={isSubmitting || providers.length === 0}
            validationMessage="تأمین‌کننده را انتخاب کنید"
          />
          {fieldErrors.ProviderId ? (
            <span className="text-xs text-red-500">{fieldErrors.ProviderId}</span>
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-1.5">
          <InputField
            label="مبلغ واریز (تومان)"
            name="Amount"
            placeholder="مثلاً ۱۰۰۰۰۰۰"
            state={formState}
            setter={setFormStateWithErrorClear}
            required
            validationMessage="این فیلد اجباری می‌باشد"
            validationFunction={(value) => {
              const parsed = Number(value);
              return Number.isFinite(parsed) && parsed > 0;
            }}
          />
          {fieldErrors.Amount ? (
            <span className="text-xs text-red-500">{fieldErrors.Amount}</span>
          ) : null}
        </div>
      </div>

      {feedback ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm leading-6 text-red-700">
          {feedback}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={isSubmitting || providers.length === 0}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "در حال ثبت..." : "ثبت واریز"}
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onCancel}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand/40 bg-brand-soft/50 px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          انصراف
        </button>
      </div>
    </form>
  );
};

export default DepositContainer;
