import { CreateProviderRequest } from "@/Application/Repos/Provider/Models/Requests/CreateProviderRequest";
import { CreateProviderUsersRequest } from "@/Application/Repos/Provider/Models/Requests/CreateProviderUsersRequest";
import { GetAllProvidersRequest } from "@/Application/Repos/Provider/Models/Requests/GetAllProvidersRequest";
import { UpdateProviderRequest } from "@/Application/Repos/Provider/Models/Requests/UpdateProviderRequest";
import { ChangeProviderStatusResponse } from "@/Application/Repos/Provider/Models/Responses/ChangeProviderStatusResponse";
import { CreateProviderResponse } from "@/Application/Repos/Provider/Models/Responses/CreateProviderResponse";
import { CreateProviderUsersResponse } from "@/Application/Repos/Provider/Models/Responses/CreateProviderUsersResponse";
import { GetAllProvidersResponse } from "@/Application/Repos/Provider/Models/Responses/GetAllProvidersResponse";
import { GetAvailableProvidersResponse } from "@/Application/Repos/Provider/Models/Responses/GetAvailableProvidersResponse";
import { GetProviderResponse } from "@/Application/Repos/Provider/Models/Responses/GetProviderResponse";
import { GetProviderUsersResponse } from "@/Application/Repos/Provider/Models/Responses/GetProviderUsersResponse";
import { UpdateProviderResponse } from "@/Application/Repos/Provider/Models/Responses/UpdateProviderResponse";
import { SoftDeleteProviderResponse } from "@/Application/Repos/Provider/Models/Responses/SoftDeleteProviderResponse";

export interface IProviderRepository {
  Create: (request: CreateProviderRequest) => Promise<CreateProviderResponse>;
  Update: (id: number, request: UpdateProviderRequest) => Promise<UpdateProviderResponse>;
  GetAll: (request?: GetAllProvidersRequest) => Promise<GetAllProvidersResponse>;
  GetAvailableProviders: () => Promise<GetAvailableProvidersResponse>;
  Get: (id: number) => Promise<GetProviderResponse>;
  CreateUsers: (providerId: number, request: CreateProviderUsersRequest) => Promise<CreateProviderUsersResponse>;
  GetUsers: (id: number) => Promise<GetProviderUsersResponse>;
  Active: (id: number) => Promise<ChangeProviderStatusResponse>;
  DeActive: (id: number) => Promise<ChangeProviderStatusResponse>;
  SoftDelete: (id: number) => Promise<SoftDeleteProviderResponse>;
}
