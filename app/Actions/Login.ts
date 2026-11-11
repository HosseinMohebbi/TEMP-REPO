"use server";

import { LoginServiceInputDTO } from "@/Application/Auth/DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "@/Application/Auth/DTOs/Output/LoginServiceOutputDTO";
import { LoginService } from "@/Application/Auth/Services/LoginService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";

export async function login(
  input: LoginServiceInputDTO,
): Promise<LoginServiceOutputDTO> {
  return new LoginService(new HttpServer()).Login(input);
}
