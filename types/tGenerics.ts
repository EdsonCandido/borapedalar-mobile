export type tHttp<T> = {
  data: T | null;
  message: string | null;
  success: boolean;
};

export type tPagination<T> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
};
