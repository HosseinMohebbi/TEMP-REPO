"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { GetCartReviewPageServiceOutputDTO } from "@/Application/Carts/DTOs/Output/GetCartReviewPageServiceOutputDTO";
import type { CreateOrderAddressInputDTO } from "@/Application/Orders/DTOs/Inputs/CreateOrderInputDTO";
import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import AdressSection, {
  EMPTY_ADDRESS_FORM,
  validateAddressForm,
} from "@/Presentation/Panel/Cart/Review/AdressSection";
import SubmitOrderButton from "@/Presentation/Panel/Cart/Review/SubmitOrderButton";
import TermsSection, {
  TERMS_COUNT,
} from "@/Presentation/Panel/Cart/Review/TermsSection";
import SuccessfullResult from "@/Presentation/Panel/Cart/SuccessfullResult";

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

export type ReviewCheckoutFormProps = {
  review: GetCartReviewPageServiceOutputDTO;
  orderDetail: ReactNode;
  needyPeople: ReactNode;
  pricing: ReactNode;
};

const ReviewCheckoutForm = ({
  review,
  orderDetail,
  needyPeople,
  pricing,
}: ReviewCheckoutFormProps) => {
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

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
      <div className="min-w-0 space-y-4">
        {orderDetail}

        {needyPeople}

        <AdressSection
          formState={addressForm}
          provinces={review.Provinces}
          provincesError={review.ProvincesError}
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
        {pricing}

        {formError ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
            {formError}
          </p>
        ) : null}

        <SubmitOrderButton
          items={review.SubmitItems}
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
  );
};

export default ReviewCheckoutForm;
