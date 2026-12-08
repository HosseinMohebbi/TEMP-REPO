"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CreateOrderAddressInputDTO } from "@/Application/Orders/DTOs/Inputs/CreateOrderInputDTO";
import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import AdressSection, {
  EMPTY_ADDRESS_FORM,
  validateAddressForm,
} from "@/Presentation/Panel/Cart/Review/AdressSection";
import OrderDetail from "@/Presentation/Panel/Cart/Review/OrderDetail";
import PricingSection from "@/Presentation/Panel/Cart/Review/PricingSection";
import SubmitOrderButton from "@/Presentation/Panel/Cart/Review/SubmitOrderButton";
import TermsSection, {
  TERMS_COUNT,
} from "@/Presentation/Panel/Cart/Review/TermsSection";
import SuccessfullResult from "@/Presentation/Panel/Cart/SuccessfullResult";
import { useCart } from "@/Presentation/Panel/useCart";

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function getNumber(value: CreateProductFormData[string] | undefined): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(getScalar(value));
  return Number.isFinite(parsed) ? parsed : 0;
}

function toCreateOrderAddress(
  form: CreateProductFormData,
): CreateOrderAddressInputDTO {
  return {
    ReceiverName: getScalar(form.RecipientName).trim(),
    ReceiverPhoneNumber: getScalar(form.RecipientMobile).trim(),
    CityId: getNumber(form.CityId),
    ProvinceId: getNumber(form.ProvinceId),
    PostalCode: getScalar(form.PostalCode).trim(),
    Address: getScalar(form.Address).trim(),
  };
}

const Content = () => {
  const { cart } = useCart();
  const [addressForm, setAddressForm] =
    useState<CreateProductFormData>(EMPTY_ADDRESS_FORM);
  const [checkedTerms, setCheckedTerms] = useState<boolean[]>(() =>
    Array.from({ length: TERMS_COUNT }, () => false),
  );
  const [termsError, setTermsError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [successResult, setSuccessResult] =
    useState<CreateOrderOutputDTO | null>(null);

  const acceptTerms = checkedTerms.every(Boolean);
  const orderAddress = useMemo(
    () => toCreateOrderAddress(addressForm),
    [addressForm],
  );

  if (successResult) {
    return (
      <SuccessfullResult
        orderId={successResult.OrderId}
        totalCost={successResult.TotalCost}
      />
    );
  }

  if (cart.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          نهایی کردن سفارش
        </h2>
        <Link
          href="/panel/cart"
          className="inline-flex h-10 items-center justify-center rounded-2xl bg-brand-soft px-4 text-sm font-bold text-brand transition-colors hover:bg-brand-soft/80"
        >
          بازگشت به سبد خرید
        </Link>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
        <div className="min-w-0 space-y-4">
          <OrderDetail />

          <AdressSection
            formState={addressForm}
            setFormState={(action) => {
              setAddressForm(action);
              setFormError(null);
            }}
          />

          <TermsSection
            checked={checkedTerms}
            error={termsError}
            onChange={(index, value) => {
              setCheckedTerms((previous) => {
                const next = [...previous];
                next[index] = value;
                return next;
              });
              setTermsError(null);
            }}
          />
        </div>

        <aside className="space-y-3 lg:sticky lg:top-4">
          <PricingSection />

          {formError ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </p>
          ) : null}

          <SubmitOrderButton
            address={orderAddress}
            acceptTerms={acceptTerms}
            onBeforeSubmit={() => {
              const addressError = validateAddressForm(addressForm);
              if (addressError) {
                setFormError(addressError);
                setTermsError(null);
                return false;
              }

              if (!acceptTerms) {
                setTermsError("برای ثبت سفارش باید همه تعهدات را بپذیرید.");
                setFormError(null);
                return false;
              }

              setFormError(null);
              setTermsError(null);
              return true;
            }}
            onSuccess={setSuccessResult}
          />
        </aside>
      </div>
    </div>
  );
};

export default Content;
