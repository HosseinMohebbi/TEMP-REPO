import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetNeedyPeopleService } from "./GetNeedyPeopleService";

export type SearchNeedyPeopleServiceInputDTO = {
  Query: string;
};

export type SearchNeedyPeopleServiceOutputDTO = {
  NeedyPersonId: number;
  FullName: string;
  NationalId: string;
  GenderName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
};

export class SearchNeedyPeopleService {
  constructor(private readonly http: IHttpMethod) {}

  Search = async (
    input: SearchNeedyPeopleServiceInputDTO,
  ): Promise<SearchNeedyPeopleServiceOutputDTO[]> => {
    const result = await new GetNeedyPeopleService(this.http).Get({
      SearchQuery: input.Query?.trim() ?? "",
      Page: 1,
      PageSize: 10,
    });

    return result.Items.filter((person) => person.FullName.length > 0).map(
      (person) => ({
        NeedyPersonId: person.NeedyPersonId,
        FullName: person.FullName,
        NationalId: person.NationalId,
        GenderName: person.GenderName,
        PhoneNumber: person.PhoneNumber,
        ProvinceName: person.ProvinceName,
        CityName: person.CityName,
      }),
    );
  };
}
