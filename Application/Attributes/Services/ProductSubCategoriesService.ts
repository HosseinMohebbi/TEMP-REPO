import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";

export type ProductSubCategoryItemDTO = {
  Id: number;
  Name: string;
  Code: string;
  ImageFileId: number;
  ParentId: number;
  ParentName: string;
};

export class ProductSubCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    productCategoryId?: number,
  ): Promise<ProductSubCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductSubCategories(
      productCategoryId,
    );
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      Code: item.code ?? "",
      ImageFileId: item.imageFileId ?? 0,
      ParentId: item.parentId,
      ParentName: item.parentName ?? "",
    }));
  };

  Create = async (input: {
    Name: string;
    Code: string;
    ImageFileId: number;
    ProductCategoryId: number;
    ImportAllMaterials?: boolean;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductSubCategory({
        productSubCategoryName: input.Name,
        code: input.Code,
        imageFileId: input.ImageFileId,
        productCategoryId: input.ProductCategoryId,
        importAllMaterials: input.ImportAllMaterials ?? false,
      });
      return { Success: true, Message: "زیردسته با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت زیردسته ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
    Code: string;
    ImageFileId: number;
    ProductCategoryId: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductSubCategory(input.Id, {
        productSubCategoryName: input.Name,
        code: input.Code,
        imageFileId: input.ImageFileId,
        productCategoryId: input.ProductCategoryId,
      });
      return { Success: true, Message: "زیردسته با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش زیردسته ناموفق بود.",
      };
    }
  };
}
