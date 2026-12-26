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
  const [formError, setFormError] = useState<string | null>(null);
  const [successResult, setSuccessResult] =
    useState<CreateOrderOutputDTO | null>(null);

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
    <div className="space-y-5">
      {orderDetail}

      {needyPeople}

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)]">
        <AdressSection
          formState={addressForm}
          provinces={review.Provinces}
          provincesError={review.ProvincesError}
          setFormState={(action) => {
            setAddressForm(action);
            setFormError(null);
          }}
        />

        <aside className="min-w-0 space-y-3 lg:sticky lg:top-4">
          {pricing}

          {formError ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </p>
          ) : null}

          <SubmitOrderButton
            items={review.SubmitItems}
            address={orderAddress}
            onBeforeSubmit={() => {
              const addressError = validateAddressForm(addressForm);
              if (addressError) {
                setFormError(addressError);
                return false;
              }

              setFormError(null);
              return true;
            }}
            onSuccess={setSuccessResult}
          />
        </aside>
      </div>
    </div>
  );
};

export default ReviewCheckoutForm;
