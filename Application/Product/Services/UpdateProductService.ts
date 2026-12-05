import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import type { UpdateProductRequest } from "@/Application/Repos/Product/Models/Requests/UpdateProductRequest";
import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
} from "../DTOs/Input/CreateProductServiceInputDTO";
import type { UpdateProductServiceInputDTO } from "../DTOs/Input/UpdateProductServiceInputDTO";
import type { UpdateProductServiceOutputDTO } from "../DTOs/Output/UpdateProductServiceOutputDTO";
import type { IUpdateProductService } from "../Interfaces/IUpdateProductService";

const IMAGE_SLOTS = ["image1", "image2", "image3", "image4"] as const;

const getScalar = (formData: CreateProductFormData, key: string): string => {
  const value: CreateProductFormDataValue | undefined = formData[key];
  if (value == null || typeof value === "object") {
    return "";
  }
  return String(value).trim();
};

const getRequiredNumber = (
  formData: CreateProductFormData,
  key: string,
  label: string,
): number => {
  const raw = getScalar(formData, key);
  const value = Number(raw);
  if (!raw || !Number.isFinite(value)) {
    throw new Error(`${label} الزامی است.`);
  }
  return value;
};

const getOptionalEnumNumber = (
  formData: CreateProductFormData,
  key: string,
): number | null => {
  const raw = getScalar(formData, key);
  if (!raw) {
    return null;
  }
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
};

const mapFormDataToRequest = (
  formData: CreateProductFormData,
): UpdateProductRequest => {
  const name = getScalar(formData, "ProductName");
  if (!name) {
    throw new Error("نام کالا الزامی است.");
  }

  const type = getScalar(formData, "Type");
  if (!type) {
    throw new Error("مدل کالا الزامی است.");
  }

  const imagesValue = formData.images;
  const images =
    imagesValue != null &&
    typeof imagesValue === "object" &&
    !Array.isArray(imagesValue)
      ? imagesValue
      : {};

  const imageItems: UpdateProductRequest["imageItems"] = [];
  for (const slot of IMAGE_SLOTS) {
    const id = Number(images[slot]);
    if (!Number.isFinite(id) || id <= 0) {
      continue;
    }
    imageItems.push({ id, isMain: imageItems.length === 0 });
  }

  if (imageItems.length === 0) {
    throw new Error("حداقل یک تصویر برای محصول الزامی است.");
  }

  const productUnit = getOptionalEnumNumber(formData, "ProductUnit");
  const materialId = getOptionalEnumNumber(formData, "MaterialId");
  const details = getScalar(formData, "Details");
  const description = getScalar(formData, "Description");

  return {
    name,
    mainCategoryId: getRequiredNumber(
      formData,
      "MainCategoryId",
      "دسته اصلی",
    ),
    subCategoryId: getRequiredNumber(formData, "SubCategoryId", "زیرگروه"),
    audienceGroup: getRequiredNumber(
      formData,
      "AudienceGroup",
      "گروه استفاده‌کننده",
    ) as ProductAudienceGroup,
    brandId: getRequiredNumber(formData, "BrandId", "برند"),
    type,
    materialId,
    details: details || null,
    description: description || null,
    serviceCostCategoryId: getRequiredNumber(
      formData,
      "ServiceCostCategoryId",
      "رده هزینه خدمات",
    ),
    productUnit: productUnit as ProductUnit | null,
    imageItems,
  };
};

export class UpdateProductService implements IUpdateProductService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateProductServiceInputDTO,
  ): Promise<UpdateProductServiceOutputDTO> => {
    try {
      if (!Number.isFinite(input.Id) || input.Id <= 0) {
        throw new Error("شناسه محصول نامعتبر است.");
      }

      const request = mapFormDataToRequest(input.FormData);
      const response = await this.repo.Product.Update(input.Id, request);

      return {
        Success: true,
        Message: "محصول با موفقیت به‌روزرسانی شد.",
        Id: response.id,
        ProductCode: response.productCode ?? null,
        BarcodeFileId:
          response.barcodeFileId && response.barcodeFileId > 0
            ? response.barcodeFileId
            : null,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "ویرایش محصول ناموفق بود."),
        Id: null,
        ProductCode: null,
        BarcodeFileId: null,
      };
    }
  };
}
