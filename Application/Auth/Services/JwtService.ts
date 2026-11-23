import type { GetRolesFromJwtPayloadServiceInputDTO } from "../DTOs/Input/GetRolesFromJwtPayloadServiceInputDTO";
import type { GetTokenMaxAgeServiceInputDTO } from "../DTOs/Input/GetTokenMaxAgeServiceInputDTO";
import type { GetValidAccessTokenServiceInputDTO } from "../DTOs/Input/GetValidAccessTokenServiceInputDTO";
import type { JwtPayloadServiceInputDTO } from "../DTOs/Input/JwtPayloadServiceInputDTO";
import type { JwtTokenServiceInputDTO } from "../DTOs/Input/JwtTokenServiceInputDTO";
import type { DecodeJwtPayloadServiceOutputDTO } from "../DTOs/Output/DecodeJwtPayloadServiceOutputDTO";
import type { GetRolesFromJwtServiceOutputDTO } from "../DTOs/Output/GetRolesFromJwtServiceOutputDTO";
import type { GetTokenMaxAgeServiceOutputDTO } from "../DTOs/Output/GetTokenMaxAgeServiceOutputDTO";
import type { GetValidAccessTokenServiceOutputDTO } from "../DTOs/Output/GetValidAccessTokenServiceOutputDTO";
import type { IJwtService } from "../Interfaces/IJwtService";

const ROLE_CLAIM =
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export class JwtService implements IJwtService {
  DecodePayload = (
    input: JwtTokenServiceInputDTO,
  ): DecodeJwtPayloadServiceOutputDTO => {
    const parts = input.Token.split(".");
    if (parts.length < 2) {
      return { Payload: null };
    }

    try {
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(
        base64.length + ((4 - (base64.length % 4)) % 4),
        "=",
      );
      const json =
        typeof atob === "function"
          ? atob(padded)
          : Buffer.from(padded, "base64").toString("utf8");
      const parsed = JSON.parse(json) as Record<string, unknown>;

      const payload: JwtPayloadServiceInputDTO = {
        ...parsed,
        Exp: typeof parsed.exp === "number" ? parsed.exp : undefined,
        Roles: this.asRoleValue(parsed.roles),
        Role: this.asRoleValue(parsed.role),
      };

      return { Payload: payload };
    } catch {
      return { Payload: null };
    }
  };

  GetRolesFromPayload = (
    input: GetRolesFromJwtPayloadServiceInputDTO,
  ): GetRolesFromJwtServiceOutputDTO => {
    const payload = input.Payload;
    if (!payload) {
      return { Roles: [] };
    }

    const roles = new Set<string>();
    this.collectRoles(payload.Roles ?? payload.roles, roles);
    this.collectRoles(payload[ROLE_CLAIM], roles);
    this.collectRoles(payload.Role ?? payload.role, roles);
    return { Roles: Array.from(roles) };
  };

  GetRolesFromAccessToken = (
    input: JwtTokenServiceInputDTO,
  ): GetRolesFromJwtServiceOutputDTO => {
    const { Payload } = this.DecodePayload(input);
    return this.GetRolesFromPayload({ Payload });
  };

  GetTokenMaxAgeSeconds = (
    input: GetTokenMaxAgeServiceInputDTO,
  ): GetTokenMaxAgeServiceOutputDTO => {
    const { Payload } = this.DecodePayload(input);
    if (!Payload?.Exp) {
      return { MaxAgeSeconds: null };
    }

    const seconds = Payload.Exp - Math.floor(input.NowMs / 1000);
    return { MaxAgeSeconds: seconds > 0 ? seconds : null };
  };

  GetValidAccessToken = (
    input: GetValidAccessTokenServiceInputDTO,
  ): GetValidAccessTokenServiceOutputDTO => {
    if (!input.Token) {
      return { AccessToken: null };
    }

    const { Payload } = this.DecodePayload({ Token: input.Token });
    if (!Payload) {
      return { AccessToken: null };
    }

    if (
      typeof Payload.Exp === "number" &&
      Payload.Exp * 1000 <= input.NowMs
    ) {
      return { AccessToken: null };
    }

    return { AccessToken: input.Token };
  };

  private asRoleValue = (
    value: unknown,
  ): string | string[] | undefined => {
    if (typeof value === "string") {
      return value;
    }

    if (Array.isArray(value)) {
      const roles = value
        .map((item) => {
          if (typeof item === "string") {
            return item;
          }
          if (typeof item === "number") {
            return String(item);
          }
          return null;
        })
        .filter((item): item is string => item != null && item.trim() !== "");

      return roles.length > 0 ? roles : undefined;
    }

    return undefined;
  };

  private collectRoles = (value: unknown, bucket: Set<string>) => {
    if (typeof value === "string" && value.trim()) {
      const trimmed = value.trim();
      if (trimmed.startsWith("[")) {
        try {
          const parsed: unknown = JSON.parse(trimmed);
          if (Array.isArray(parsed)) {
            this.collectRoles(parsed, bucket);
            return;
          }
        } catch {
          // treat as a plain role string
        }
      }
      bucket.add(trimmed);
      return;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === "string" && item.trim()) {
          this.collectRoles(item, bucket);
        } else if (typeof item === "number") {
          bucket.add(String(item));
        }
      }
    }
  };
}
