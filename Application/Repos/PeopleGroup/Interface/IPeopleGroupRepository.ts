import { CreatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/CreatePeopleGroupRequest";
import { GetAllPeopleGroupsRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/GetAllPeopleGroupsRequest";
import { UpdatePeopleGroupRequest } from "@/Application/Repos/PeopleGroup/Models/Requests/UpdatePeopleGroupRequest";
import { ChangePeopleGroupStatusResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/ChangePeopleGroupStatusResponse";
import { CreatePeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/CreatePeopleGroupResponse";
import { GetAllPeopleGroupsResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetAllPeopleGroupsResponse";
import { GetPeopleGroupResponse } from "@/Application/Repos/PeopleGroup/Models/Responses/GetPeopleGroupResponse";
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
}
