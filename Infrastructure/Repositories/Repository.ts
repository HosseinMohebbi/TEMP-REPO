import { IAdminRepository } from "@/Application/Repos/Admin/Interface/IAdminRepository";
import { IAttributesRepository } from "@/Application/Repos/Attributes/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { ICartRepository } from "@/Application/Repos/Cart/Interface/ICartRepository";
import { IGeoRepository } from "@/Application/Repos/Geo/Interface/IGeoRepository";
import { INeedyPeopleRepository } from "@/Application/Repos/NeedyPeople/Interface/INeedyPeopleRepository";
import { IGroupCreditRepository } from "@/Application/Repos/GroupCredit/Interface/IGroupCreditRepository";
import { IInventoryRepository } from "@/Application/Repos/Inventory/Interface/IInventoryRepository";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IIORepository } from "@/Application/Repos/IO/Interface/IIORepository";
import { IOrderRepository } from "@/Application/Repos/Order/Interface/IOrderRepository";
import { IPeopleGroupRepository } from "@/Application/Repos/PeopleGroup/Interface/IPeopleGroupRepository";
import { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { IProviderRepository } from "@/Application/Repos/Provider/Interface/IProviderRepository";
import { IStockRepository } from "@/Application/Repos/Stock/Interface/IStockRepository";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { AdminRepository } from "./AdminRepository";
import { AttributesRepository } from "./AttributesRepository";
import { AuthRepository } from "./AuthRepository";
import { CartRepository } from "./CartRepository";
import { GeoRepository } from "./GeoRepository";
import { NeedyPeopleRepository } from "./NeedyPeopleRepository";
import { GroupCreditRepository } from "./GroupCreditRepository";
import { InventoryRepository } from "./InventoryRepository";
import { IORepository } from "./IORepository";
import { OrderRepository } from "./OrderRepository";
import { PeopleGroupRepository } from "./PeopleGroupRepository";
import { ProductRepository } from "./ProductRepository";
import { ProviderRepository } from "./ProviderRepository";
import { StockRepository } from "./StockRepository";
import { UserRepository } from "./UserRepository";

export class Repository implements IRepository {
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

  constructor(http: IHttpMethod) {
    this.Admin = new AdminRepository(http);
    this.Attributes = new AttributesRepository(http);
    this.Auth = new AuthRepository(http);
    this.User = new UserRepository(http);
    this.IO = new IORepository(http);
    this.PeopleGroup = new PeopleGroupRepository(http);
    this.GroupCredit = new GroupCreditRepository(http);
    this.Product = new ProductRepository(http);
    this.Provider = new ProviderRepository(http);
    this.Stock = new StockRepository(http);
    this.Order = new OrderRepository(http);
    this.Inventory = new InventoryRepository(http);
    this.Geo = new GeoRepository(http);
    this.Cart = new CartRepository(http);
    this.NeedyPeople = new NeedyPeopleRepository(http);
  }
}
