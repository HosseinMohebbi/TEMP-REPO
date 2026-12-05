import { CreateProductRequest } from "@/Application/Repos/Product/Models/Requests/CreateProductRequest";
import { GetAllProductsRequest } from "@/Application/Repos/Product/Models/Requests/GetAllProductsRequest";
import { GetProductAvailableCountBySizeColorProviderRequest } from "@/Application/Repos/Product/Models/Requests/GetProductAvailableCountBySizeColorProviderRequest";
import { GetProductsPricesRequest } from "@/Application/Repos/Product/Models/Requests/GetProductsPricesRequest";
import { UpdateProductRequest } from "@/Application/Repos/Product/Models/Requests/UpdateProductRequest";
import { CreateProductResponse } from "@/Application/Repos/Product/Models/Responses/CreateProductResponse";
import { UpdateProductResponse } from "@/Application/Repos/Product/Models/Responses/UpdateProductResponse";
import { GetAllProductsResponse } from "@/Application/Repos/Product/Models/Responses/GetAllProductsResponse";
import { GetProductResponse } from "@/Application/Repos/Product/Models/Responses/GetProductResponse";
import { GetProductAvailableCountBySizeColorProviderResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountBySizeColorProviderResponse";
import { GetProductAvailableCountResponse } from "@/Application/Repos/Product/Models/Responses/GetProductAvailableCountResponse";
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
  GetById: (productId: number) => Promise<GetProductResponse>;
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
