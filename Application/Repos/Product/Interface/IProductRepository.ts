import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsCountAndStoragePositionsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsCountAndStoragePositionsRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { GetProductAvailableCountBySizeColorProviderRequest } from "@/Application/Repos/Product/Models/Requests/GetProductAvailableCountBySizeColorProviderRequest";
import { GetProductsPricesRequest } from "@/Application/Repos/Product/Models/Requests/GetProductsPricesRequest";
import { UpdateProductRequest } from "@/Application/Repos/Product/Models/Requests/UpdateProductRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { UpdateProductResponse } from "@/Application/Repos/Product/Models/Responses/UpdateProductResponse";
import { GetAllProductsCountAndStoragePositionsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsCountAndStoragePositionsResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductForUpdateResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForUpdateResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";
import { GetProductAvailableCountBySizeColorProviderResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountBySizeColorProviderResponse";
import { GetProductAvailableCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountResponse";
import { GetProductInventoryResponse } from "@/Application/Repos/Product/Models/Responses/GetProductInventoryResponse";
import { GetProductStockCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockCountResponse";
import { GetProductStockStoragePositionsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStockStoragePositionsListResponse";
import { GetProductStocksListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStocksListResponse";
import { GetProductStoragePositionResponse } from "@/Application/Repos/Product/Models/Responses/GetProductStoragePositionResponse";
import { GetProductAllColorsAndSizesResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAllColorsAndSizesResponse";
import { GetProductForShopResponse } from "@/Application/Repos/Product/Models/Responses/GetProductForShopResponse";
import { GetProductProvidersResponse } from "@/Application/Repos/Product/Models/Responses/GetProductProvidersResponse";
import { GetProductsPricesResponse } from "@/Application/Repos/Product/Models/Responses/GetProductsPricesResponse";
import { GetProductUnitsListResponse } from "@/Application/Repos/Product/Models/Responses/GetProductUnitsListResponse";

export interface IProductRepository {
  Create: (request: CreateProductRequest) => Promise<CreateProductResponse>;
  Update: (
    id: number,
    request: UpdateProductRequest,
  ) => Promise<UpdateProductResponse>;
  GetAll: (request?: GetAllProductsRequest) => Promise<GetAllProductsResponse>;
  GetAllCountAndStoragePositions: (
    request?: GetAllProductsCountAndStoragePositionsRequest,
  ) => Promise<GetAllProductsCountAndStoragePositionsResponse>;
  GetById: (productId: number) => Promise<GetProductResponse>;
  GetForUpdate: (productId: number) => Promise<GetProductForUpdateResponse>;
  GetInventory: (productId: number) => Promise<GetProductInventoryResponse>;
  GetForShop: (productId: number) => Promise<GetProductForShopResponse>;
  GetProviders: (productId: number) => Promise<GetProductProvidersResponse>;
  GetAllColorsAndSizes: (
    productId: number,
    providerId: number,
  ) => Promise<GetProductAllColorsAndSizesResponse>;
  GetPrices: (
    request: GetProductsPricesRequest,
  ) => Promise<GetProductsPricesResponse>;
  GetAvailableCountBySizeColorProvider: (
    request: GetProductAvailableCountBySizeColorProviderRequest,
  ) => Promise<GetProductAvailableCountBySizeColorProviderResponse>;
  GetStoragePositions: (
    productId: number,
    colorId: number,
    sizeUnitId: number,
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
  GetUnitsList: (productId: number) => Promise<GetProductUnitsListResponse>;
}
