import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { AttributesRepository } from "./AttributesRepository";
import { AuthRepository } from "./AuthRepository";
import { ProviderRepository } from "./ProviderRepository";
import { StockRepository } from "./StockRepository";
import { UserRepository } from "./UserRepository";

export class Repository implements IRepository {
  Attributes: AttributesRepository;
  Auth: AuthRepository;
  User: UserRepository;
  Provider: ProviderRepository;
  Stock: StockRepository;

  constructor(http: IHttp) {
    this.Attributes = new AttributesRepository(http);
    this.Auth = new AuthRepository(http);
    this.User = new UserRepository(http);
    this.Provider = new ProviderRepository(http);
    this.Stock = new StockRepository(http);
  }
}
