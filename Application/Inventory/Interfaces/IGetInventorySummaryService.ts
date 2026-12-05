import type { GetInventorySummaryInputDTO } from "../DTOs/Inputs/GetInventorySummaryInputDTO";
import type { GetInventorySummaryOutputDTO } from "../DTOs/Outputs/GetInventorySummaryOutputDTO";

export interface IGetInventorySummaryService {
  GetSummary: (
    input?: GetInventorySummaryInputDTO,
  ) => Promise<GetInventorySummaryOutputDTO>;
}
