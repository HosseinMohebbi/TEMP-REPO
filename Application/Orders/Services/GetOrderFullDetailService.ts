import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetOrderFullDetailServiceInputDTO } from "../DTOs/Inputs/GetOrderFullDetailServiceInputDTO";
import type { GetOrderFullDetailServiceOutputDTO } from "../DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import type { IGetOrderFullDetailService } from "../Interfaces/IGetOrderFullDetailService";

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
    const userDetail = response.userDetail;

    return {
      Items: (response.items ?? []).map((item) => ({
        OrderItemId: item.orderItemId,
        ProductName: item.productName?.trim() || "",
        ProductCode: item.productCode ?? null,
        ProviderName: item.providerName,
        Count: item.count,
        Unit: item.unit ?? null,
        ColorName: item.colorName ?? "",
        Size: item.size ?? "",
        TechnicalDetails: item.technicalDetails ?? null,
      })),
      UserDetail: {
        PeopleGroupName: userDetail.peopleGroupName,
        PeopleGroupCode: userDetail.peopleGroupCode ?? null,
        UserFirstName: userDetail.userFirstName,
        UserLastName: userDetail.userLastName,
        FullName: `${userDetail.userFirstName ?? ""} ${userDetail.userLastName ?? ""}`.trim(),
        PhoneNumber: userDetail.phoneNumber,
        CityName: userDetail.cityName,
        ProvinceName: userDetail.provinceName,
        PostalCode: userDetail.postalCode ?? null,
        Address: userDetail.address,
      },
    };
  };
}
