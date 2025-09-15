export type PaginationRequestFormat = {
  page?: number;
  limit?: number;
  sort?: string;
};
export type InventoryOutQueryParams = PaginationRequestFormat & {
  search?: string | null;
  inv_out_id?: number | null;
  customer_id?: number | null;
  io_type_id?: number | null;
  date_type?:
    | "inv_out_date"
    | "inv_out_do_date"
    | "inv_out_invoice_date"
    | "inv_out_doc_date"
    | null;
  date_from?: string | null; // format: YYYY-MM-DD
  date_to?: string | null; // format: YYYY-MM-DD
  document_type_id?: number | null;
  destination_id?: number | null;
  warehouse_id?: number | null;
  work_place_id?: number | null;
  status_id?: number | null;
  currency_id?: number | null;
  inv_out_no?: string | null;
  inv_out_do_no?: string | null;
  inv_out_invoice_no?: string | null;
  inv_out_doc_no?: string | null;
  is_inv_out_use_vat?: boolean | null;
  inv_out_aju_no?: string | null;
  inv_out_exchange_rate?: number | null;
};

export type AllInventoryOutsResponse = {
  inv_out_id: number;
  inv_out_no: string;
  inv_out_customer_name: string;
  inv_out_warehouse_name: string;
  inv_out_work_place_name: string;
  inv_out_date: string;
  inv_out_io_type_name: string;
  inv_out_total_qty: number;
  inv_out_currency_name: string;
  inv_out_exchange_rate: number;
  is_inv_out_use_vat: boolean;
  inv_out_do_date?: string | null;
  inv_out_do_no?: string | null;
  inv_out_invoice_date?: string | null;
  inv_out_invoice_no?: string | null;
  inv_out_doc_date?: string | null;
  inv_out_doc_no?: string | null;
  inv_out_doc_type_name?: string | null;
  inv_out_aju_no?: string | null;
  inv_out_sub_total: number;
  inv_out_vat_total: number;
  inv_out_total: number;
};
export type InventoryOutResponse = {
  inv_out_id: number;
  io_type_id: number;
  currency_id: number;
  customer_id: number;
  work_place_id: number;
  warehouse_id: number;
  destination_id: number;
  document_type_id?: number | null;
  vat_id?: number | null;
  pph_id?: number | null;
  inv_out_no: string;
  inv_out_date: string;
  inv_out_do_date?: string | null;
  inv_out_do_no?: string | null;
  inv_out_invoice_date?: string | null;
  inv_out_invoice_no?: string | null;
  inv_out_aju_no?: string | null;
  inv_out_doc_date?: string | null;
  inv_out_doc_no?: string | null;
  inv_out_remark?: string | null;
  inv_out_total_qty: number;
  inv_out_sub_total: number;
  inv_out_disc_percent: number;
  inv_out_disc_amount: number;
  is_inv_out_use_vat: boolean;
  inv_out_exchange_rate: number;
  inv_out_vat_percent: number;
  inv_out_vat_total: number;
  inv_out_pph_percent: number;
  inv_out_pph_total: number;
  inv_out_total: number;
  inv_out_detail: InventoryOutDetailResponse[];
};

export type InventoryOutDetailResponse = {
  inv_out_detail_id: number;
  inv_out_id: number;
  inv_in_id?: number | null;
  inv_in_detail_id?: number | null;
  req_material_id?: number | null;
  req_material_detail_id?: number | null;
  sales_order_id?: number | null;
  so_detail_id?: number | null;
  product_id?: number | null;
  item_id: number;
  document_type_id?: number | null;
  inv_out_detail_sort: number;
  inv_out_detail_reff_qty?: number | null;
  inv_out_detail_qty: number;
  inv_out_detail_price: number;
  inv_out_detail_total: number;
  inv_out_detail_aju_no?: string | null;
  inv_out_detail_doc_date?: string | null;
  inv_out_detail_doc_no?: string | null;
  inv_out_detail_remark?: string | null;
};

export type InventoryOutDetailsResponse = {
  inv_out_id: number;
  inv_out_no: string;
  inv_out_customer_name: string;
  inv_out_warehouse_name: string;
  inv_out_work_place_name: string;
  inv_out_date: string;
  inv_out_io_type_name: string;
  inv_out_currency_name: string;
  inv_out_exchange_rate: number;
  is_inv_out_use_vat: boolean;
  inv_out_doc_date?: string | null;
  inv_out_doc_no?: string | null;
  inv_out_doc_type_name?: string | null;
  inv_out_aju_no?: string | null;
  inv_out_do_date?: string | null;
  inv_out_do_no?: string | null;
  inv_out_invoice_date?: string | null;
  inv_out_invoice_no?: string | null;
  inv_out_detail_id: number;
  inv_out_detail_item_code: string;
  inv_out_detail_item_name: string;
  inv_out_detail_item_desc?: string | null;
  inv_out_detail_item_maker?: string | null;
  inv_out_detail_unit_name: string;
  inv_out_detail_qty: number;
  inv_out_detail_doc_date?: string | null;
  inv_out_detail_doc_no?: string | null;
  inv_out_detail_doc_type_name?: string | null;
  inv_out_detail_aju_no?: string | null;
  inv_out_detail_price: number;
  inv_out_detail_total: number;
};

export type InventoryOutPayload = {
  inv_out_no: string;
  inv_out_date: string; // helpers.StringDate -> string format YYYY-MM-DD
  io_type_id: number | null;
  currency_id: number | null;
  customer_id: number | null;
  work_place_id: number | null;
  warehouse_id: number | null;
  destination_id: number | null;
  document_type_id?: number| null;
  inv_out_exchange_rate: number;
  is_inv_out_use_vat: boolean;
  inv_out_do_date?: string | null;
  inv_out_do_no?: string | null;
  inv_out_invoice_date?: string | null;
  inv_out_invoice_no?: string | null;
  inv_out_aju_no?: string | null;
  inv_out_doc_date?: string | null;
  inv_out_doc_no?: string | null;
  inv_out_remark?: string | null;
  inv_out_disc_percent: number;
  inv_out_disc_amount: number;
  inv_out_detail: InventoryOutDetailPayload[];
};

export type InventoryOutDetailPayload = {
  key?: string;
  inv_in_id?: number | null;
  inv_in_detail_id?: number | null;
  req_material_id?: number | null;
  req_material_detail_id?: number | null;
  sales_order_id?: number | null;
  so_detail_id?: number | null;
  product_id?: number | null;
  item_id: number;
  document_type_id?: number | null;
  inv_out_detail_sort: number;
  inv_out_detail_qty: number;
  inv_out_detail_price: number;
  inv_out_detail_aju_no?: string | null;
  inv_out_detail_doc_date?: string | null;
  inv_out_detail_doc_no?: string | null;
  inv_out_detail_remark?: string | null;
  static_payload?: StaticPayload;
};

export type StaticPayload = {
  so_customer_po_no?: string | null;
  so_customer_name?: string | null;
  reference_qty?: number | null;
  product_name?: string;
  product_code?: string;
  product_unit?: string;
  item_name?: string;
  item_code?: string;
  item_unit?: string;
  item_description?: string;
  hs_code?: string | null;
  refference_no?: string | null;
};
