import type { CreateStockManagerResponse } from "@/Application/Repos/Models/CreateStockManagerResponse";
import type { CreateStockResponse } from "@/Application/Repos/Models/CreateStockResponse";
import type { CreateStockStoragePositionResponse } from "@/Application/Repos/Models/CreateStockStoragePositionResponse";
import type { GetAllStocksResponse } from "@/Application/Repos/Models/GetAllStocksResponse";
import type { GetStockManagersResponse } from "@/Application/Repos/Models/GetStockManagersResponse";
import type { GetStockStoragePositionsResponse } from "@/Application/Repos/Models/GetStockStoragePositionsResponse";
import type { SoftDeleteStockManagerResponse } from "@/Application/Repos/Models/SoftDeleteStockManagerResponse";
import type { SoftDeleteStockResponse } from "@/Application/Repos/Models/SoftDeleteStockResponse";
import type { SoftDeleteStoragePositionResponse } from "@/Application/Repos/Models/SoftDeleteStoragePositionResponse";
import type { UpdateStockManagerResponse } from "@/Application/Repos/Models/UpdateStockManagerResponse";
import type { UpdateStockResponse } from "@/Application/Repos/Models/UpdateStockResponse";
import type { UpdateStockStoragePositionResponse } from "@/Application/Repos/Models/UpdateStockStoragePositionResponse";

export type GetAllStocksRequest = {
  searchQuery?: string;
  page?: number;
  pageCount?: number;
};

export type CreateStockRequest = {
  name: string;
  address: string;
};

export type UpdateStockRequest = {
  stockId: number;
  name: string;
  address: string;
};

export type CreateStockStoragePositionRequest = {
  stockId: number;
  name: string;
};

export type UpdateStockStoragePositionRequest = {
  storagePositionId: number;
  name: string;
};

export type CreateStockManagerRequest = {
  stockId: number;
  userId: number;
  startAt: string;
  endAt?: string | null;
};

export type UpdateStockManagerRequest = {
  stockManagerId: number;
  startAt: string;
  endAt?: string | null;
};

export interface IStockRepository {
  GetAll: (request: GetAllStocksRequest) => Promise<GetAllStocksResponse>;
  Create: (request: CreateStockRequest) => Promise<CreateStockResponse>;
  Update: (request: UpdateStockRequest) => Promise<UpdateStockResponse>;
  SoftDelete: (stockId: number) => Promise<SoftDeleteStockResponse>;
  GetStoragePositions: (
    stockId: number,
  ) => Promise<GetStockStoragePositionsResponse>;
  CreateStoragePosition: (
    request: CreateStockStoragePositionRequest,
  ) => Promise<CreateStockStoragePositionResponse>;
  UpdateStoragePosition: (
    request: UpdateStockStoragePositionRequest,
  ) => Promise<UpdateStockStoragePositionResponse>;
  SoftDeleteStoragePosition: (
    storagePositionId: number,
  ) => Promise<SoftDeleteStoragePositionResponse>;
  GetManagers: (stockId: number) => Promise<GetStockManagersResponse>;
  CreateManager: (
    request: CreateStockManagerRequest,
  ) => Promise<CreateStockManagerResponse>;
  UpdateManager: (
    request: UpdateStockManagerRequest,
  ) => Promise<UpdateStockManagerResponse>;
  SoftDeleteManager: (
    stockManagerId: number,
  ) => Promise<SoftDeleteStockManagerResponse>;
}
