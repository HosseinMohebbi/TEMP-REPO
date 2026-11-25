import type { CanAccessPanelPathServiceInputDTO } from "../DTOs/Input/CanAccessPanelPathServiceInputDTO";
import type { PathnameServiceInputDTO } from "../DTOs/Input/PathnameServiceInputDTO";
import type { RoleServiceInputDTO } from "../DTOs/Input/RoleServiceInputDTO";
import type { RolesServiceInputDTO } from "../DTOs/Input/RolesServiceInputDTO";
import type { CanAccessServiceOutputDTO } from "../DTOs/Output/CanAccessServiceOutputDTO";
import type {
  GetPanelPathServiceOutputDTO,
  PanelBasePath,
} from "../DTOs/Output/GetPanelPathServiceOutputDTO";
import type { GetSidebarRoleServiceOutputDTO } from "../DTOs/Output/GetSidebarRoleServiceOutputDTO";
import type { HasPanelAccessServiceOutputDTO } from "../DTOs/Output/HasPanelAccessServiceOutputDTO";
import type { IsAdminOnlyPanelPathServiceOutputDTO } from "../DTOs/Output/IsAdminOnlyPanelPathServiceOutputDTO";
import type { IsAdminRoleServiceOutputDTO } from "../DTOs/Output/IsAdminRoleServiceOutputDTO";
import type { IsWarehouseRoleServiceOutputDTO } from "../DTOs/Output/IsWarehouseRoleServiceOutputDTO";
import type { IRoleRoutesService } from "../Interfaces/IRoleRoutesService";
import {
  UserRole,
  expandUserRoles,
  hasAdminUserRole,
  hasWarehouseUserRole,
  isAdminUserRole,
  isWarehouseUserRole,
} from "@/Application/Domain/Enums/UserRole";

export type { PanelBasePath };

export const ACCESS_TOKEN_COOKIE = "token";
/** Keep cookie alive for authrefresh after access JWT expires (backend refresh window). */
export const ACCESS_TOKEN_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
export const PANEL_BASE_PATH = "/panel" as const satisfies PanelBasePath;

const ADMIN_ONLY_SEGMENTS = new Set([
  "users",
  "groups",
  "providers",
  "base-information",
  "payments",
]);

export class RoleRoutesService implements IRoleRoutesService {
  static readonly AccessTokenCookie = ACCESS_TOKEN_COOKIE;
  static readonly PanelBasePath = PANEL_BASE_PATH;

  IsAdminRole = (input: RoleServiceInputDTO): IsAdminRoleServiceOutputDTO => {
    return { IsAdmin: isAdminUserRole(input.Role) };
  };

  IsWarehouseRole = (
    input: RoleServiceInputDTO,
  ): IsWarehouseRoleServiceOutputDTO => {
    return { IsWarehouse: isWarehouseUserRole(input.Role) };
  };

  CanAccessAdminPanel = (
    input: RolesServiceInputDTO,
  ): CanAccessServiceOutputDTO => {
    return {
      CanAccess: hasAdminUserRole(input.Roles),
    };
  };

  CanAccessWarehousePanel = (
    input: RolesServiceInputDTO,
  ): CanAccessServiceOutputDTO => {
    return {
      CanAccess: hasWarehouseUserRole(input.Roles),
    };
  };

  HasPanelAccess = (
    input: RolesServiceInputDTO,
  ): HasPanelAccessServiceOutputDTO => {
    return {
      HasAccess: this.GetSidebarRoleForRoles(input).SidebarRole !== null,
    };
  };

  GetSidebarRoleForRoles = (
    input: RolesServiceInputDTO,
  ): GetSidebarRoleServiceOutputDTO => {
    const roles = expandUserRoles(input.Roles);

    if (this.CanAccessAdminPanel({ Roles: roles }).CanAccess) {
      return { SidebarRole: "admin" };
    }

    if (this.CanAccessWarehousePanel({ Roles: roles }).CanAccess) {
      return { SidebarRole: "warehouse" };
    }

    // توکن با roles خالی یا GroupPeople = گروه مردمی
    if (roles.length === 0 || roles.includes(UserRole.GroupPeople)) {
      return { SidebarRole: "group" };
    }

    if (roles.includes(UserRole.SUPPLIER)) {
      return { SidebarRole: "donor" };
    }

    if (roles.includes(UserRole.FUNDER)) {
      return { SidebarRole: "sponsor" };
    }

    return { SidebarRole: null };
  };

  GetPanelPathForRoles = (
    input: RolesServiceInputDTO,
  ): GetPanelPathServiceOutputDTO => {
    return {
      PanelPath: this.HasPanelAccess(input).HasAccess ? PANEL_BASE_PATH : null,
    };
  };

  IsAdminOnlyPanelPath = (
    input: PathnameServiceInputDTO,
  ): IsAdminOnlyPanelPathServiceOutputDTO => {
    const segment = this.getFirstPanelSegment(input.Pathname);
    if (!segment) {
      return { IsAdminOnly: false };
    }

    if (ADMIN_ONLY_SEGMENTS.has(segment)) {
      return { IsAdminOnly: true };
    }

    // جزئیات انبار ادمین مثل managers / storage-positions
    if (
      segment === "inventory" &&
      input.Pathname !== "/panel/inventory"
    ) {
      return { IsAdminOnly: true };
    }

    return { IsAdminOnly: false };
  };

  CanAccessPanelPath = (
    input: CanAccessPanelPathServiceInputDTO,
  ): CanAccessServiceOutputDTO => {
    const { Roles, Pathname } = input;

    if (!(Pathname === "/panel" || Pathname.startsWith("/panel/"))) {
      return { CanAccess: false };
    }

    if (!this.HasPanelAccess({ Roles }).HasAccess) {
      return { CanAccess: false };
    }

    if (
      this.IsAdminOnlyPanelPath({ Pathname }).IsAdminOnly &&
      !this.CanAccessAdminPanel({ Roles }).CanAccess
    ) {
      return { CanAccess: false };
    }

    return { CanAccess: true };
  };

  private getFirstPanelSegment = (pathname: string): string | null => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts[0] !== "panel") {
      return null;
    }

    return parts[1] ?? null;
  };
}
