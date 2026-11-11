import { LoginRequest } from "@/Application/Repos/Auth/Models/Requests/LoginRequest";
import { AuthRefreshResponse } from "@/Application/Repos/Auth/Models/Responses/AuthRefreshResponse";
import { LoginResponse } from "@/Application/Repos/Auth/Models/Responses/LoginResponse";

export interface IAuthRepository {
  Login: (request: LoginRequest) => Promise<LoginResponse>;
  AuthRefresh: () => Promise<AuthRefreshResponse>;
}
