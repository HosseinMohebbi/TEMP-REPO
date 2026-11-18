import { CreateOrderRequest } from "@/Application/Repos/Order/Models/Requests/CreateOrderRequest";
import { GetAllOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersRequest";
import { SetOrderPaidRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPaidRequest";
import { UpdateOrderRequest } from "@/Application/Repos/Order/Models/Requests/UpdateOrderRequest";
import { CancelOrderResponse } from "@/Application/Repos/Order/Models/Responses/CancelOrderResponse";
import { CreateOrderResponse } from "@/Application/Repos/Order/Models/Responses/CreateOrderResponse";
import { GetAllOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersResponse";
import { SetOrderPaidResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPaidResponse";
import { UpdateOrderResponse } from "@/Application/Repos/Order/Models/Responses/UpdateOrderResponse";

export interface IOrderRepository {
  Create: (request: CreateOrderRequest) => Promise<CreateOrderResponse>;
  Update: (
    orderId: number,
    request: UpdateOrderRequest,
  ) => Promise<UpdateOrderResponse>;
  Cancel: (orderId: number) => Promise<CancelOrderResponse>;
  SetPaid: (request: SetOrderPaidRequest) => Promise<SetOrderPaidResponse>;
  GetAll: (request?: GetAllOrdersRequest) => Promise<GetAllOrdersResponse>;
}