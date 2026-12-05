import { ApproveProductRequest } from "@/Application/Repos/Admin/Models/Requests/ApproveProductRequest";
import { ChangePasswordRequest } from "@/Application/Repos/Admin/Models/Requests/ChangePasswordRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Admin/Models/Requests/GetAllProductsRequest";
import { ApproveProductResponse } from "@/Application/Repos/Admin/Models/Responses/ApproveProductResponse";
import { ChangePasswordResponse } from "@/Application/Repos/Admin/Models/Responses/ChangePasswordResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Admin/Models/Responses/GetAllProductsResponse";
import { GetProductsStatusesResponse } from "@/Application/Repos/Admin/Models/Responses/GetProductsStatusesResponse";
import { RejectProductResponse } from "@/Application/Repos/Admin/Models/Responses/RejectProductResponse";
import { SendForReviewProductResponse } from "@/Application/Repos/Admin/Models/Responses/SendForReviewProductResponse";
import { ChangeOrderStatusResponse } from "@/Application/Repos/Admin/Models/Responses/ChangeOrderStatusResponse";

export interface IAdminRepository {
  GetAllProducts: (
    request?: GetAllProductsRequest,
  ) => Promise<GetAllProductsResponse>;
  GetProductsStatuses: () => Promise<GetProductsStatusesResponse>;
  ApproveProduct: (
    id: number,
    request: ApproveProductRequest,
  ) => Promise<ApproveProductResponse>;
  RejectProduct: (id: number) => Promise<RejectProductResponse>;
  SendForReviewProduct: (id: number) => Promise<SendForReviewProductResponse>;
  ApproveOrder: (orderId: number) => Promise<ChangeOrderStatusResponse>;
  RejectOrder: (orderId: number) => Promise<ChangeOrderStatusResponse>;
  ChangePassword: (
    userId: number,
    request: ChangePasswordRequest,
  ) => Promise<ChangePasswordResponse>;
}
