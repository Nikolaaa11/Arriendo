export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: { code: string; message: string; details?: unknown };
  meta?: { page: number; total: number; pageSize: number };
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
