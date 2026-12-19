import { CreateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/CreateNeedyPersonRequest";
import { GetNeedyPeopleRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/GetNeedyPeopleRequest";
import { UpdateNeedyPersonRequest } from "@/Application/Repos/NeedyPeople/Models/Requests/UpdateNeedyPersonRequest";
import { CreateNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/CreateNeedyPersonResponse";
import { DeleteNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/DeleteNeedyPersonResponse";
import { GetNeedyPeopleResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/GetNeedyPeopleResponse";
import { UpdateNeedyPersonResponse } from "@/Application/Repos/NeedyPeople/Models/Responses/UpdateNeedyPersonResponse";

export interface INeedyPeopleRepository {
  Create: (
    request: CreateNeedyPersonRequest,
  ) => Promise<CreateNeedyPersonResponse>;
  Update: (
    request: UpdateNeedyPersonRequest,
  ) => Promise<UpdateNeedyPersonResponse>;
  Delete: (needyPersonId: number) => Promise<DeleteNeedyPersonResponse>;
  Get: (request?: GetNeedyPeopleRequest) => Promise<GetNeedyPeopleResponse>;
}
