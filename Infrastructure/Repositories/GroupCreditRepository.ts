import { IGroupCreditRepository } from "@/Application/Repos/GroupCredit/Interface/IGroupCreditRepository";
import { AllocateGroupCreditRequest } from "@/Application/Repos/GroupCredit/Models/Requests/AllocateGroupCreditRequest";
import { AllocateGroupCreditResponse } from "@/Application/Repos/GroupCredit/Models/Responses/AllocateGroupCreditResponse";
import { ChangeGroupCreditStatusResponse } from "@/Application/Repos/GroupCredit/Models/Responses/ChangeGroupCreditStatusResponse";
import {
  GetGroupCreditsResponse,
  GroupCreditItemResponse,
} from "@/Application/Repos/GroupCredit/Models/Responses/GetGroupCreditsResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

const credits: GroupCreditItemResponse[] = [];
let nextCreditId = 1;

export class GroupCreditRepository implements IGroupCreditRepository {
  constructor(private readonly _http: IHttpMethod) {}

  GetByGroupId = async (
    peopleGroupId: number,
  ): Promise<GetGroupCreditsResponse> => {
    return {
      items: credits
        .filter((credit) => credit.peopleGroupId === peopleGroupId)
        .sort((left, right) => left.id - right.id)
        .map((credit) => ({ ...credit })),
    };
  };

  Allocate = async (
    request: AllocateGroupCreditRequest,
  ): Promise<AllocateGroupCreditResponse> => {
    if (!Number.isFinite(request.amount) || request.amount <= 0) {
      throw new Error("مبلغ اعتبار باید عددی بزرگ‌تر از صفر باشد.");
    }

    if (!request.startsAt || !request.endsAt) {
      throw new Error("تاریخ شروع و پایان اعتبار الزامی است.");
    }

    const credit: GroupCreditItemResponse = {
      id: nextCreditId,
      peopleGroupId: request.peopleGroupId,
      amount: request.amount,
      startsAt: request.startsAt,
      endsAt: request.endsAt,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    nextCreditId += 1;
    credits.push(credit);

    return { creditId: credit.id };
  };

  Active = async (id: number): Promise<ChangeGroupCreditStatusResponse> => {
    const credit = credits.find((item) => item.id === id);
    if (!credit) {
      throw new Error("اعتبار مورد نظر یافت نشد.");
    }

    credit.isActive = true;
    return { creditId: credit.id, isActive: credit.isActive };
  };

  DeActive = async (id: number): Promise<ChangeGroupCreditStatusResponse> => {
    const credit = credits.find((item) => item.id === id);
    if (!credit) {
      throw new Error("اعتبار مورد نظر یافت نشد.");
    }

    credit.isActive = false;
    return { creditId: credit.id, isActive: credit.isActive };
  };
}
