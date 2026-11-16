import type { JwtPayloadServiceInputDTO } from "../Input/JwtPayloadServiceInputDTO";

export interface DecodeJwtPayloadServiceOutputDTO {
  Payload: JwtPayloadServiceInputDTO | null;
}
