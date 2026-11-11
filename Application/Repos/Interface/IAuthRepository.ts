import { LoginResponse } from "@/Application/Repos/Models/LoginResponse";
import { RegisterResponse } from "@/Application/Repos/Models/RegisterResponse";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  mobile: string;
  provinceId: string;
  activityTypeId: string;
}

export interface IAuthRepository {
  Login: (request: LoginRequest) => Promise<LoginResponse>;
  Register: (request: RegisterRequest) => RegisterResponse;
}
