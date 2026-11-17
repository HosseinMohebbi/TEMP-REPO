import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ApproveProductServiceInputDTO } from "../DTOs/Input/ApproveProductServiceInputDTO";
import type { ApproveProductServiceOutputDTO } from "../DTOs/Output/ApproveProductServiceOutputDTO";

export class ApproveProductService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Approve = async (
    input: ApproveProductServiceInputDTO,
  ): Promise<ApproveProductServiceOutputDTO> => {
    try {
      const result = await this.repo.Admin.ApproveProduct(input.ProductId, {
        ourPrice: input.OurPrice,
        realPrice: input.RealPrice,
      });

      return {
        Success: true,
        Message: "کالا با موفقیت تأیید و منتشر شد.",
        NewStatus: result.newStatus,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "تأیید و انتشار کالا ناموفق بود.",
      };
    }
  };
}
