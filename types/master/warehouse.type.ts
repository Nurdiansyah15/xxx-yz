export type Warehouse = {
  warehouse_id: number
  warehouse_name: string
  work_place_id: number
  is_warehouse_exim_report: boolean
  is_warehouse_active: boolean
  created_at: string
  updated_at: string
}

export type Warehouses = {
  data: Array<Warehouse>
  meta: {
    current_page: number
    per_page: number
    total: number
    total_pages: number
  }
}

export type WarehousePayload = {
  is_warehouse_active: boolean
  is_warehouse_exim_report: boolean
  warehouse_name: string | null
  work_place_id: number | null
}

export type WarehouseParams = {
  is_warehouse_active?: boolean | null
  is_warehouse_exim_report?: boolean | null
  search?: string | null
  work_place_id?: number | null
  current_page?: number
  per_page?: number
}
