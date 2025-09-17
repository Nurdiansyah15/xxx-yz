// 🔹 PackingQueryParams
export type PackingQueryParams = {
  search?: string | null;
  packing_number?: string | null;
  so_customer_po_number?: string | null;
  so_customer_id?: number | null;
  so_brand_id?: number | null;
  delivery_date_from?: string | null; // format: YYYY-MM-DD
  delivery_date_to?: string | null; // format: YYYY-MM-DD
  so_work_place_id?: number | null;
  warehouse_id?: number | null;
  status_id?: number | null;
  so_product_code?: string | null;
  so_product_name?: string | null;
  page?: number;
  limit?: number;
};

// 🔹 PackingDetailResponse
export type PackingDetailResponse = {
  packing_detail_id: number;
  packing_id: number;
  wip_detail_id?: number | null;
  product_id: number;
  product_code: string;
  product_name: string;
  product_unit?: string | null;
  packing_detail_reff_qty?: number | null;
  packing_detail_qty: number;
  packing_detail_price: number;
  packing_detail_balance: number;
  packing_detail_total_price: number;
  packing_detail_remarks?: string | null;
  so_detail_id?: number | null;
  so_detail_print_info: string | null;
  so_detail_plastic_type_name: string | null;
  so_detail_thick: number | null;
  so_detail_width: number | null;
  so_detail_gusset: number | null;
  so_detail_length: number | null;
  so_detail_flap: number | null;
  so_detail_under_gusset: number | null;
  so_detail_seal_tape: boolean;
  so_detail_print: number | null;
  so_detail_buyer_style: string | null;
  product_hs_code?: string;
  so_detail_qty: number | null;
  so_detail_price_sales?: number;
};

// 🔹 PackingResponse
export type PackingResponse = {
  packing_id: number;
  so_id: number;
  wip_id?: number | null;
  status_id: number;
  warehouse_id: number;
  currency_id: number;
  so_customer_id?: number | null;
  so_work_place_id?: number | null;
  so_brand_id?: number | null;
  so_customer_po_number?: string | null;
  wip_number?: string | null;
  vat_id?: number | null;
  pph_id?: number | null;
  is_packing_use_vat: boolean;
  packing_exchange_rate: number;
  packing_number: string;
  packing_date: string;
  packing_total_qty: number;
  packing_discount: number;
  packing_vat_percent: number;
  packing_vat_total: number;
  packing_pph_percent: number;
  packing_pph_total: number;
  packing_sub_total_price: number;
  packing_total_price: number;
  packing_details: PackingDetailResponse[];
};

// 🔹 PackingDetailCreateRequest
export type PackingDetailPayload = {
  wip_detail_id?: number | null;
  product_id: number;
  packing_detail_qty: number;
  packing_detail_price: number;
  packing_detail_remarks?: string | null;
  static_payload?: StaticPayload; // hanya tampilan
};

export type StaticPayload = {
  product_code: string;
  product_name: string;
  unit_name: string;
  so_detail_print_info: string | null;
  plastic_type_name: string | null;
  so_detail_thick: number | null;
  so_detail_width: number | null;
  so_detail_gusset: number | null;
  so_detail_length: number | null;
  so_detail_flap: number | null;
  so_detail_under_gusset: number | null;
  so_detail_seal_tape: boolean | null;
  so_detail_print: number | null;
  so_detail_qty: number | null;
  so_detail_buyer_style: string | null;
  hs_code?: string;
  so_customer_po_number?: string | null;
  reff_number?: string | null;
  wip_process_sealing_qty?: number | null;
};

// 🔹 PackingCreateRequest
export type PackingPayload = {
  wip_id?: number | null;
  warehouse_id: number;
  currency_id: number;
  pph_id?: number | null;
  is_packing_use_vat: boolean;
  packing_exchange_rate: number;
  packing_date: string; // pakai ISO date string
  packing_details: PackingDetailPayload[];
  customer_id?: number; // hanya tampilan
  brand_id?: number | null; // hanya tampilan
  work_place_id?: number; // hanya tampilan
  packing_number?: string; // hanya tampilan
};

// 🔹 PackingSummaryResponse
export type AllPackingResponse = {
  packing_id: number;
  packing_number: string;
  packing_date: string;
  so_customer_name?: string | null;
  so_brand_name?: string | null;
  so_work_place_name?: string | null;
  warehouse_name: string;
  so_ship_to?: string | null;
  so_total_qty?: number | null;
  packing_total_qty: number;
  status_name: string;
};

// 🔹 PackingDetailsResponse
export type AllPackingDetailsResponse = {
  packing_id: number;
  packing_number: string;
  packing_date: string;
  so_customer_name?: string | null;
  so_brand_name?: string | null;
  so_work_place_name?: string | null;
  warehouse_name: string;
  so_ship_to?: string | null;
  so_total_qty?: number | null;
  packing_total_qty: number;
  status_name: string;
  product_id: number;
  product_name: string;
  product_code: string;
  so_detail_qty?: number | null;
  packing_detail_qty: number;
  packing_invoice_detail_qty: number;
  balance_qty: number;
  so_customer_po_number: string | null;
};
