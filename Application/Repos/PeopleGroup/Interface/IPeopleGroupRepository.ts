import { CreatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreatePeopleGroupRequest";
import { CreateWalletAllowedProductsListRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreateWalletAllowedProductsListRequest";
import { DepositToPeopleGroupWalletRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/DepositToPeopleGroupWalletRequest";
import { GetAllPeopleGroupsRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetAllPeopleGroupsRequest";
import { GetDepositHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetDepositHistoryRequest";
import { GetWithdrawHistoryRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetWithdrawHistoryRequest";
import { UpdatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdatePeopleGroupRequest";
import { ChangePeopleGroupStatusResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/ChangePeopleGroupStatusResponse";
import { CreatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupResponse";
import { CreatePeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupWalletResponse";
import { CreateWalletAllowedProductsListResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreateWalletAllowedProductsListResponse";
import { DepositToPeopleGroupWalletResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/DepositToPeopleGroupWalletResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetDepositHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetDepositHistoryResponse";
import { GetPeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupResponse";
import { GetPeopleGroupWalletBalanceResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupWalletBalanceResponse";
import { GetWithdrawHistoryResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetWithdrawHistoryResponse";
import { HardDeletePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/HardDeletePeopleGroupResponse";
import { UpdatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/UpdatePeopleGroupResponse";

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
  Active: (id: number) => Promise<ChangePeopleGroupStatusResponse>;
  DeActive: (id: number) => Promise<ChangePeopleGroupStatusResponse>;
  HardDelete: (id: number) => Promise<HardDeletePeopleGroupResponse>;
  CreateWallet: (
    peopleGroupId: number,
    providerId: number,
  ) => Promise<CreatePeopleGroupWalletResponse>;
  Deposit: (
    peopleGroupId: number,
    request: DepositToPeopleGroupWalletRequest,
  ) => Promise<DepositToPeopleGroupWalletResponse>;
  GetWalletBalance: (
    peopleGroupId: number,
    providerId: number,
  ) => Promise<GetPeopleGroupWalletBalanceResponse>;
  GetDepositHistory: (
    peopleGroupId: number,
    request?: GetDepositHistoryRequest,
  ) => Promise<GetDepositHistoryResponse>;
  GetWithdrawHistory: (
    peopleGroupId: number,
    request?: GetWithdrawHistoryRequest,
  ) => Promise<GetWithdrawHistoryResponse>;
  CreateWalletAllowedProducts: (
    peopleGroupId: number,
    request: CreateWalletAllowedProductsListRequest,
  ) => Promise<CreateWalletAllowedProductsListResponse>;
}
