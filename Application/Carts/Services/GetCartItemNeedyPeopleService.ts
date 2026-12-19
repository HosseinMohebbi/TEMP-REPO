import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { genderName } from "@/Application/utils/genderName";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type GetCartItemNeedyPeopleServiceInputDTO = {
  CartItemId: number;
};

export type GetCartItemNeedyPeoplePersonServiceOutputDTO = {
  CartItemNeedyPersonId: number;
  NeedyPersonId: number;
  FirstName: string;
  LastName: string;
  FullName: string;
  NationalId: string;
  Gender: number;
  GenderName: string;
  PhoneNumber: string;
};

export type GetCartItemNeedyPeopleServiceOutputDTO = {
  CartItemId: number;
  AssignedCount: number;
  MaxCount: number;
  NeedyPeople: GetCartItemNeedyPeoplePersonServiceOutputDTO[];
};

export class GetCartItemNeedyPeopleService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (
    input: GetCartItemNeedyPeopleServiceInputDTO,
  ): Promise<GetCartItemNeedyPeopleServiceOutputDTO> => {
    const cartItemId = Number(input.CartItemId);

    if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
      throw new Error("شناسه آیتم سبد نامعتبر است.");
    }

    const response = await this.repo.Cart.GetItemNeedyPeople({ cartItemId });

    return {
      CartItemId: Number(response.cartItemId) || cartItemId,
      AssignedCount: Number(response.assignedCount) || 0,
      MaxCount: Number(response.maxCount) || 0,
      NeedyPeople: (response.needyPeople ?? [])
        .map((person) => {
          const firstName = person.firstName?.trim() ?? "";
          const lastName = person.lastName?.trim() ?? "";
          const gender = Number(person.gender);

          return {
            CartItemNeedyPersonId: Number(person.cartItemNeedyPersonId),
            NeedyPersonId: Number(person.needyPersonId),
            FirstName: firstName,
            LastName: lastName,
            FullName: `${firstName} ${lastName}`.trim(),
            NationalId: person.nationalId?.trim() ?? "",
            Gender: gender,
            GenderName: genderName(gender),
            PhoneNumber: person.phoneNumber?.trim() ?? "",
          };
        })
        .filter(
          (person) =>
            Number.isFinite(person.CartItemNeedyPersonId) &&
            person.CartItemNeedyPersonId > 0 &&
            Number.isFinite(person.NeedyPersonId) &&
            person.NeedyPersonId > 0,
        ),
    };
  };
}
