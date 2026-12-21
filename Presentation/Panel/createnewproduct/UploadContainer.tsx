"use client";

import type { Dispatch, SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import ImageUploadField from "./ImageUploadField";

const imageSlots = ["image1", "image2", "image3", "image4"] as const;

type UploadContainerProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
  errorMessage?: string | null;
};

const UploadContainer = ({
  formData,
  setFormData,
  errorMessage = null,
}: UploadContainerProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-4">
        {imageSlots.map((slot) => (
          <ImageUploadField
            key={slot}
            name="images"
            secondName={slot}
            state={formData}
            setter={setFormData}
          />
        ))}
      </div>
      {errorMessage ? (
        <p className="text-xs text-red-500">{errorMessage}</p>
      ) : null}
    </div>
  );
};

export default UploadContainer;
