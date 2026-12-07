import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ProductTypeItemDTO = {
  Id: number;
  Name: string;
  SubCategoryId: number;
  IsActive: boolean;
};

export class ProductTypesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    subCategoryId: number,
    isActive?: boolean,
  ): Promise<ProductTypeItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductTypes(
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
      await this.repo.Attributes.CreateProductType({
        name: input.Name,
        subCategoryId: input.SubCategoryId,
      });
      return { Success: true, Message: "نوع محصول با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت نوع محصول ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductType(input.Id, {
        name: input.Name,
      });
      return { Success: true, Message: "نوع محصول با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ویرایش نوع محصول ناموفق بود.",
      };
    }
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveProductType(id);
      return { Success: true, Message: "نوع محصول با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی نوع محصول ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveProductType(id);
      return { Success: true, Message: "نوع محصول با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی نوع محصول ناموفق بود.",
      };
    }
  };
}
