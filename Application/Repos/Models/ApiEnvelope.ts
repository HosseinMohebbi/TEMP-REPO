export type ApiEnvelope<TData> = {
  statusCode: number;
  data: TData;
  errors: string[] | null;
};
