import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";

export type ServiceCostCategoryItemDTO = {
  Id: number;
  Name: string;
};

export class ServiceCostCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (): Promise<ServiceCostCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetServiceCostCategories();
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
    }));
  };

  Create = async (input: {
    Name: string;
    Cost?: number | null;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateServiceCostCategory({
        name: input.Name,
        cost: input.Cost,
      });
      return { Success: true, Message: "تعرفه خدمات با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت تعرفه خدمات ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateServiceCostCategory(input.Id, {
        name: input.Name,
      });
      return {
        Success: true,
        Message: "تعرفه خدمات با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ویرایش تعرفه خدمات ناموفق بود.",
      };
    }
  };
}
