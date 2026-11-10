import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { AttributesRepository } from "./AttributesRepository";
import { AuthRepository } from "./AuthRepository";

export class Repository implements IRepository {
  Attributes = new AttributesRepository();
  Auth = new AuthRepository();
}
