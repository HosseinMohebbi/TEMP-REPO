import { CreateStockKeeperRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockKeeperRequest";
import { CreateStockRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockRequest";
import { CreateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockStoragePositionRequest";
import { GetAllStocksRequest } from "@/Application/Repos/Stock/Models/Requests/GetAllStocksRequest";
import { GetStockKeepersRequest } from "@/Application/Repos/Stock/Models/Requests/GetStockKeepersRequest";
import { UpdateStockKeeperRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockKeeperRequest";
import { UpdateStockRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockRequest";
import { UpdateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockStoragePositionRequest";
import { CreateStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockKeeperResponse";
import { CreateStockResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockResponse";
import { CreateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockStoragePositionResponse";
import { GetAllStocksResponse } from "@/Application/Repos/Stock/Models/Responses/GetAllStocksResponse";
import { GetStockKeepersResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockKeepersResponse";
import { GetStockStoragePositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockStoragePositionsResponse";
import { SoftDeleteStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockKeeperResponse";
import { SoftDeleteStockResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockResponse";
import { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStoragePositionResponse";
import { UpdateStockKeeperResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockKeeperResponse";
import { UpdateStockResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockResponse";
import { UpdateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockStoragePositionResponse";
import { AddProductToStockOutboundRequest } from "@/Application/Repos/Stock/Models/Requests/AddProductToStockOutboundRequest";
import { CheckProductWithBarcodeRequest } from "@/Application/Repos/Stock/Models/Requests/CheckProductWithBarcodeRequest";
import { ConfirmStockOutboundRequest } from "@/Application/Repos/Stock/Models/Requests/ConfirmStockOutboundRequest";
import { CreateStockReceiptRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockReceiptRequest";
import { GetOrderItemsListForStockOutboundingRequest } from "@/Application/Repos/Stock/Models/Requests/GetOrderItemsListForStockOutboundingRequest";
import { GetOrderOutboundItemsRequest } from "@/Application/Repos/Stock/Models/Requests/GetOrderOutboundItemsRequest";
import { AddProductToStockOutboundResponse } from "@/Application/Repos/Stock/Models/Responses/AddProductToStockOutboundResponse";
import { CheckProductWithBarcodeResponse } from "@/Application/Repos/Stock/Models/Responses/CheckProductWithBarcodeResponse";
import { ConfirmStockOutboundResponse } from "@/Application/Repos/Stock/Models/Responses/ConfirmStockOutboundResponse";
import { CreateStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockReceiptResponse";
import { GetOrderItemsListForStockOutboundingResponse } from "@/Application/Repos/Stock/Models/Responses/GetOrderItemsListForStockOutboundingResponse";
import { GetOrderOutboundItemsResponse } from "@/Application/Repos/Stock/Models/Responses/GetOrderOutboundItemsResponse";
import { GetProductsListForReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductsListForReceiptResponse";
import { GetStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockReceiptResponse";
import { RevokeStockReceiptResponse } from "@/Application/Repos/Stock/Models/Responses/RevokeStockReceiptResponse";
import { SoftDeleteStockOutboundItemResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockOutboundItemResponse";
import { GetProductAllStocksAndPositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductAllStocksAndPositionsResponse";
import { GetProductSizesAndColorsStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/GetProductSizesAndColorsStoragePositionRequest";
import { GetStockInboundHistoryRequest } from "@/Application/Repos/Stock/Models/Requests/GetStockInboundHistoryRequest";
import { GetInventoryStatusesResponse } from "@/Application/Repos/Stock/Models/Responses/GetInventoryStatusesResponse";
import { GetProductSizesAndColorsStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/GetProductSizesAndColorsStoragePositionResponse";
import { GetStockInboundHistoryResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockInboundHistoryResponse";
import { ApproveStockOutboundResponse } from "../Models/Responses/ApproveStockOutboundResponse";
import { GetOutboundReceiptResponse } from "../Models/Responses/GetOutboundReceiptResponse";
import { GetStockOutboundStatusResponse } from "../Models/Responses/GetStockOutboundStatusResponse";

export interface IStockRepository {
  Create: (request: CreateStockRequest) => Promise<CreateStockResponse>;
  GetAll: (request?: GetAllStocksRequest) => Promise<GetAllStocksResponse>;
  Update: (
    stockId: number,
    request: UpdateStockRequest,
  ) => Promise<UpdateStockResponse>;
  CreateKeeper: (
    stockId: number,
    request: CreateStockKeeperRequest,
  ) => Promise<CreateStockKeeperResponse>;
  UpdateKeeper: (
    stockKeeperId: number,
    request: UpdateStockKeeperRequest,
  ) => Promise<UpdateStockKeeperResponse>;
  SoftDeleteKeeper: (
    stockKeeperId: number,
  ) => Promise<SoftDeleteStockKeeperResponse>;
  GetKeepers: (
    request?: GetStockKeepersRequest,
  ) => Promise<GetStockKeepersResponse>;
  CreateStoragePosition: (
    stockId: number,
    request: CreateStockStoragePositionRequest,
  ) => Promise<CreateStockStoragePositionResponse>;
  UpdateStoragePosition: (
    storagePositionId: number,
    request: UpdateStockStoragePositionRequest,
  ) => Promise<UpdateStockStoragePositionResponse>;
  GetStoragePositions: (
    stockId: number,
  ) => Promise<GetStockStoragePositionsResponse>;
  SoftDeleteStoragePosition: (
    storagePositionId: number,
  ) => Promise<SoftDeleteStoragePositionResponse>;
  SoftDelete: (stockId: number) => Promise<SoftDeleteStockResponse>;
  CreateReceipt: (
    request: CreateStockReceiptRequest,
  ) => Promise<CreateStockReceiptResponse>;
  GetProductsListForReceipt: () => Promise<GetProductsListForReceiptResponse>;
  GetReceipt: (receiptId: number) => Promise<GetStockReceiptResponse>;
  RevokeReceipt: (receiptId: number) => Promise<RevokeStockReceiptResponse>;
  CheckProductWithBarcode: (
    request: CheckProductWithBarcodeRequest,
  ) => Promise<CheckProductWithBarcodeResponse>;
  AddProductToOutbound: (
    request: AddProductToStockOutboundRequest,
  ) => Promise<AddProductToStockOutboundResponse>;
  GetOrderItemsForStockOutbounding: (
    request: GetOrderItemsListForStockOutboundingRequest,
  ) => Promise<GetOrderItemsListForStockOutboundingResponse>;
  GetOrderOutboundItems: (
    request: GetOrderOutboundItemsRequest,
  ) => Promise<GetOrderOutboundItemsResponse>;
  SoftDeleteOutboundItem: (
    stockOutboundItemId: number,
  ) => Promise<SoftDeleteStockOutboundItemResponse>;
  ConfirmOutbound: (
    request: ConfirmStockOutboundRequest,
  ) => Promise<ConfirmStockOutboundResponse>;
  GetProductAllStocksAndPositions: (
    productId: number,
  ) => Promise<GetProductAllStocksAndPositionsResponse>;
  GetInboundHistory: (
    request?: GetStockInboundHistoryRequest,
  ) => Promise<GetStockInboundHistoryResponse>;
  GetInventoryStatuses: () => Promise<GetInventoryStatusesResponse>;
  GetProductSizesAndColorsStoragePositions: (
    productId: number,
    request?: GetProductSizesAndColorsStoragePositionRequest,
  ) => Promise<GetProductSizesAndColorsStoragePositionResponse>;
  GetOutboundReceipt: (
    outboundId: number,
  ) => Promise<GetOutboundReceiptResponse>;
  ApproveOutbound: (
    orderId: number,
  ) => Promise<ApproveStockOutboundResponse>;
  GetStockOutboundStatuses: () => Promise<GetStockOutboundStatusResponse[]>;
}
