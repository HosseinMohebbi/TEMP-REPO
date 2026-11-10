import {
  IAuthRepository,
  LoginRequest,
  RegisterRequest,
} from "@/Application/Repos/Interface/IAuthRepository";
import { LoginResponse } from "../../Application/Repos/Models/LoginResponse";
import { RegisterResponse } from "../../Application/Repos/Models/RegisterResponse";

export class AuthRepository implements IAuthRepository {
  Login = (_request: LoginRequest): LoginResponse => {
    return {
      success: true,
      message:
        "ورود آزمایشی با موفقیت انجام شد. اتصال واقعی در نسخه عملیاتی فعال می‌شود.",
    };
  };

  Register = (_request: RegisterRequest): RegisterResponse => {
    return {
      success: false,
      message: "ثبت‌نام عمومی در حال حاضر فعال نیست.",
    };
  };
}
