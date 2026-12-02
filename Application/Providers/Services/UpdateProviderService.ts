import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateProviderServiceInputDTO } from "../DTOs/Input/UpdateProviderServiceInputDTO";
import type { UpdateProviderServiceOutputDTO } from "../DTOs/Output/UpdateProviderServiceOutputDTO";
import type { IUpdateProviderService } from "../Interfaces/IUpdateProviderService";

export class UpdateProviderService implements IUpdateProviderService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateProviderServiceInputDTO,
  ): Promise<UpdateProviderServiceOutputDTO> => {
    try {
      const response = await this.repo.Provider.Update(input.Id, {
        name: input.Name,
        providerType: input.ProviderType,
        isActive: input.IsActive,
        description: input.Description,
        pricingPolicy: input.PricingPolicy,
        discount: input.Discount,
        maxOrdersCount: input.MaxOrdersCount,
        isPublic: input.IsPublic,
      });

      return {
        Success: true,
        Message: "تأمین‌کننده / خیر با موفقیت ویرایش شد.",
        ProviderId: response.providerId ?? input.Id,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ویرایش تأمین‌کننده / خیر ناموفق بود.",
        ProviderId: null,
      };
    }
  };
}
