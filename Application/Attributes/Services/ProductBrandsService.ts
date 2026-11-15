import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";

export type ProductBrandItemDTO = {
  Id: number;
  Name: string;
  SubCategoryId: number;
};

export class ProductBrandsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (subCategoryId: number): Promise<ProductBrandItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductBrands(subCategoryId);
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      SubCategoryId: item.subCategoryId,
    }));
  };

  Create = async (input: {
    Name: string;
    SubCategoryId: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductBrand({
        name: input.Name,
        subCategoryId: input.SubCategoryId,
      });
      return { Success: true, Message: "برند با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت برند ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductBrand(input.Id, {
        name: input.Name,
      });
      return { Success: true, Message: "برند با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش برند ناموفق بود.",
      };
    }
  };
}
