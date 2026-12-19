import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type GetCartItemNeedyPersonServiceOutputDTO = {
  CartItemNeedyPersonId: number | null;
  NeedyPersonId: number;
  FirstName: string;
  LastName: string;
  NationalId: string;
  GenderName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
};

export type GetCartItemServiceOutputDTO = {
  CartItemId: number;
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  Count: number;
  NeedyPersonIds: number[];
  NeedyPeople: GetCartItemNeedyPersonServiceOutputDTO[];
};

export type GetCartServiceOutputDTO = {
  CartId: number;
  Items: GetCartItemServiceOutputDTO[];
};

export class GetCartService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (): Promise<GetCartServiceOutputDTO> => {
    const response = await this.repo.Cart.Get();

    return {
      CartId: Number(response.cartId) || 0,
      Items: (response.items ?? [])
        .map((item) => ({
          CartItemId: Number(item.itemId),
          ProductId: Number(item.productId),
          ProviderId: Number(item.providerId),
          ColorId: Number(item.colorId),
          SizeUnitId: Number(item.sizeUnitId),
          Count: Math.floor(Number(item.count)),
          NeedyPersonIds: (item.needyPersonIds ?? [])
            .map(Number)
            .filter((id) => Number.isFinite(id) && id > 0),
          NeedyPeople: (item.needyPeople ?? [])
            .map((person) => ({
              CartItemNeedyPersonId:
                person.cartItemNeedyPersonId && person.cartItemNeedyPersonId > 0
                  ? person.cartItemNeedyPersonId
                  : null,
              NeedyPersonId: Number(person.needyPersonId),
              FirstName: person.firstName?.trim() ?? "",
              LastName: person.lastName?.trim() ?? "",
              NationalId: person.nationalId?.trim() ?? "",
              GenderName: person.genderName?.trim() ?? "",
              PhoneNumber: person.phoneNumber?.trim() ?? "",
              ProvinceName: person.provinceName?.trim() ?? "",
              CityName: person.cityName?.trim() ?? "",
            }))
            .filter(
              (person) =>
                Number.isFinite(person.NeedyPersonId) && person.NeedyPersonId > 0,
            ),
        }))
        .filter(
          (item) =>
            Number.isFinite(item.CartItemId) &&
            item.CartItemId > 0 &&
            Number.isFinite(item.ProductId) &&
            item.ProductId > 0 &&
            Number.isFinite(item.ProviderId) &&
            item.ProviderId > 0 &&
            Number.isFinite(item.Count) &&
            item.Count > 0 &&
            Number.isFinite(item.ColorId) &&
            item.ColorId > 0 &&
            Number.isFinite(item.SizeUnitId) &&
            item.SizeUnitId >= 0,
        ),
    };
  };
}
