import { CreateOrderRequest } from "@/Application/Repos/Order/Models/Requests/CreateOrderRequest";
import { GetActiveOrdersForStockHolderRequest } from "@/Application/Repos/Order/Models/Requests/GetActiveOrdersForStockHolderRequest";
import { GetAllOrdersCountRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersCountRequest";
import { GetAllOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetAllOrdersRequest";
import { GetApprovedOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetApprovedOrdersRequest";
import { GetOutboundedOrdersRequest } from "@/Application/Repos/Order/Models/Requests/GetOutboundedOrdersRequest";
import { SetOrderPostCodeRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPostCodeRequest";
import { SetOrderPaidRequest } from "@/Application/Repos/Order/Models/Requests/SetOrderPaidRequest";
import { UpdateOrderRequest } from "@/Application/Repos/Order/Models/Requests/UpdateOrderRequest";
import { CancelOrderResponse } from "@/Application/Repos/Order/Models/Responses/CancelOrderResponse";
import { CreateOrderResponse } from "@/Application/Repos/Order/Models/Responses/CreateOrderResponse";
import { GetActiveOrdersForStockHolderResponse } from "@/Application/Repos/Order/Models/Responses/GetActiveOrdersForStockHolderResponse";
import { GetAllOrdersCountResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersCountResponse";
import { GetAllOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetAllOrdersResponse";
import { GetApprovedOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetApprovedOrdersResponse";
import { GetOrderFullDetailResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderFullDetailResponse";
import { GetOrderReceiverInfoResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderReceiverInfoResponse";
import { GetOrderResponse } from "@/Application/Repos/Order/Models/Responses/GetOrderResponse";
import { GetOutboundedOrdersResponse } from "@/Application/Repos/Order/Models/Responses/GetOutboundedOrdersResponse";
import { SetOrderPaidResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPaidResponse";
import { SetOrderPostCodeResponse } from "@/Application/Repos/Order/Models/Responses/SetOrderPostCodeResponse";
import { UpdateOrderResponse } from "@/Application/Repos/Order/Models/Responses/UpdateOrderResponse";
import { ValidateOrderRequest } from "../Models/Requests/ValidateOrderRequest";
import { CalculateOrderPricesResponse } from "../Models/Responses/CalculateOrderPricesResponse";
import { ValidateOrderResponse } from "../Models/Responses/ValidateOrderResponse";

export interface IOrderRepository {
  Create: (request: CreateOrderRequest) => Promise<CreateOrderResponse>;
  Update: (
    orderId: number,
    request: UpdateOrderRequest,
  ) => Promise<UpdateOrderResponse>;
  Cancel: (orderId: number) => Promise<CancelOrderResponse>;
  SetPaid: (request: SetOrderPaidRequest) => Promise<SetOrderPaidResponse>;
  GetAll: (request?: GetAllOrdersRequest) => Promise<GetAllOrdersResponse>;
  GetAllCount: (
    request?: GetAllOrdersCountRequest,
  ) => Promise<GetAllOrdersCountResponse>;
  GetActiveForStockHolder: (
    request?: GetActiveOrdersForStockHolderRequest,
  ) => Promise<GetActiveOrdersForStockHolderResponse>;
  GetOutboundedOrders: (
    request?: GetOutboundedOrdersRequest,
  ) => Promise<GetOutboundedOrdersResponse>;
  GetApprovedOrders: (
    request?: GetApprovedOrdersRequest,
  ) => Promise<GetApprovedOrdersResponse>;
  SetPostCode: (
    orderId: number,
    request: SetOrderPostCodeRequest,
  ) => Promise<SetOrderPostCodeResponse>;
  Get: (orderId: number) => Promise<GetOrderResponse>;
  GetReceiverInfo: (orderId: number) => Promise<GetOrderReceiverInfoResponse>;
  GetFullDetail: (orderId: number) => Promise<GetOrderFullDetailResponse>;
  ValidateOrder: (
    request: ValidateOrderRequest,
  ) => Promise<ValidateOrderResponse>;
  /** Body shape matches ValidateOrderRequest on the API. */
  CalculatePrices: (
    request: ValidateOrderRequest,
  ) => Promise<CalculateOrderPricesResponse>;
}
