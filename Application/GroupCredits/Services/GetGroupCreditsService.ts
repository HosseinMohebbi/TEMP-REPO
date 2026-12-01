import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetGroupCreditsServiceInputDTO } from "../DTOs/Input/GetGroupCreditsServiceInputDTO";
import type { GetGroupCreditsServiceOutputDTO } from "../DTOs/Output/GetGroupCreditsServiceOutputDTO";
import type { IGetGroupCreditsService } from "../Interfaces/IGetGroupCreditsService";

export class GetGroupCreditsService implements IGetGroupCreditsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByGroupId = async (
    input: GetGroupCreditsServiceInputDTO,
  ): Promise<GetGroupCreditsServiceOutputDTO> => {
    const response = await this.repo.GroupCredit.GetByGroupId(
      input.PeopleGroupId,
    );

    return {
      Items: response.items.map((item) => ({
        Id: item.id,
        PeopleGroupId: item.peopleGroupId,
        Amount: item.amount,
        StartsAt: item.startsAt,
        EndsAt: item.endsAt,
        IsActive: item.isActive,
        CreatedAt: item.createdAt,
      })),
    };
  };
}
