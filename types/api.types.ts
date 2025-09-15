// types/api.ts

export interface Pagination {
  page: number;
  perPage: number;
  total?: number;
  lastPage?: number;
  from?: number;
  to?: number;
}

export interface Meta {
  pagination: Pagination;
}

export interface ApiResponse<T> {
  data: T;
  meta: Pagination;
  status?: string;
  message?: string;
  status_code?: number;
}

export type NewAPIResponse<T> = {
  status?: string;
  message?: string;
  status_code?: number;
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
};

export type ExportExcelResponse = {
  status: string;
  status_code: number;
  message: string;
  data: {
    file_path: string;
  };
};
