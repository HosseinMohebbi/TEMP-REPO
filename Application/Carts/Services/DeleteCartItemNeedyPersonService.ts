import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class DeleteCartItemNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Delete = async (cartItemNeedyPersonId: number) => {
    if (!Number.isFinite(cartItemNeedyPersonId) || cartItemNeedyPersonId <= 0) {
      throw new Error("شناسه نیازمند آیتم سبد نامعتبر است.");
    }

    const response = await this.repo.Cart.DeleteItemNeedyPerson(
      cartItemNeedyPersonId,
    );

    return {
      CartItemId: response.cartItemId,
      DeletedCartItemNeedyPersonId: response.deletedCartItemNeedyPersonId,
      AssignedCount: response.assignedCount,
      MaxCount: response.maxCount,
    };
  };
}
