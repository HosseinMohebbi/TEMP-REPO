import { IAdminRepository } from "@/Application/Repos/Admin/Interface/IAdminRepository";
import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { ICartRepository } from "@/Application/Repos/Cart/Interface/ICartRepository";
import { IGeoRepository } from "@/Application/Repos/Geo/Interface/IGeoRepository";
import { INeedyPeopleRepository } from "@/Application/Repos/NeedyPeople/Interface/INeedyPeopleRepository";
import { IGroupCreditRepository } from "@/Application/Repos/GroupCredit/Interface/IGroupCreditRepository";
import { IInventoryRepository } from "@/Application/Repos/Inventory/Interface/IInventoryRepository";
import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { IOrderRepository } from "@/Application/Repos/Order/Interface/IOrderRepository";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";

export interface IRepository {
  Admin: IAdminRepository;
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
  User: IUserRepository;
  IO: IIORepository;
  PeopleGroup: IPeopleGroupRepository;
  GroupCredit: IGroupCreditRepository;
  Product: IProductRepository;
  Provider: IProviderRepository;
  Stock: IStockRepository;
  Order: IOrderRepository;
  Inventory: IInventoryRepository;
  Geo: IGeoRepository;
  Cart: ICartRepository;
  NeedyPeople: INeedyPeopleRepository;
}
