import type { CreateUserResponse } from "@/Application/Repos/Models/CreateUserResponse";
import type { GetAllUsersResponse } from "@/Application/Repos/Models/GetAllUsersResponse";
import type { GetUserResponse } from "@/Application/Repos/Models/GetUserResponse";

export type GetAllUsersRequest = {
  searchQuery?: string;
  isActive?: boolean;
  page?: number;
  pageSize?: number;
};

export type CreateUserRequest = {
  userName: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  email?: string;
};

export type UpdateUserRequest = {
  id: number | string;
  name: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  email?: string | null;
  provinceId: number;
  cityId: number;
  address: string;
  peopleGroupId: number;
};

export interface IUserRepository {
  GetAll: (request: GetAllUsersRequest) => Promise<GetAllUsersResponse>;
  GetById: (id: number) => Promise<GetUserResponse>;
  Create: (request: CreateUserRequest) => Promise<CreateUserResponse>;
  Update: (request: UpdateUserRequest) => Promise<void>;
  Activate: (id: number) => Promise<void>;
  Deactivate: (id: number) => Promise<void>;
}
