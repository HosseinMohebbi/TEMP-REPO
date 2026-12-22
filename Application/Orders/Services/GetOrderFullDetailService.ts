import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOrderFullDetailServiceInputDTO } from "../DTOs/Inputs/GetOrderFullDetailServiceInputDTO";
import type { GetOrderFullDetailServiceOutputDTO } from "../DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import type { IGetOrderFullDetailService } from "../Interfaces/IGetOrderFullDetailService";

function displayText(value: string | null | undefined): string {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : "—";
}

function fullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim() || "—";
}

export class GetOrderFullDetailService implements IGetOrderFullDetailService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (
    input: GetOrderFullDetailServiceInputDTO,
  ): Promise<GetOrderFullDetailServiceOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    const response = await this.repo.Order.GetFullDetail(input.OrderId);
    const receiver = response.receiver;

    return {
      Items: (response.items ?? []).map((item) => ({
        ProductName: displayText(item.productName),
        ProviderName: displayText(item.providerName),
        Count: displayText(item.count),
        UnitName: displayText(item.unitName),
        ColorName: displayText(item.colorName),
        SizeName: displayText(item.sizeName),
      })),
      Recipients: (response.recipients ?? []).map((recipient) => {
        const firstName = recipient.firstName?.trim() ?? "";
        const lastName = recipient.lastName?.trim() ?? "";

        return {
          ProductName: displayText(recipient.productName),
          DeliveryDate: displayText(recipient.deliveryDate),
          DeliveryCount: displayText(recipient.deliveryCount),
          SizeName: displayText(recipient.sizeName),
          ColorName: displayText(recipient.colorName),
          FirstName: firstName,
          LastName: lastName,
          FullName: fullName(firstName, lastName),
          PhoneNumber: displayText(recipient.phoneNumber),
          ProvinceName: displayText(recipient.provinceName),
          CityName: displayText(recipient.cityName),
        };
      }),
      Receiver: {
        FirstName: receiver.firstName?.trim() ?? "",
        LastName: receiver.lastName?.trim() ?? "",
        FullName: fullName(
          receiver.firstName?.trim() ?? "",
          receiver.lastName?.trim() ?? "",
        ),
        PhoneNumber: displayText(receiver.phoneNumber),
        ProvinceName: displayText(receiver.provinceName),
        CityName: displayText(receiver.cityName),
        PostalCode: displayText(receiver.postalCode),
        Address: displayText(receiver.address),
      },
    };
  };
}
