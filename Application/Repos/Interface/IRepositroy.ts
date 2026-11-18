import { IAdminRepository } from "@/Application/Repos/Admin/Interface/IAdminRepository";
import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { IGeoRepository } from "@/Application/Repos/Geo/Interface/IGeoRepository";
import { IOrderRepository } from "@/Application/Repos/Order/Interface/IOrderRepository";

export interface IRepository {
  Admin: IAdminRepository;
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
  User: IUserRepository;
  IO: IIORepository;
  PeopleGroup: IPeopleGroupRepository;
  Product: IProductRepository;
  Provider: IProviderRepository;
  Stock: IStockRepository;
  Order: IOrderRepository;
  Geo: IGeoRepository;
}
