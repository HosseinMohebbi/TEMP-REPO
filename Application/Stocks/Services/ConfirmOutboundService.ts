import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ConfirmOutboundServiceInputDTO } from "../DTOs/Input/ConfirmOutboundServiceInputDTO";
import type { ConfirmOutboundServiceOutputDTO } from "../DTOs/Output/ConfirmOutboundServiceOutputDTO";
import type { IConfirmOutboundService } from "../Interfaces/IConfirmOutboundService";

export class ConfirmOutboundService implements IConfirmOutboundService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Confirm = async (
    input: ConfirmOutboundServiceInputDTO,
  ): Promise<ConfirmOutboundServiceOutputDTO> => {
    if (!Number.isFinite(input.StockOutboundId) || input.StockOutboundId <= 0) {
      throw new Error("شناسه خروج انبار نامعتبر است.");
    }

    const response = await this.repo.Stock.ConfirmOutbound({
      stockOutboundId: input.StockOutboundId,
    });

    if (!response) {
      throw new Error("تأیید خروج انبار ناموفق بود.");
    }

    return {
      StockOutboundId: response.stockOutboundId,
      IsConfirmed: response.isConfirmed,
      Message: response.isConfirmed
        ? "خروج انبار با موفقیت تأیید و برای مدیر انبار ارسال شد."
        : "تأیید خروج انبار انجام نشد.",
    };
  };
}
