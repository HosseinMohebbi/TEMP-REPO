import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class ReduceCartItemService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Reduce = async (cartItemId: number) => {
    if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
      throw new Error("شناسه آیتم سبد نامعتبر است.");
    }

    const response = await this.repo.Cart.ReduceItem(cartItemId);
    return {
      CartId: response.cartId,
      ItemId: response.itemId,
      Count: response.count,
      IsRemoved: response.isRemoved,
    };
  };
}
