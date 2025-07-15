// types/api.ts

export interface Pagination {
  page: number
  perPage: number
  total?: number
  lastPage?: number
  from?: number
  to?: number
}

export interface Meta {
  pagination: Pagination
}

export interface ApiResponse<T> {
  data: T
  meta: Pagination
  status?: string
  message?: string
  status_code?: number 
}
