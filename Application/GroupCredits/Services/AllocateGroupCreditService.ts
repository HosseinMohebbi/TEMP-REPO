import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AllocateGroupCreditServiceInputDTO } from "../DTOs/Input/AllocateGroupCreditServiceInputDTO";
import type { AllocateGroupCreditServiceOutputDTO } from "../DTOs/Output/AllocateGroupCreditServiceOutputDTO";
import type { IAllocateGroupCreditService } from "../Interfaces/IAllocateGroupCreditService";

export class AllocateGroupCreditService implements IAllocateGroupCreditService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Allocate = async (
    input: AllocateGroupCreditServiceInputDTO,
  ): Promise<AllocateGroupCreditServiceOutputDTO> => {
    try {
      const response = await this.repo.GroupCredit.Allocate({
        peopleGroupId: input.PeopleGroupId,
        amount: input.Amount,
        startsAt: input.StartsAt,
        endsAt: input.EndsAt,
      });

      return {
        Success: true,
        Message: "اعتبار با موفقیت تخصیص داده شد.",
        CreditId: response.creditId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "تخصیص اعتبار ناموفق بود.",
        CreditId: null,
      };
    }
  };
}
