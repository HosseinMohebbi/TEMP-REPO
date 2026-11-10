import { CreateUserRequest } from "@/Application/Repos/User/Models/Requests/CreateUserRequest";
import { CreateUserResponse } from "@/Application/Repos/User/Models/Responses/CreateUserResponse";

export interface IUserRepository {
  CreateUser: (request: CreateUserRequest) => Promise<CreateUserResponse>;
}
