import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ProductUnitItemDTO = {
  Id: number;
  Name: string;
  Count: number;
  IsActive: boolean;
};

export class ProductUnitsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (isActive?: boolean): Promise<ProductUnitItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductUnits(isActive);
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      Count: item.count ?? 0,
      IsActive: resolveIsActive(item),
    }));
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveProductUnit(id);
      return { Success: true, Message: "واحد با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "فعال‌سازی واحد ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveProductUnit(id);
      return { Success: true, Message: "واحد با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی واحد ناموفق بود.",
      };
    }
  };
}
