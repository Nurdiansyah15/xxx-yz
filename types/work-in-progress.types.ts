export interface WipProcessDto {
  wip_process_id?: number;
  wip_id: number;
  wip_detail_id: number;
  // so_detail_id: number;
  process_type_id: number;
  wip_process_date: string;
  wip_qty: number;
}

export interface AllWipProcessesResponse {
  is_edit: boolean;
  wip_process_id?: number | null;
  wip_id?: number | null;
  wip_detail_id?: number | null;
  so_detail_id?: number | null;
  so_detail_product_code: string;
  so_detail_product_name: string;
  so_detail_unit: string;
  process_type_id?: number | null;
  process_type?: string | null;
  wip_process_date?: string | null;
  wip_qty: number;
}

export interface AllWipResponse {
  wip_id: number;
  wip_status: string;
  ws_number: string;
  ws_schedule_date_from?: string | null;
  ws_schedule_date_to?: string | null;
  so_order_date: string;
  so_delivery_date: string;
  so_customer_name: string;
  so_customer_po_number?: string | null;
  so_total_qty: number;
  // so_detail_product_id: number;
  // so_detail_product_code: string;
  // so_detail_product_name: string;
  // so_detail_unit: string;
  // so_detail_qty: number;
}

export interface WipDetailsResponse {
  wip_id: number;
  wip_status: string;
  ws_number: string;
  ws_schedule_date_from?: string | null;
  ws_schedule_date_to?: string | null;
  so_order_date: string;
  so_delivery_date: string;
  so_customer_name: string;
  so_customer_po_number?: string | null;
  so_detail_product_id: number;
  so_detail_product_code: string;
  so_detail_product_name: string;
  so_detail_unit: string;
  so_detail_qty: number;
  wip_process_film_production_qty: number;
  wip_process_film_balance_qty: number;
  wip_process_print_production_qty: number;
  wip_process_print_balance_qty: number;
  wip_process_sealing_production_qty: number;
  wip_process_sealing_balance_qty: number;
  delivery_out_qty: number;
  delivery_balance_qty: number;
}

export interface WipQueryParams {
  date_type?:
    | "worksheet_schedule_from"
    | "worksheet_schedule_to"
    | "sales_order_delivery_date"
    | "sales_order_date";
  date_from?: string;
  date_to?: string;
  worksheet_number?: string;
  worksheet_so_customer_po_no?: string;
  worksheet_so_customer_name?: string;
  worksheet_so_product_code?: string;
  worksheet_so_product_name?: string;
  so_detail_unit_id?: number;
  status_id?: number;
  search?: string;
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}

export interface WipResponse {
  wip_id: number;
  wip_number: string;
  status_id: number;
  sales_order_id: number;
  so_customer_id: number;
  so_brand_id?: number | null;
  so_customer_po_number?: string | null;
  so_work_place_id: number;
  so_order_date: string;
  so_delivery_date: string;
  so_order_type_id: number;
  worksheet_id: number;
  worksheet_date: string;
  worksheet_schedule_from?: string | null;
  worksheet_schedule_to?: string | null;
  wip_details: WipDetailResponse[];
}

export interface WipDetailResponse {
  wip_detail_id: number;
  wip_id: number;
  so_detail_id: number;
  product_id: number;
  product_code: string;
  product_name: string;
  product_hs_code: string;
  unit_id: number;
  unit_name: string;
  plastic_type_id: number;
  plastic_type_name: string;
  so_detail_sort: number;
  so_detail_buyer_style: string;
  so_detail_print_info: string | null;
  so_detail_plastic: number;
  so_detail_thick: number;
  so_detail_width: number;
  so_detail_gusset: number;
  so_detail_length: number;
  so_detail_flap: number;
  so_detail_under_gusset: number;
  so_detail_seal_tape: boolean;
  so_detail_print: number;
  so_detail_con_kg: number;
  so_detail_price_basic: number;
  so_detail_price_tape: number;
  so_detail_price_print: number;
  so_detail_double_sheet: boolean;
  so_detail_additional_price: number;
  so_detail_total_con: number;
  so_detail_price_con_modal: number;
  so_detail_discount_amount: number;
  so_detail_discount_percent: number;
  so_detail_price_sales: number;
  so_detail_unit_price: number;
  so_detail_qty: number;
  so_detail_qty_actual: number;
  so_detail_total_price: number;
  so_detail_remark: string;
  so_detail_attachment: string;
  wip_process_sealing_qty?: number | null;
}
