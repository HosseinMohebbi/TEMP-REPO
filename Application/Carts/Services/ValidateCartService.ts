import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class ValidateCartService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Validate = async () => {
    const response = await this.repo.Cart.Validate();
    return {
      IsValid: Boolean(response.isValid),
      Errors: response.errors,
    };
  };
}
