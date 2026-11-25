import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import type { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type {
  CreateProductFormData,
  CreateProductFormDataValue,
  CreateProductServiceInputDTO,
} from "../DTOs/Input/CreateProductServiceInputDTO";
import type { CreateProductServiceOutputDTO } from "../DTOs/Output/CreateProductServiceOutputDTO";
import type { ICreateProductService } from "../Interfaces/ICreateProductService";

const IMAGE_SLOTS = ["image1", "image2", "image3", "image4"] as const;

const getScalar = (
  formData: CreateProductFormData,
  key: string,
): string => {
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

const getNumberArray = (
  formData: CreateProductFormData,
  key: string,
): number[] => {
  const value = formData[key];
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(
    (item): item is number => typeof item === "number" && Number.isFinite(item),
  );
};

const mapFormDataToRequest = (
  formData: CreateProductFormData,
): CreateProductRequest => {
  const name = getScalar(formData, "ProductName");
  if (!name) {
    throw new Error("نام کالا الزامی است.");
  }

  const details = getScalar(formData, "Details");
  if (!details) {
    throw new Error("مشخصات فنی الزامی است.");
  }

  const description = getScalar(formData, "Description");
  if (!description) {
    throw new Error("توضیحات محصول الزامی است.");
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

  const imageItems: CreateProductRequest["imageItems"] = [];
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

  const colorIds = getNumberArray(formData, "ColorIds");
  if (colorIds.length === 0) {
    throw new Error("حداقل یک رنگ برای محصول الزامی است.");
  }

  const sizeUnits = getNumberArray(formData, "SizeUnits") as ProductSizeUnit[];
  const productUnit = getOptionalEnumNumber(formData, "ProductUnit");
  const materialId = getOptionalEnumNumber(formData, "MaterialId");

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
    colorIds,
    brandId: getRequiredNumber(formData, "BrandId", "برند"),
    type,
    materialId,
    details,
    description,
    serviceCostCategoryId: getRequiredNumber(
      formData,
      "ServiceCostCategoryId",
      "رده هزینه خدمات",
    ),
    productUnit: productUnit as ProductUnit | null,
    sizeUnits,
    imageItems,
  };
};

export class CreateProductService implements ICreateProductService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateProductServiceInputDTO,
  ): Promise<CreateProductServiceOutputDTO> => {
    try {
      const request = mapFormDataToRequest(input.FormData);
      const response = await this.repo.Product.Create(request);

      return {
        Success: true,
        Message: "محصول با موفقیت ثبت شد.",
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
        Message:
          error instanceof Error ? error.message : "ثبت محصول ناموفق بود.",
        Id: null,
        ProductCode: null,
        BarcodeFileId: null,
      };
    }
  };
}
