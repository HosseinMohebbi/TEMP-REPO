import type { Dispatch, SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CartIcon } from "@/Presentation/Svgs/CartIcon";
import Form from "../Form";
import StepTitleBox from "../StepTitleBox";

type StepOneProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
  showErrors?: boolean;
};

const StepOne = ({ formData, setFormData, showErrors = false }: StepOneProps) => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <StepTitleBox
        title="ثبت اطلاعات کالا"
        icon={<CartIcon className="size-5" />}
      />
      <Form
        formData={formData}
        setFormData={setFormData}
        showErrors={showErrors}
      />
    </div>
  );
};

export default StepOne;
