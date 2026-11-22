import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";
import { GetProductAvailableCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountResponse";
import { GetProductStockCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockCountResponse";
import { GetProductStockStoragePositionsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockStoragePositionsListResponse";
import { GetProductStocksListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStocksListResponse";
import { GetProductStoragePositionResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStoragePositionResponse";
import { GetProductForShopResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForShopResponse";
import { GetProductProvidersResponse } from "@/Application/Repos/Product/Models/Responses/GetProductProvidersResponse";

export interface IProductRepository {
  Create: (request: CreateProductRequest) => Promise<CreateProductResponse>;
  GetAll: (request?: GetAllProductsRequest) => Promise<GetAllProductsResponse>;
  GetById: (productId: number) => Promise<GetProductResponse>;
  GetForShop: (productId: number) => Promise<GetProductForShopResponse>;
  GetProviders: (productId: number) => Promise<GetProductProvidersResponse>;
  GetStoragePositions: (
    productId: number,
  ) => Promise<GetProductStoragePositionResponse>;
  GetStocksList: (
    productBarcode: string,
  ) => Promise<GetProductStocksListResponse>;
  GetStockStoragePositionsList: (
    productId: number,
    stockId: number,
  ) => Promise<GetProductStockStoragePositionsListResponse>;
  GetStockCount: (productId: number) => Promise<GetProductStockCountResponse>;
  GetAvailableCount: (
    productId: number,
  ) => Promise<GetProductAvailableCountResponse>;
}
