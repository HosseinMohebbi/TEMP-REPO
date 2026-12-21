import { CreatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreatePeopleGroupRequest";
import { CreateWalletAllowedCategoriesListRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreateWalletAllowedCategoriesListRequest";
import { DepositToPeopleGroupWalletRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/DepositToPeopleGroupWalletRequest";
import { GetAllPeopleGroupsRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetAllPeopleGroupsRequest";
import { GetDepositHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetDepositHistoryRequest";
import { GetWithdrawHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetWithdrawHistoryRequest";
import { UpdatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdatePeopleGroupRequest";
import { UpdateWalletAllowedCategoriesRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdateWalletAllowedCategoriesRequest";
import { ChangePeopleGroupStatusResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/ChangePeopleGroupStatusResponse";
import { CreatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupResponse";
import { CreateWalletAllowedCategoriesListResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreateWalletAllowedCategoriesListResponse";
import { DepositToPeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/DepositToPeopleGroupWalletResponse";
import { GetWalletAllowedCategoriesResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWalletAllowedCategoriesResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetDepositHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositHistoryResponse";
import { GetDepositWalletRemainingResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositWalletRemainingResponse";
import { GetPeopleGroupProfileResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupProfileResponse";
import { GetPeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupResponse";
import { GetPeopleGroupWalletBalanceResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupWalletBalanceResponse";
import { GetWithdrawHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWithdrawHistoryResponse";
import { HardDeletePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/HardDeletePeopleGroupResponse";
import { UpdatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdatePeopleGroupResponse";
import { UpdateWalletAllowedCategoriesResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdateWalletAllowedCategoriesResponse";

export interface IPeopleGroupRepository {
  Create: (
    request: CreatePeopleGroupRequest,
  ) => Promise<CreatePeopleGroupResponse>;
  Update: (
    id: number,
    request: UpdatePeopleGroupRequest,
  ) => Promise<UpdatePeopleGroupResponse>;
  GetAll: (
    request?: GetAllPeopleGroupsRequest,
  ) => Promise<GetAllPeopleGroupsResponse>;
  Get: (id: number) => Promise<GetPeopleGroupResponse>;
  GetProfile: () => Promise<GetPeopleGroupProfileResponse>;
  Active: (id: number) => Promise<ChangePeopleGroupStatusResponse>;
  DeActive: (id: number) => Promise<ChangePeopleGroupStatusResponse>;
  HardDelete: (id: number) => Promise<HardDeletePeopleGroupResponse>;
  Deposit: (
    peopleGroupId: number,
    request: DepositToPeopleGroupWalletRequest,
  ) => Promise<DepositToPeopleGroupWalletResponse>;
  GetWalletBalance: (
    peopleGroupId: number,
    providerId: number,
  ) => Promise<GetPeopleGroupWalletBalanceResponse>;
  GetDepositRemaining: (
    depositId: number,
  ) => Promise<GetDepositWalletRemainingResponse>;
  GetDepositHistory: (
    peopleGroupId: number,
    request?: GetDepositHistoryRequest,
  ) => Promise<GetDepositHistoryResponse>;
  GetWithdrawHistory: (
    peopleGroupId: number,
    request?: GetWithdrawHistoryRequest,
  ) => Promise<GetWithdrawHistoryResponse>;
  GetWalletAllowedCategories: (
    peopleGroupId: number,
    providerId: number,
  ) => Promise<GetWalletAllowedCategoriesResponse>;
  CreateWalletAllowedCategories: (
    peopleGroupId: number,
    request: CreateWalletAllowedCategoriesListRequest,
  ) => Promise<CreateWalletAllowedCategoriesListResponse>;
  UpdateWalletAllowedCategories: (
    peopleGroupId: number,
    request: UpdateWalletAllowedCategoriesRequest,
  ) => Promise<UpdateWalletAllowedCategoriesResponse>;
}
