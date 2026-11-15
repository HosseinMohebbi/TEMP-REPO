"use client";

import type { Dispatch, SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import ImageUploadField from "./ImageUploadField";

const imageSlots = ["image1", "image2", "image3", "image4"] as const;

type UploadContainerProps = {
  formData: CreateProductFormData;
  setFormData: Dispatch<SetStateAction<CreateProductFormData>>;
};

const UploadContainer = ({ formData, setFormData }: UploadContainerProps) => {
  return (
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
  );
};

export default UploadContainer;
