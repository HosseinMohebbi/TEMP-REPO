import type { Dispatch, SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { DocumentIcon } from "@/Presentation/Svgs/DocumentIcon";
import StepTitleBox from "../StepTitleBox";
import UploadContainer from "../UploadContainer";

type StepTwoProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
};

const StepTwo = ({ formData, setFormData }: StepTwoProps) => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <StepTitleBox
        title="بارگذاری تصاویر"
        icon={<DocumentIcon className="size-5" />}
      />
      <UploadContainer formData={formData} setFormData={setFormData} />
    </div>
  );
};

export default StepTwo;
