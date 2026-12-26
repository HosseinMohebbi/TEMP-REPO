import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AttributeMutationServiceOutputDTO } from "../DTOs/Output/AttributeMutationServiceOutputDTO";
import { resolveIsActive } from "../Utils/resolveIsActive";

export type ServiceCostCategoryCostItemDTO = {
  Id: number;
  Cost: number;
  IsActive: boolean;
};

export type ServiceCostCategoryItemDTO = {
  Id: number;
  Name: string;
  IsActive: boolean;
  Costs: ServiceCostCategoryCostItemDTO[];
  CurrentCost: number | null;
};

export type ServiceCostCategoryPriceItemDTO = {
  Id: number;
  Cost: number;
  IsActive: boolean;
  CreatedAt: string;
};

export type ServiceCostCategoryPriceListDTO = {
  ServiceCostCategoryId: number;
  ServiceCostCategoryName: string;
  Prices: ServiceCostCategoryPriceItemDTO[];
};

function resolveCurrentCost(
  costs: ServiceCostCategoryCostItemDTO[],
): number | null {
  if (costs.length === 0) {
    return null;
  }

  const activeCost = costs.find((cost) => cost.IsActive);
  return (activeCost ?? costs[0])?.Cost ?? null;
}

export class ServiceCostCategoriesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    isActive?: boolean,
  ): Promise<ServiceCostCategoryItemDTO[]> => {
    const items = await this.repo.Attributes.GetServiceCostCategories(isActive);
    return items.map((item) => {
      const costs = (item.costs ?? []).map((cost) => ({
        Id: cost.id,
        Cost: cost.cost,
        IsActive: resolveIsActive(cost),
      }));

      return {
        Id: item.id,
        Name: item.name ?? "",
        IsActive: resolveIsActive(item),
        Costs: costs,
        CurrentCost: resolveCurrentCost(costs),
      };
    });
  };

  GetPriceList = async (
    serviceCostCategoryId: number,
  ): Promise<ServiceCostCategoryPriceListDTO> => {
    const response =
      await this.repo.Attributes.GetServiceCostCategoryPriceList({
        serviceCostCategoryId,
      });

    return {
      ServiceCostCategoryId: response.serviceCostCategoryId,
      ServiceCostCategoryName: response.serviceCostCategoryName ?? "",
      Prices: (response.prices ?? []).map((price) => ({
        Id: price.id,
        Cost: price.cost,
        IsActive: resolveIsActive(price),
        CreatedAt: price.createdAt ?? "",
      })),
    };
  };

  Create = async (input: {
    Name: string;
    Cost: number;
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
      return { Success: true, Message: "تعرفه خدمات با موفقیت به‌روزرسانی شد." };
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

  CreateNewPrice = async (input: {
    Id: number;
    Cost: number;
  }): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.CreateNewPriceForServiceCostCategory(
        input.Id,
        {
          cost: input.Cost,
        },
      );
      return {
        Success: true,
        Message: "هزینه جدید تعرفه با موفقیت ثبت شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت هزینه جدید تعرفه ناموفق بود.",
      };
    }
  };

  Active = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveServiceCostCategory(id);
      return { Success: true, Message: "تعرفه خدمات با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی تعرفه خدمات ناموفق بود.",
      };
    }
  };

  DeActive = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveServiceCostCategory(id);
      return { Success: true, Message: "تعرفه خدمات با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی تعرفه خدمات ناموفق بود.",
      };
    }
  };

  Delete = async (id: number): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      const response = await this.repo.Attributes.DeleteServiceCostCategory(id);

      if (response?.status === false) {
        return {
          Success: false,
          Message:
            response.message?.trim() || "حذف تعرفه خدمات ناموفق بود.",
        };
      }

      return {
        Success: true,
        Message:
          response.message?.trim() || "تعرفه خدمات با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "حذف تعرفه خدمات ناموفق بود.",
      };
    }
  };

  ActiveCost = async (
    id: number,
  ): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.ActiveServiceCostCategoryCost(id);
      return { Success: true, Message: "قیمت تعرفه با موفقیت فعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی قیمت تعرفه ناموفق بود.",
      };
    }
  };

  DeActiveCost = async (
    id: number,
  ): Promise<AttributeMutationServiceOutputDTO> => {
    try {
      await this.repo.Attributes.DeActiveServiceCostCategoryCost(id);
      return { Success: true, Message: "قیمت تعرفه با موفقیت غیرفعال شد." };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی قیمت تعرفه ناموفق بود.",
      };
    }
  };
}
