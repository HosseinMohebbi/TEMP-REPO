import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class UpdateCartItemNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (input: {
    CartItemNeedyPersonId: number;
    NeedyPersonId: number;
  }) => {
    const cartItemNeedyPersonId = Number(input.CartItemNeedyPersonId);
    const needyPersonId = Number(input.NeedyPersonId);

    if (!Number.isFinite(cartItemNeedyPersonId) || cartItemNeedyPersonId <= 0) {
      throw new Error("شناسه نیازمند آیتم سبد نامعتبر است.");
    }
    if (!Number.isFinite(needyPersonId) || needyPersonId <= 0) {
      throw new Error("شناسه فرد نیازمند نامعتبر است.");
    }

    const response = await this.repo.Cart.UpdateItemNeedyPerson({
      cartItemNeedyPersonId,
      needyPersonId,
    });

    return {
      CartItemNeedyPersonId: response.cartItemNeedyPersonId,
      CartItemId: response.cartItemId,
      NeedyPersonId: response.needyPersonId,
      AssignedCount: response.assignedCount,
      MaxCount: response.maxCount,
    };
  };
}
