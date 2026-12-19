import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class CreateCartItemNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (input: { CartItemId: number; NeedyPersonId: number }) => {
    const cartItemId = Number(input.CartItemId);
    const needyPersonId = Number(input.NeedyPersonId);

    if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
      throw new Error("شناسه آیتم سبد نامعتبر است.");
    }
    if (!Number.isFinite(needyPersonId) || needyPersonId <= 0) {
      throw new Error("شناسه فرد نیازمند نامعتبر است.");
    }

    const response = await this.repo.Cart.CreateItemNeedyPerson({
      cartItemId,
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
