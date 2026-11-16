export interface JwtPayloadServiceInputDTO {
  Exp?: number;
  Roles?: string | string[];
  Role?: string | string[];
  [key: string]: unknown;
}
