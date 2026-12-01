import { AllocateGroupCreditRequest } from "@/Application/Repos/GroupCredit/Models/Requests/AllocateGroupCreditRequest";
import { AllocateGroupCreditResponse } from "@/Application/Repos/GroupCredit/Models/Responses/AllocateGroupCreditResponse";
import { ChangeGroupCreditStatusResponse } from "@/Application/Repos/GroupCredit/Models/Responses/ChangeGroupCreditStatusResponse";
import { GetGroupCreditsResponse } from "@/Application/Repos/GroupCredit/Models/Responses/GetGroupCreditsResponse";

export interface IGroupCreditRepository {
  GetByGroupId: (peopleGroupId: number) => Promise<GetGroupCreditsResponse>;
  Allocate: (
    request: AllocateGroupCreditRequest,
  ) => Promise<AllocateGroupCreditResponse>;
  Active: (id: number) => Promise<ChangeGroupCreditStatusResponse>;
  DeActive: (id: number) => Promise<ChangeGroupCreditStatusResponse>;
}
