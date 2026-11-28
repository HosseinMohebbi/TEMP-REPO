import { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ApproveOutboundServiceInputDTO } from "../DTOs/Input/ApproveOutboundServiceInputDTO";
import type { ApproveOutboundServiceOutputDTO } from "../DTOs/Output/ApproveOutboundServiceOutputDTO";
import type { IApproveOutboundService } from "../Interfaces/IApproveOutboundService";

export class ApproveOutboundService implements IApproveOutboundService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Approve = async (
    input: ApproveOutboundServiceInputDTO,
  ): Promise<ApproveOutboundServiceOutputDTO> => {
    if (!Number.isFinite(input.OutboundId) || input.OutboundId <= 0) {
      throw new Error("شناسه خروج انبار نامعتبر است.");
    }

    const response = await this.repo.Stock.ApproveOutbound(input.OutboundId);

    const isApproved = response.status === StockOutboundStatus.APPROVED;

    return {
      Id: response.id,
      Status: response.status,
      Message: isApproved
        ? "خروج انبار با موفقیت تأیید نهایی شد."
        : "تأیید نهایی خروج انبار انجام نشد.",
    };
  };
}
