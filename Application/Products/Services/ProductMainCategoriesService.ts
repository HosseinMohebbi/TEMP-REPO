import type { AttributeMutationServiceOutputDTO } from "@/Application/Attributes/DTOs/Output/AttributeMutationServiceOutputDTO";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type ProductMainCategoryItemDTO = {
  Id: number;
  Name: string;
  Code: string;
  ImageFileId: number | null;
};

export class ProductMainCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ProductMainCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductMainCategories();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      Code: item.code ?? "",
      ImageFileId: item.imageFileId ?? null,
    }));
  };

  Create = async (input: {
    Name: string;
    Code: string;
    ImageFileId: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductMainCategory({
        name: input.Name,
        code: input.Code,
        imageFileId: input.ImageFileId,
      });
      return { Success: true, Message: "دسته اصلی با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت دسته اصلی ناموفق بود.",
      };
    }
  };
}
