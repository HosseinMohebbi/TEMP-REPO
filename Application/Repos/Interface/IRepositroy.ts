import { IAttributesRepository } from "@/Application/Repos/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Interface/IAuthRepository";
import { IProviderRepository } from "@/Application/Repos/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/Interface/IUserRepository";

export interface IRepository {
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
  User: IUserRepository;
  Provider: IProviderRepository;
  Stock: IStockRepository;
}
