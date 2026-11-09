import { IAttributesRepository } from "@/Application/Interfaces/IAttributesRepository";
import { IRepository } from "@/Application/Interfaces/IRepositroy";
import { AttributesRepository } from "./AttributesRepository";

export class Repository implements IRepository
{
    Attributes = new AttributesRepository();
}