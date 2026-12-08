import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeleteAttributeServiceInputDTO } from "../DTOs/Input/DeleteAttributeServiceInputDTO";
import type { DeleteAttributeServiceOutputDTO } from "../DTOs/Output/DeleteAttributeServiceOutputDTO";
import type { IDeleteAttributeService } from "../Interfaces/IDeleteAttributeService";

export class DeleteAttributeService implements IDeleteAttributeService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  private delete = async (
    action: () => Promise<{ status?: boolean; message?: string | null }>,
    successMessage: string,
    fallbackMessage: string,
  ): Promise<DeleteAttributeServiceOutputDTO> => {
    try {
      const response = await action();

      if (response?.status === false) {
        return {
          Success: false,
          Message: response.message?.trim() || fallbackMessage,
        };
      }

      return {
        Success: true,
        Message: response.message?.trim() || successMessage,
      };
    } catch (error) {
      return {
        Success: false,
        Message: error instanceof Error ? error.message : fallbackMessage,
      };
    }
  };

  DeleteCategory = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteCategory(input.Id),
      "دسته‌بندی با موفقیت حذف شد.",
      "حذف دسته‌بندی ناموفق بود.",
    );

  DeleteProductMainCategory = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductMainCategory(input.Id),
      "دسته اصلی کالا با موفقیت حذف شد.",
      "حذف دسته اصلی کالا ناموفق بود.",
    );

  DeleteProductSubCategory = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductSubCategory(input.Id),
      "زیردسته کالا با موفقیت حذف شد.",
      "حذف زیردسته کالا ناموفق بود.",
    );

  DeleteProductColor = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductColor(input.Id),
      "رنگ با موفقیت حذف شد.",
      "حذف رنگ ناموفق بود.",
    );

  DeleteProductBrand = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductBrand(input.Id),
      "برند با موفقیت حذف شد.",
      "حذف برند ناموفق بود.",
    );

  DeleteProductMaterial = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductMaterial(input.Id),
      "جنس با موفقیت حذف شد.",
      "حذف جنس ناموفق بود.",
    );

  DeleteProductUnit = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductUnit(input.Id),
      "واحد کالا با موفقیت حذف شد.",
      "حذف واحد کالا ناموفق بود.",
    );

  DeleteProductSizeUnit = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductSizeUnit(input.Id),
      "سایز با موفقیت حذف شد.",
      "حذف سایز ناموفق بود.",
    );

  DeleteProductType = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteProductType(input.Id),
      "نوع محصول با موفقیت حذف شد.",
      "حذف نوع محصول ناموفق بود.",
    );

  DeleteServiceCostCategory = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteServiceCostCategory(input.Id),
      "تعرفه خدمات با موفقیت حذف شد.",
      "حذف تعرفه خدمات ناموفق بود.",
    );

  DeleteServiceCostCategoryCost = (input: DeleteAttributeServiceInputDTO) =>
    this.delete(
      () => this.repo.Attributes.DeleteServiceCostCategoryCost(input.Id),
      "قیمت تعرفه خدمات با موفقیت حذف شد.",
      "حذف قیمت تعرفه خدمات ناموفق بود.",
    );
}
