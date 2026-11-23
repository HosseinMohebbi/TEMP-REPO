import type { GetRolesFromJwtPayloadServiceInputDTO } from "../DTOs/Input/GetRolesFromJwtPayloadServiceInputDTO";
import type { GetTokenMaxAgeServiceInputDTO } from "../DTOs/Input/GetTokenMaxAgeServiceInputDTO";
import type { GetValidAccessTokenServiceInputDTO } from "../DTOs/Input/GetValidAccessTokenServiceInputDTO";
import type { JwtTokenServiceInputDTO } from "../DTOs/Input/JwtTokenServiceInputDTO";
import type { DecodeJwtPayloadServiceOutputDTO } from "../DTOs/Output/DecodeJwtPayloadServiceOutputDTO";
import type { GetRolesFromJwtServiceOutputDTO } from "../DTOs/Output/GetRolesFromJwtServiceOutputDTO";
import type { GetTokenMaxAgeServiceOutputDTO } from "../DTOs/Output/GetTokenMaxAgeServiceOutputDTO";
import type { GetValidAccessTokenServiceOutputDTO } from "../DTOs/Output/GetValidAccessTokenServiceOutputDTO";

export interface IJwtService {
  DecodePayload: (
    input: JwtTokenServiceInputDTO,
  ) => DecodeJwtPayloadServiceOutputDTO;
  GetRolesFromPayload: (
    input: GetRolesFromJwtPayloadServiceInputDTO,
  ) => GetRolesFromJwtServiceOutputDTO;
  GetRolesFromAccessToken: (
    input: JwtTokenServiceInputDTO,
  ) => GetRolesFromJwtServiceOutputDTO;
  GetTokenMaxAgeSeconds: (
    input: GetTokenMaxAgeServiceInputDTO,
  ) => GetTokenMaxAgeServiceOutputDTO;
  GetValidAccessToken: (
    input: GetValidAccessTokenServiceInputDTO,
  ) => GetValidAccessTokenServiceOutputDTO;
}
