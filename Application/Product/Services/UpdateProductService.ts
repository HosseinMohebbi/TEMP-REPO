import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateProductServiceInputDTO } from "../DTOs/Input/UpdateProductServiceInputDTO";
import type { UpdateProductServiceOutputDTO } from "../DTOs/Output/UpdateProductServiceOutputDTO";
import type { IUpdateProductService } from "../Interfaces/IUpdateProductService";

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

      const name = input.Name?.trim() ?? "";
      if (!name) {
        throw new Error("نام کالا الزامی است.");
      }

      if (
        !Number.isFinite(input.MainCategoryId) ||
        input.MainCategoryId <= 0
      ) {
        throw new Error("دسته اصلی الزامی است.");
      }

      if (
        !Number.isFinite(input.SubCategoryTypeId) ||
        input.SubCategoryTypeId <= 0
      ) {
        throw new Error("نوع زیردسته الزامی است.");
      }

      const type = input.Type?.trim() ?? "";
      if (!type) {
        throw new Error("نوع کالا الزامی است.");
      }

      const model = input.Model?.trim() ?? "";
      if (!model) {
        throw new Error("مدل کالا الزامی است.");
      }

      if (!Number.isFinite(input.BrandId) || input.BrandId <= 0) {
        throw new Error("برند الزامی است.");
      }

      if (
        !Number.isFinite(input.ServiceCostCategoryId) ||
        input.ServiceCostCategoryId <= 0
      ) {
        throw new Error("رده هزینه خدمات الزامی است.");
      }

      const imageItems = (input.ImageItems ?? [])
        .filter((item) => Number.isFinite(item.Id) && item.Id > 0)
        .map((item) => ({
          id: item.Id,
          isMain: Boolean(item.IsMain),
        }));

      if (imageItems.length === 0) {
        throw new Error("حداقل یک تصویر برای محصول الزامی است.");
      }

      if (!imageItems.some((item) => item.isMain)) {
        imageItems[0].isMain = true;
      }

      const response = await this.repo.Product.Update(input.Id, {
        name,
        mainCategoryId: input.MainCategoryId,
        subCategoryTypeId: input.SubCategoryTypeId,
        type,
        audienceGroup: input.AudienceGroup,
        brandId: input.BrandId,
        materialId: input.MaterialId ?? null,
        details: input.Details?.trim() || null,
        description: input.Description?.trim() || null,
        model,
        serviceCostCategoryId: input.ServiceCostCategoryId,
        productUnit: input.ProductUnit ?? null,
        imageItems,
      });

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
