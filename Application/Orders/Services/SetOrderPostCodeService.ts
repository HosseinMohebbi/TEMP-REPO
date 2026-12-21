import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { SetOrderPostCodeInputDTO } from "../DTOs/Inputs/SetOrderPostCodeInputDTO";
import type { SetOrderPostCodeOutputDTO } from "../DTOs/Outputs/SetOrderPostCodeOutputDTO";
import type { ISetOrderPostCodeService } from "../Interfaces/ISetOrderPostCodeService";

export class SetOrderPostCodeService implements ISetOrderPostCodeService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  SetPostCode = async (
    input: SetOrderPostCodeInputDTO,
  ): Promise<SetOrderPostCodeOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    const postCode = input.PostCode.trim();
    if (!postCode) {
      throw new Error("کد رهگیری الزامی است.");
    }

    const response = await this.repo.Order.SetPostCode(input.OrderId, {
      postCode,
    });

    return {
      OrderId: response.orderId,
      PostCode: response.postCode,
      Status: response.status,
    };
  };
}
