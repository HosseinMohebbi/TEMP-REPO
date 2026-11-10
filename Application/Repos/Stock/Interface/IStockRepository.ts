import { CreateStockManagerRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockManagerRequest";
import { CreateStockRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockRequest";
import { CreateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/CreateStockStoragePositionRequest";
import { GetAllStocksRequest } from "@/Application/Repos/Stock/Models/Requests/GetAllStocksRequest";
import { UpdateStockManagerRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockManagerRequest";
import { UpdateStockStoragePositionRequest } from "@/Application/Repos/Stock/Models/Requests/UpdateStockStoragePositionRequest";
import { CreateStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockManagerResponse";
import { CreateStockResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockResponse";
import { CreateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/CreateStockStoragePositionResponse";
import { GetAllStocksResponse } from "@/Application/Repos/Stock/Models/Responses/GetAllStocksResponse";
import { GetStockStoragePositionsResponse } from "@/Application/Repos/Stock/Models/Responses/GetStockStoragePositionsResponse";
import { SoftDeleteStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockManagerResponse";
import { SoftDeleteStockResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStockResponse";
import { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/SoftDeleteStoragePositionResponse";
import { UpdateStockManagerResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockManagerResponse";
import { UpdateStockStoragePositionResponse } from "@/Application/Repos/Stock/Models/Responses/UpdateStockStoragePositionResponse";

export interface IStockRepository {
  Create: (request: CreateStockRequest) => Promise<CreateStockResponse>;
  GetAll: (request?: GetAllStocksRequest) => Promise<GetAllStocksResponse>;
  CreateManager: (stockId: number, request: CreateStockManagerRequest) => Promise<CreateStockManagerResponse>;
  UpdateManager: (stockManagerId: number, request: UpdateStockManagerRequest) => Promise<UpdateStockManagerResponse>;
  SoftDeleteManager: (stockManagerId: number) => Promise<SoftDeleteStockManagerResponse>;
  CreateStoragePosition: (stockId: number, request: CreateStockStoragePositionRequest) => Promise<CreateStockStoragePositionResponse>;
  UpdateStoragePosition: (storagePositionId: number, request: UpdateStockStoragePositionRequest) => Promise<UpdateStockStoragePositionResponse>;
  GetStoragePositions: (stockId: number) => Promise<GetStockStoragePositionsResponse>;
  SoftDeleteStoragePosition: (storagePositionId: number) => Promise<SoftDeleteStoragePositionResponse>;
  SoftDelete: (stockId: number) => Promise<SoftDeleteStockResponse>;
}
