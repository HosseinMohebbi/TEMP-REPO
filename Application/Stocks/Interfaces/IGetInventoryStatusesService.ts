import type { GetInventoryStatusesServiceOutputDTO } from "../DTOs/Output/GetInventoryStatusesServiceOutputDTO";

export interface IGetInventoryStatusesService {
  GetStatuses: () => Promise<GetInventoryStatusesServiceOutputDTO>;
}
