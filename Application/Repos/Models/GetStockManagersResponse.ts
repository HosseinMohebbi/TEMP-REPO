export type GetStockManagerItemResponse = {
  id: number;
  userId: number;
  name: string;
  phoneNumber: string;
  startAt: string;
  endAt: string | null;
  isActive: boolean;
};

export type GetStockManagersResponse = {
  managers: GetStockManagerItemResponse[] | null;
};
