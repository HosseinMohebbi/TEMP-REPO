import { CreateUserRequest } from "@/Application/Repos/User/Models/Requests/CreateUserRequest";
import { GetAllUsersRequest } from "@/Application/Repos/User/Models/Requests/GetAllUsersRequest";
import { UpdateUserRequest } from "@/Application/Repos/User/Models/Requests/UpdateUserRequest";
import { ChangeUserStatusResponse } from "@/Application/Repos/User/Models/Responses/ChangeUserStatusResponse";
import { CreateUserResponse } from "@/Application/Repos/User/Models/Responses/CreateUserResponse";
import { GetAllUsersResponse } from "@/Application/Repos/User/Models/Responses/GetAllUsersResponse";
import { GetUserResponse } from "@/Application/Repos/User/Models/Responses/GetUserResponse";
import { HardDeleteUserResponse } from "@/Application/Repos/User/Models/Responses/HardDeleteUserResponse";
import { SoftDeleteUserResponse } from "@/Application/Repos/User/Models/Responses/SoftDeleteUserResponse";
import { UpdateUserResponse } from "@/Application/Repos/User/Models/Responses/UpdateUserResponse";

export interface IUserRepository {
  CreateUser: (request: CreateUserRequest) => Promise<CreateUserResponse>;
  GetAll: (request?: GetAllUsersRequest) => Promise<GetAllUsersResponse>;
  GetById: (id: number) => Promise<GetUserResponse>;
  Update: (
    id: number,
    request: UpdateUserRequest,
  ) => Promise<UpdateUserResponse>;
  Activate: (id: number) => Promise<ChangeUserStatusResponse>;
  Deactivate: (id: number) => Promise<ChangeUserStatusResponse>;
  SoftDelete: (id: number) => Promise<SoftDeleteUserResponse>;
  HardDelete: (id: number) => Promise<HardDeleteUserResponse>;
}
