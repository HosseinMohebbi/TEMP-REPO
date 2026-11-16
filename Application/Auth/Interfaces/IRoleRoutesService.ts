import type { CanAccessPanelPathServiceInputDTO } from "../DTOs/Input/CanAccessPanelPathServiceInputDTO";
import type { PathnameServiceInputDTO } from "../DTOs/Input/PathnameServiceInputDTO";
import type { RoleServiceInputDTO } from "../DTOs/Input/RoleServiceInputDTO";
import type { RolesServiceInputDTO } from "../DTOs/Input/RolesServiceInputDTO";
import type { CanAccessServiceOutputDTO } from "../DTOs/Output/CanAccessServiceOutputDTO";
import type { GetPanelPathServiceOutputDTO } from "../DTOs/Output/GetPanelPathServiceOutputDTO";
import type { GetSidebarRoleServiceOutputDTO } from "../DTOs/Output/GetSidebarRoleServiceOutputDTO";
import type { HasPanelAccessServiceOutputDTO } from "../DTOs/Output/HasPanelAccessServiceOutputDTO";
import type { IsAdminOnlyPanelPathServiceOutputDTO } from "../DTOs/Output/IsAdminOnlyPanelPathServiceOutputDTO";
import type { IsAdminRoleServiceOutputDTO } from "../DTOs/Output/IsAdminRoleServiceOutputDTO";
import type { IsWarehouseRoleServiceOutputDTO } from "../DTOs/Output/IsWarehouseRoleServiceOutputDTO";

export interface IRoleRoutesService {
  IsAdminRole: (input: RoleServiceInputDTO) => IsAdminRoleServiceOutputDTO;
  IsWarehouseRole: (
    input: RoleServiceInputDTO,
  ) => IsWarehouseRoleServiceOutputDTO;
  CanAccessAdminPanel: (
    input: RolesServiceInputDTO,
  ) => CanAccessServiceOutputDTO;
  CanAccessWarehousePanel: (
    input: RolesServiceInputDTO,
  ) => CanAccessServiceOutputDTO;
  HasPanelAccess: (input: RolesServiceInputDTO) => HasPanelAccessServiceOutputDTO;
  GetSidebarRoleForRoles: (
    input: RolesServiceInputDTO,
  ) => GetSidebarRoleServiceOutputDTO;
  GetPanelPathForRoles: (
    input: RolesServiceInputDTO,
  ) => GetPanelPathServiceOutputDTO;
  IsAdminOnlyPanelPath: (
    input: PathnameServiceInputDTO,
  ) => IsAdminOnlyPanelPathServiceOutputDTO;
  CanAccessPanelPath: (
    input: CanAccessPanelPathServiceInputDTO,
  ) => CanAccessServiceOutputDTO;
}
