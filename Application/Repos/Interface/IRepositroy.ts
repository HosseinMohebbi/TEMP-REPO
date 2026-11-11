import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";

export interface IRepository {
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
  User: IUserRepository;
  IO: IIORepository;
  PeopleGroup: IPeopleGroupRepository;
  Provider: IProviderRepository;
  Stock: IStockRepository;
}
