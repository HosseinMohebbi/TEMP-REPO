import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { AttributesRepository } from "./AttributesRepository";
import { AuthRepository } from "./AuthRepository";
import { IORepository } from "./IORepository";
import { PeopleGroupRepository } from "./PeopleGroupRepository";
import { ProviderRepository } from "./ProviderRepository";
import { StockRepository } from "./StockRepository";
import { UserRepository } from "./UserRepository";

export class Repository implements IRepository {
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
  User: IUserRepository;
  IO: IIORepository;
  PeopleGroup: IPeopleGroupRepository;
  Provider: IProviderRepository;
  Stock: IStockRepository;

  constructor(http: IHttpMethod) {
    this.Attributes = new AttributesRepository(http);
    this.Auth = new AuthRepository(http);
    this.User = new UserRepository(http);
    this.IO = new IORepository(http);
    this.PeopleGroup = new PeopleGroupRepository(http);
    this.Provider = new ProviderRepository(http);
    this.Stock = new StockRepository(http);
  }
}
