import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOrderReceiverInfoInputDTO } from "../DTOs/Inputs/GetOrderReceiverInfoInputDTO";
import type { GetOrderReceiverInfoOutputDTO } from "../DTOs/Outputs/GetOrderReceiverInfoOutputDTO";
import type { IGetOrderReceiverInfoService } from "../Interfaces/IGetOrderReceiverInfoService";

const orNotRegistered = (value: string | null | undefined) => {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "ثبت نشده";
};

export class GetOrderReceiverInfoService implements IGetOrderReceiverInfoService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByOrderId = async (
    input: GetOrderReceiverInfoInputDTO,
  ): Promise<GetOrderReceiverInfoOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    const response = await this.repo.Order.GetReceiverInfo(input.OrderId);

    return {
      OrderCode: response.orderCode,
      RequesterName: orNotRegistered(response.requesterName),
      ReceiverName: orNotRegistered(response.receiverName),
      ReceiverPhoneNumber: orNotRegistered(response.receiverPhoneNumber),
      CityName: orNotRegistered(response.cityName),
      ProvinceName: orNotRegistered(response.provinceName),
      Address: orNotRegistered(response.address),
    };
  };
}
