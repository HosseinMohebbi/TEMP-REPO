import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ProductSizeUnitItemDTO = {
  Id: number;
  Name: string;
  IsActive: boolean;
};

export class ProductSizeUnitsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (isActive?: boolean): Promise<ProductSizeUnitItemDTO[]> => {
    const items = await this.repo.Attributes.GetProductSizeUnits(isActive);
    return items.map((item) => ({
      Id: item.id,
      Name: item.name ?? "",
      IsActive: resolveIsActive(item),
    }));
  };

  Create = async (input: {
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateProductSizeUnit({
        name: input.Name,
      });
      return { Success: true, Message: "سایز با موفقیت ثبت شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت سایز ناموفق بود.",
      };
    }
  };

  Update = async (input: {
    Id: number;
    Name: string;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.UpdateProductSizeUnit(input.Id, {
        name: input.Name,
      });
      return { Success: true, Message: "سایز با موفقیت به‌روزرسانی شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش سایز ناموفق بود.",
      };
    }
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveProductSizeUnit(id);
      return { Success: true, Message: "سایز با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "فعال‌سازی سایز ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveProductSizeUnit(id);
      return { Success: true, Message: "سایز با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی سایز ناموفق بود.",
      };
    }
  };
}
