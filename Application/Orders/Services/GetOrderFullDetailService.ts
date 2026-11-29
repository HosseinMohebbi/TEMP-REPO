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
        ProductName: item.productName?.trim() || "یافت نشد",
        ProductCode: item.productCode?.trim() || null,
        ProviderName: item.providerName?.trim() || "یافت نشد",
        Count: item.count,
        Unit: item.unit?.trim() || null,
        ColorName: item.colorName?.trim() || "یافت نشد",
        Size: item.size?.trim() || "یافت نشد",
        TechnicalDetails: item.technicalDetails?.trim() || null,
      })),
      UserDetail: {
        PeopleGroupName: userDetail.peopleGroupName?.trim() || "یافت نشد",
        PeopleGroupCode: userDetail.peopleGroupCode?.trim() || null,
        UserFirstName: userDetail.userFirstName?.trim() || "یافت نشد",
        UserLastName: userDetail.userLastName?.trim() || "یافت نشد",
        FullName:
          `${userDetail.userFirstName ?? ""} ${userDetail.userLastName ?? ""}`.trim() ||
          "یافت نشد",
        PhoneNumber: userDetail.phoneNumber?.trim() || "یافت نشد",
        CityName: userDetail.cityName?.trim() || "یافت نشد",
        ProvinceName: userDetail.provinceName?.trim() || "یافت نشد",
        PostalCode: userDetail.postalCode?.trim() || null,
        Address: userDetail.address?.trim() || "یافت نشد",
      },
    };
  };
}
