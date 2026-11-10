import { IAttributesRepository } from "@/Application/Repos/Interface/IAttributesRepository";
import { IAuthRepository } from "@/Application/Repos/Interface/IAuthRepository";

export interface IRepository {
  Attributes: IAttributesRepository;
  Auth: IAuthRepository;
}
