import { ApproveProductRequest } from "@/Application/Repos/Admin/Models/Requests/ApproveProductRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Admin/Models/Requests/GetAllProductsRequest";
import { ApproveProductResponse } from "@/Application/Repos/Admin/Models/Responses/ApproveProductResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Admin/Models/Responses/GetAllProductsResponse";
import { RejectProductResponse } from "@/Application/Repos/Admin/Models/Responses/RejectProductResponse";
import { SendForReviewProductResponse } from "@/Application/Repos/Admin/Models/Responses/SendForReviewProductResponse";
import { ChangeOrderStatusResponse } from "@/Application/Repos/Admin/Models/Responses/ChangeOrderStatusResponse";

export interface IAdminRepository {
  GetAllProducts: (
    request?: GetAllProductsRequest,
  ) => Promise<GetAllProductsResponse>;
  ApproveProduct: (
    id: number,
    request: ApproveProductRequest,
  ) => Promise<ApproveProductResponse>;
  RejectProduct: (id: number) => Promise<RejectProductResponse>;
  SendForReviewProduct: (id: number) => Promise<SendForReviewProductResponse>;
  ApproveOrder: (orderId: number) => Promise<ChangeOrderStatusResponse>;
  RejectOrder: (orderId: number) => Promise<ChangeOrderStatusResponse>;
}
