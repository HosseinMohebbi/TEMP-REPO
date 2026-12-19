import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetProvincesService } from "@/Application/Attributes/Services/GetProvincesService";
import { GetNeedyPeopleService } from "@/Application/NeedyPeople/Services/GetNeedyPeopleService";
import type { GetCartReviewPageServiceOutputDTO } from "../DTOs/Output/GetCartReviewPageServiceOutputDTO";
import { GetCartBillService } from "./GetCartBillService";
import {
  GetCartItemNeedyPeopleService,
  type GetCartItemNeedyPeopleServiceOutputDTO,
} from "./GetCartItemNeedyPeopleService";
import { GetCartPageService } from "./GetCartPageService";

type AssignedPersonLocation = {
  ProvinceName: string;
  CityName: string;
};

export class GetCartReviewPageService {
  constructor(private readonly http: IHttpMethod) {}

  Get = async (): Promise<GetCartReviewPageServiceOutputDTO> => {
    const cartPage = await new GetCartPageService(this.http).Get();

    if (cartPage.Items.length === 0) {
      return {
        CartId: cartPage.CartId,
        Items: [],
        NeedyPeopleRows: [],
        SubmitItems: [],
        Bill: null,
        BillError: null,
        Provinces: [],
        ProvincesError: null,
      };
    }

    const [billResult, provincesResult, itemNeedyPeople] = await Promise.all([
      this.loadBill(),
      this.loadProvinces(),
      Promise.all(
        cartPage.Items.map((item) =>
          new GetCartItemNeedyPeopleService(this.http).Get({
            CartItemId: item.CartItemId,
          }),
        ),
      ),
    ]);

    const locationsByPersonId = await this.loadAssignedPersonLocations(
      itemNeedyPeople,
    );
    const needyByCartItemId = new Map(
      itemNeedyPeople.map((item) => [item.CartItemId, item]),
    );

    return {
      CartId: cartPage.CartId,
      Items: cartPage.Items.map((item) => ({
        CartItemId: item.CartItemId,
        ProductId: item.ProductId,
        ProviderId: item.ProviderId,
        ColorId: item.ColorId,
        SizeUnitId: item.SizeUnitId,
        Count: item.Count,
        ProductName: item.ProductName,
        ProviderName: item.ProviderName,
        ColorName: item.ColorName,
        SizeName: item.SizeName,
      })),
      NeedyPeopleRows: this.buildNeedyPeopleRows(
        cartPage.Items,
        needyByCartItemId,
        locationsByPersonId,
      ),
      SubmitItems: cartPage.Items.map((item) => ({
        cartItemId: item.CartItemId,
        productId: item.ProductId,
        providerId: item.ProviderId,
        count: item.Count,
        colorId: item.ColorId,
        sizeUnitId: item.SizeUnitId,
        needyPersonIds:
          needyByCartItemId
            .get(item.CartItemId)
            ?.NeedyPeople.map((person) => person.NeedyPersonId) ??
          item.NeedyPersonIds,
      })),
      Bill: billResult.bill,
      BillError: billResult.error,
      Provinces: provincesResult.provinces,
      ProvincesError: provincesResult.error,
    };
  };

  private loadAssignedPersonLocations = async (
    itemNeedyPeople: GetCartItemNeedyPeopleServiceOutputDTO[],
  ): Promise<Map<number, AssignedPersonLocation>> => {
    const locationsByPersonId = new Map<number, AssignedPersonLocation>();
    const assignedPeople = itemNeedyPeople.flatMap((item) => item.NeedyPeople);
    const uniqueNationalIds = [
      ...new Set(
        assignedPeople
          .map((person) => person.NationalId)
          .filter((nationalId) => nationalId.length > 0),
      ),
    ];

    if (uniqueNationalIds.length === 0) {
      return locationsByPersonId;
    }

    const searchService = new GetNeedyPeopleService(this.http);
    const searchResults = await Promise.all(
      uniqueNationalIds.map((nationalId) =>
        searchService
          .Get({
            SearchQuery: nationalId,
            Page: 1,
            PageSize: 10,
          })
          .catch(() => null),
      ),
    );

    for (const result of searchResults) {
      for (const person of result?.Items ?? []) {
        locationsByPersonId.set(person.NeedyPersonId, {
          ProvinceName: person.ProvinceName,
          CityName: person.CityName,
        });
      }
    }

    return locationsByPersonId;
  };

  private buildNeedyPeopleRows = (
    items: Awaited<ReturnType<GetCartPageService["Get"]>>["Items"],
    needyByCartItemId: Map<number, GetCartItemNeedyPeopleServiceOutputDTO>,
    locationsByPersonId: Map<number, AssignedPersonLocation>,
  ) => {
    const rows: GetCartReviewPageServiceOutputDTO["NeedyPeopleRows"] = [];
    let rowNumber = 1;

    for (const item of items) {
      const assignment = needyByCartItemId.get(item.CartItemId);
      const requiredCount =
        assignment && assignment.MaxCount > 0
          ? assignment.MaxCount
          : item.Count * (item.UnitCount > 0 ? item.UnitCount : 1);
      const assignedPeople = assignment?.NeedyPeople ?? [];

      for (let slotIndex = 0; slotIndex < requiredCount; slotIndex += 1) {
        const assigned = assignedPeople[slotIndex] ?? null;
        const location = assigned
          ? locationsByPersonId.get(assigned.NeedyPersonId)
          : undefined;

        rows.push({
          RowKey: `${item.CartItemId}-${slotIndex}`,
          RowNumber: rowNumber,
          CartItemId: item.CartItemId,
          CartItemNeedyPersonId: assigned?.CartItemNeedyPersonId ?? null,
          NeedyPersonId: assigned?.NeedyPersonId ?? null,
          ProductName: item.ProductName,
          DeliveryCount: 1,
          ColorName: item.ColorName,
          SizeName: item.SizeName,
          FullName: assigned?.FullName ?? "",
          NationalId: assigned?.NationalId ?? "",
          GenderName: assigned?.GenderName ?? "",
          PhoneNumber: assigned?.PhoneNumber ?? "",
          ProvinceName: location?.ProvinceName ?? "",
          CityName: location?.CityName ?? "",
        });
        rowNumber += 1;
      }
    }

    return rows;
  };

  private loadBill = async () => {
    try {
      const bill = await new GetCartBillService(this.http).Get();
      return { bill, error: null as string | null };
    } catch (error) {
      return {
        bill: null,
        error:
          error instanceof Error
            ? error.message
            : "بارگذاری صورتحساب سبد خرید ناموفق بود.",
      };
    }
  };

  private loadProvinces = async () => {
    try {
      const provinces = await new GetProvincesService(this.http).GetProvinces();
      return {
        provinces: provinces.map((province) => ({
          Id: province.Id,
          Name: province.Name,
        })),
        error: null as string | null,
      };
    } catch (error) {
      return {
        provinces: [],
        error:
          error instanceof Error
            ? error.message
            : "بارگذاری استان‌ها ناموفق بود.",
      };
    }
  };
}
