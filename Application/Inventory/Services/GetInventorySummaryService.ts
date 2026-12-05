import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetInventorySummaryInputDTO } from "../DTOs/Inputs/GetInventorySummaryInputDTO";
import type { GetInventorySummaryOutputDTO } from "../DTOs/Outputs/GetInventorySummaryOutputDTO";
import type { IGetInventorySummaryService } from "../Interfaces/IGetInventorySummaryService";

export class GetInventorySummaryService implements IGetInventorySummaryService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetSummary = async (
    _input: GetInventorySummaryInputDTO = {},
  ): Promise<GetInventorySummaryOutputDTO> => {
    const response = await this.repo.Inventory.GetSummary();

    return {
      OrderableCount: Number(
        response.orderableCount ??
          (response as { OrderableCount?: number }).OrderableCount ??
          0,
      ),
      CurrentCount: Number(
        response.currentCount ??
          (response as { CurrentCount?: number }).CurrentCount ??
          0,
      ),
      OutboundCount: Number(
        response.outboundCount ??
          (response as { OutboundCount?: number }).OutboundCount ??
          0,
      ),
      InboundCount: Number(
        response.inboundCount ??
          (response as { InboundCount?: number }).InboundCount ??
          0,
      ),
    };
  };
}
