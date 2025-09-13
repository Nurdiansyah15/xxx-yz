export type PurchaseItemNeedsMinimumStock = {
  item_id: number;
  item_name: string;
  item_code: string;
  item_description: string | null;
  item_unit: string | null;
  min_stock: number | null;
  wh_stock: number | null;
  balance: number | null;
};
export type PurchaseItemNeedsResponse = {
  status?: string;
  status_code?: number;
  message?: string;
  data: Array<PurchaseItemNeedsGlobalNeedPerOrders>;
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
};

export type PurchaseItemNeedsGlobalNeeds = {
  item_id: number;
  item_name: string;
  item_code: string;
  item_description: string | null;
  item_unit: string | null;
  qyt_need: number | null;
  wh_stock: number | null;
  balance: number | null;
};

export type PurchaseItemNeedsGlobalNeedPerOrders = {
  so_id: number;
  so_number: string | null;
  order_date: string | null;
  delivery_date: string | null;
  customer_po_number: string | null;
  so_detail_id: number | null;
  product_id: number | null;
  product_code: string | null;
  product_name: string | null;
  qty_order: number | null;
  item_id: number;
  item_code: string;
  item_name: string;
  item_unit: string | null;
  qty_need: number | null;
  wh_stock: number | null;
  balance: number | null;
  so_detail_con_kg: number | null;
};

export type PurchaseItemNeedsRequestParams = {
  warehouseID: number | null;
  date?: string | null;
  item_code?: string | null;
  item_id?: number | null;
  item_name?: string | null;
  limit?: number | null;
  page?: number | null;
  search?: string | null;
  sort_type?: "asc" | "desc" | null;
  date_type?:  "sales_order_date" | "sales_order_delivery_date" | null;
  end_date?: string | null;
  start_date?: string | null;
  date_stock?: string | null;
  so_number?: string | null;
  product_code?: string | null;
  product_name?: string | null;
};
