import type { Dispatch, SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { DocumentIcon } from "@/Presentation/Svgs/DocumentIcon";
import StepTitleBox from "../StepTitleBox";
import UploadContainer from "../UploadContainer";

type StepTwoProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
  showErrors?: boolean;
};

const StepTwo = ({ formData, setFormData, showErrors = false }: StepTwoProps) => {
  const images = formData.images;
  const hasImage =
    images != null &&
    typeof images === "object" &&
    !Array.isArray(images) &&
    ["image1", "image2", "image3", "image4"].some((slot) => {
      const id = Number(images[slot]);
      return Number.isFinite(id) && id > 0;
    });

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <StepTitleBox
        title="بارگذاری تصاویر"
        icon={<DocumentIcon className="size-5" />}
      />
      <UploadContainer
        formData={formData}
        setFormData={setFormData}
        errorMessage={
          showErrors && !hasImage ? "حداقل یک تصویر را بارگذاری کنید" : null
        }
      />
    </div>
  );
};

export default StepTwo;
