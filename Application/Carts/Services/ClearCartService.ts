import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class ClearCartService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Clear = async () => {
    const response = await this.repo.Cart.Clear();
    return {
      CartId: response.cartId,
      ClearedItemsCount: response.clearedItemsCount,
    };
  };
}
