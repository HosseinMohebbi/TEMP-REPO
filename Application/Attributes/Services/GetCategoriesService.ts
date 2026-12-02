import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";
import { IGetCategoriesService } from "../Interfaces/IGetCategoriesService";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export class GetCategoriesService implements IGetCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetCategories = async (
    isActive?: boolean,
  ): Promise<GetCategoriesServiceOutputDTO[]> => {
    const categories = await this.repo.Attributes.GetCategories(isActive);
    return categories.map((response) => ({
      Id: response.id,
      Name: response.name,
      Description: response.description,
      Code: response.code ?? "",
      ImageFileId:
        response.imageFileId == null || response.imageFileId === ""
          ? null
          : Number(response.imageFileId),
      IsActive: resolveIsActive(response),
    }));
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveCategory(id);
      return { Success: true, Message: "دسته‌بندی با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی دسته‌بندی ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveCategory(id);
      return { Success: true, Message: "دسته‌بندی با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی دسته‌بندی ناموفق بود.",
      };
    }
  };
}
