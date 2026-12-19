import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class CreateCartService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (): Promise<{ CartId: number }> => {
    const response = await this.repo.Cart.Create();
    return { CartId: response.cartId };
  };
}
