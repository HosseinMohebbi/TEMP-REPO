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

export type { PanelBasePath };

export const ACCESS_TOKEN_COOKIE = "token";
export const PANEL_BASE_PATH = "/panel" as const satisfies PanelBasePath;

const ADMIN_ROLES = new Set(["ADMIN", "SUPER_ADMIN"]);
const WAREHOUSE_ROLES = new Set(["STOCK_KEEPER"]);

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
    return { IsAdmin: ADMIN_ROLES.has(input.Role) };
  };

  IsWarehouseRole = (
    input: RoleServiceInputDTO,
  ): IsWarehouseRoleServiceOutputDTO => {
    return { IsWarehouse: WAREHOUSE_ROLES.has(input.Role) };
  };

  CanAccessAdminPanel = (
    input: RolesServiceInputDTO,
  ): CanAccessServiceOutputDTO => {
    return {
      CanAccess: input.Roles.some(
        (role) => this.IsAdminRole({ Role: role }).IsAdmin,
      ),
    };
  };

  CanAccessWarehousePanel = (
    input: RolesServiceInputDTO,
  ): CanAccessServiceOutputDTO => {
    return {
      CanAccess: input.Roles.some(
        (role) => this.IsWarehouseRole({ Role: role }).IsWarehouse,
      ),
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
    if (this.CanAccessAdminPanel(input).CanAccess) {
      return { SidebarRole: "admin" };
    }

    if (this.CanAccessWarehousePanel(input).CanAccess) {
      return { SidebarRole: "warehouse" };
    }

    // توکن با roles خالی = گروه مردمی
    if (input.Roles.length === 0) {
      return { SidebarRole: "group" };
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
