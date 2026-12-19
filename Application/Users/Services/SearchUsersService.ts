import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetAllUsersService } from "./GetAllUsersService";
import { GetUserService } from "./GetUserService";

export type SearchUsersServiceInputDTO = {
  Query: string;
};

export type SearchUsersItemServiceOutputDTO = {
  UserId: number;
  Label: string;
  Description: string;
};

const toLabel = (
  firstName: string,
  lastName: string,
  userName: string,
  userId: number,
): string => {
  const fullName = `${firstName} ${lastName}`.trim();
  return fullName || userName || `کاربر ${userId}`;
};

const toDescription = (nationalId: string, userName: string): string =>
  nationalId || userName;

export class SearchUsersService {
  constructor(private readonly http: IHttpMethod) {}

  Search = async (
    input: SearchUsersServiceInputDTO,
  ): Promise<SearchUsersItemServiceOutputDTO[]> => {
    const result = await new GetAllUsersService(this.http).GetAll({
      SearchQuery: input.Query?.trim() ?? "",
      IsActive: true,
      Page: 1,
      PageSize: 10,
    });

    return result.Items.filter((user) => user.Id > 0).map((user) => ({
      UserId: user.Id,
      Label: toLabel(user.FirstName, user.LastName, user.UserName, user.Id),
      Description: toDescription(user.NationalId, user.UserName),
    }));
  };

  GetOption = async (
    userId: number,
  ): Promise<SearchUsersItemServiceOutputDTO> => {
    const user = await new GetUserService(this.http).GetById(userId);

    return {
      UserId: userId,
      Label: toLabel(user.FirstName, user.LastName, user.UserName, userId),
      Description: toDescription(user.NationalId, user.UserName),
    };
  };
}
