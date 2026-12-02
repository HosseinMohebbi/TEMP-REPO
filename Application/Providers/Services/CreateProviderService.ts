import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateProviderServiceInputDTO } from "../DTOs/Input/CreateProviderServiceInputDTO";
import type { CreateProviderServiceOutputDTO } from "../DTOs/Output/CreateProviderServiceOutputDTO";
import type { ICreateProviderService } from "../Interfaces/ICreateProviderService";

export class CreateProviderService implements ICreateProviderService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateProviderServiceInputDTO,
  ): Promise<CreateProviderServiceOutputDTO> => {
    try {
      const response = await this.repo.Provider.Create({
        name: input.Name,
        providerType: input.ProviderType,
        isActive: input.IsActive,
        description: input.Description,
        pricingPolicy: input.PricingPolicy,
        discount: input.Discount,
        maxOrdersCount: input.MaxOrdersCount,
        isPublic: input.IsPublic,
        users: input.Users,
      });

      if (response?.providerId == null) {
        return {
          Success: false,
          Message: "ثبت تأمین‌کننده / خیر ناموفق بود.",
          ProviderId: null,
        };
      }

      return {
        Success: true,
        Message: "تأمین‌کننده / خیر با موفقیت ثبت شد.",
        ProviderId: response.providerId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت تأمین‌کننده / خیر ناموفق بود.",
        ProviderId: null,
      };
    }
  };
}
