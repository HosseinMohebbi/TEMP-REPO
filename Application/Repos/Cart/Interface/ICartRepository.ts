import { CreateCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemRequest";
import { CreateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/CreateCartItemNeedyPersonRequest";
import { UpdateCartItemNeedyPersonRequest } from "@/Application/Repos/Cart/Models/Requests/UpdateCartItemNeedyPersonRequest";
import { ValidateSingleCartItemRequest } from "@/Application/Repos/Cart/Models/Requests/ValidateSingleCartItemRequest";
import { ClearCartResponse } from "@/Application/Repos/Cart/Models/Responses/ClearCartResponse";
import { CreateCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemNeedyPersonResponse";
import { CreateCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartItemResponse";
import { CreateCartResponse } from "@/Application/Repos/Cart/Models/Responses/CreateCartResponse";
import { GetCartBillResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartBillResponse";
import { GetCartItemNeedyPeopleRequest } from "@/Application/Repos/Cart/Models/Requests/GetCartItemNeedyPeopleRequest";
import { GetCartItemNeedyPeopleResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartItemNeedyPeopleResponse";
import { GetCartResponse } from "@/Application/Repos/Cart/Models/Responses/GetCartResponse";
import { GetProductsCountByProvidersResponse } from "@/Application/Repos/Cart/Models/Responses/GetProductsCountByProvidersResponse";
import { DeleteCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/DeleteCartItemNeedyPersonResponse";
import { IncreaseCartItemByOneResponse } from "@/Application/Repos/Cart/Models/Responses/IncreaseCartItemByOneResponse";
import { ReduceCartItemByOneResponse } from "@/Application/Repos/Cart/Models/Responses/ReduceCartItemByOneResponse";
import { RemoveCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/RemoveCartItemResponse";
import { UpdateCartItemNeedyPersonResponse } from "@/Application/Repos/Cart/Models/Responses/UpdateCartItemNeedyPersonResponse";
import { ValidateCartResponse } from "@/Application/Repos/Cart/Models/Responses/ValidateCartResponse";
import { ValidateSingleCartItemResponse } from "@/Application/Repos/Cart/Models/Responses/ValidateSingleCartItemResponse";

export interface ICartRepository {
  Create: () => Promise<CreateCartResponse>;
  Get: () => Promise<GetCartResponse>;
  GetBill: () => Promise<GetCartBillResponse>;
  GetProductsCountByProviders: () => Promise<GetProductsCountByProvidersResponse>;
  CreateItem: (request: CreateCartItemRequest) => Promise<CreateCartItemResponse>;
  Clear: () => Promise<ClearCartResponse>;
  IncreaseItem: (cartItemId: number) => Promise<IncreaseCartItemByOneResponse>;
  ReduceItem: (cartItemId: number) => Promise<ReduceCartItemByOneResponse>;
  RemoveItem: (cartItemId: number) => Promise<RemoveCartItemResponse>;
  Validate: () => Promise<ValidateCartResponse>;
  ValidateItem: (
    request: ValidateSingleCartItemRequest,
  ) => Promise<ValidateSingleCartItemResponse>;
  GetItemNeedyPeople: (
    request: GetCartItemNeedyPeopleRequest,
  ) => Promise<GetCartItemNeedyPeopleResponse>;
  CreateItemNeedyPerson: (
    request: CreateCartItemNeedyPersonRequest,
  ) => Promise<CreateCartItemNeedyPersonResponse>;
  UpdateItemNeedyPerson: (
    request: UpdateCartItemNeedyPersonRequest,
  ) => Promise<UpdateCartItemNeedyPersonResponse>;
  DeleteItemNeedyPerson: (
    cartItemNeedyPersonId: number,
  ) => Promise<DeleteCartItemNeedyPersonResponse>;
}
