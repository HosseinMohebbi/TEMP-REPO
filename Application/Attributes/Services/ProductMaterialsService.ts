import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ProductMaterialItemDTO = {
  Id: number;
  Name: string;
  SubCategoryId: number;
  IsActive: boolean;
};

export class ProductMaterialsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    subCategoryId: number,
    isActive?: boolean,
  ): Promise<ProductMaterialItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductMaterials(
      subCategoryId,
      isActive,
    );
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      SubCategoryId: item.subCategoryId,
      IsActive: resolveIsActive(item),
    }));
  };

  Create = async (input: {
    Name: string;
    SubCategoryId: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductMaterial({
        name: input.Name,
        subCategoryId: input.SubCategoryId,
      });
      return { Success: true, Message: "ماده با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت ماده ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductMaterial(input.Id, {
        name: input.Name,
      });
      return { Success: true, Message: "ماده با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش ماده ناموفق بود.",
      };
    }
  };

  AddAllToSubCategory = async (
    subCategoryId: number,
  ): Promise<AttributeMutationServiceOutputDTO & { AddedCount?: number }> => {
    try {
      const response =
        await this.repo.Attributes.AddAllMaterialsToSubCategory(subCategoryId);

      return {
        Success: true,
        Message: "تمام جنس‌ها با موفقیت به زیردسته اضافه شدند.",
        AddedCount: response.addedCount,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "افزودن تمام جنس‌ها به زیردسته ناموفق بود.",
      };
    }
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveProductMaterial(id);
      return { Success: true, Message: "جنس با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "فعال‌سازی جنس ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveProductMaterial(id);
      return { Success: true, Message: "جنس با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی جنس ناموفق بود.",
      };
    }
  };
}
