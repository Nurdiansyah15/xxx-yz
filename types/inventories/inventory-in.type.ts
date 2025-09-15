// Pagination bisa kamu sesuaikan
export type PaginationRequestFormat = {
  page?: number;
  limit?: number;
  sort?: string;
};

export type InventoryInQueryParams = PaginationRequestFormat & {
  search?: string;
  inv_in_id?: number;
  inv_in_no?: string;
  inv_in_do_no?: string;
  inv_in_invoice_no?: string;
  inv_in_aju_no?: string;
  inv_in_doc_no?: string;
  inv_in_exchange_rate?: number;
  document_type_id?: number;
  destination_id?: number;
  warehouse_id?: number;
  work_place_id?: number;
  supplier_id?: number;
  currency_id?: number;
  io_type_id?: number;
  status_id?: number;
  date_type?:
    | "inv_in_date"
    | "inv_in_do_date"
    | "inv_in_invoice_date"
    | "inv_in_doc_date";
  date_from?: string; // format: YYYY-MM-DD
  date_to?: string; // format: YYYY-MM-DD
};

export type AllInventoryInsResponse = {
  inv_in_id: number;
  inv_in_no: string;
  inv_in_supplier_name: string;
  inv_in_warehouse_name: string;
  inv_in_work_place_name: string;
  inv_in_date: string;
  inv_in_io_type_name: string;
  inv_in_total_qty: number;
  inv_in_currency_name: string;
  inv_in_exchange_rate: number;
  is_inv_in_use_vat: boolean;
  inv_in_do_date?: string | null;
  inv_in_do_no?: string | null;
  inv_in_invoice_date?: string | null;
  inv_in_invoice_no?: string | null;
  inv_in_aju_no?: string | null;
  inv_in_doc_date?: string | null;
  inv_in_doc_type_name?: string | null;
  inv_in_doc_no?: string | null;
  inv_in_sub_total: number;
  inv_in_vat_total: number;
  inv_in_total: number;
};

export type InventoryInResponse = {
  inv_in_id: number;
  inv_in_no: string;
  inv_in_date: string;
  io_type_id: number;
  currency_id: number;
  supplier_id: number;
  work_place_id: number;
  warehouse_id: number;
  destination_id: number;
  document_type_id?: number;
  pph_id?: number;
  status_id: number;
  is_inv_in_use_vat: boolean;
  inv_in_exchange_rate: number;
  inv_in_do_date?: string;
  inv_in_do_no?: string;
  inv_in_invoice_date?: string;
  inv_in_invoice_no?: string;
  inv_in_aju_no?: string;
  inv_in_doc_date?: string;
  inv_in_doc_no?: string;
  inv_in_remark?: string;
  inv_in_total_qty: number;
  inv_in_sub_total: number;
  inv_in_disc_percent: number;
  inv_in_disc_amount: number;
  inv_in_vat_percent: number;
  inv_in_vat_total: number;
  inv_in_pph_percent: number;
  inv_in_pph_total: number;
  inv_in_total: number;
  inv_in_detail: InventoryInDetailResponse[];
};

export type InventoryInDetailResponse = {
  inv_in_detail_id: number;
  inv_in_id: number;
  purchase_order_id?: number;
  po_number?: string;
  po_detail_id?: number;
  po_detail_qty?: number;
  sales_order_id?: number;
  so_customer_po_number?: string;
  so_detail_id?: number;
  product_id?: number;
  product_code?: string;
  product_name?: string;
  product_unit?: string;
  item_id: number;
  item_code: string;
  item_name: string;
  item_unit: string;
  item_description?: string;
  document_type_id?: number;
  inv_in_detail_aju_no?: string;
  inv_in_detail_doc_date?: string;
  inv_in_detail_doc_no?: string;
  inv_in_detail_sort: number;
  inv_in_detail_weight: number;
  inv_in_detail_package: number;
  inv_in_detail_reff_qty?: number;
  inv_in_detail_qty: number;
  inv_in_detail_balance_qty: number;
  inv_in_detail_price: number;
  inv_in_detail_total: number;
  inv_in_detail_remark?: string;
};

export type InventoryInDetailsResponse = {
  inv_in_id: number;
  inv_in_no: string;
  inv_in_supplier_name: string;
  inv_in_warehouse_name: string;
  inv_in_work_place_name: string;
  inv_in_date: string;
  inv_in_io_type_name: string;
  inv_in_total_qty: number;
  inv_in_currency_name: string;
  inv_in_exchange_rate: number;
  is_inv_in_use_vat: boolean;
  inv_in_do_date?: string | null;
  inv_in_do_no?: string | null;
  inv_in_invoice_date?: string | null;
  inv_in_invoice_no?: string | null;
  inv_in_aju_no?: string | null;
  inv_in_doc_date?: string | null;
  inv_in_doc_type_name?: string | null;
  inv_in_doc_no?: string | null;
  inv_in_sub_total: number;
  inv_in_vat_total: number;
  inv_in_total: number;
  inv_in_detail_id: number;
  inv_in_detail_item_code: string;
  inv_in_detail_item_name: string;
  inv_in_detail_item_desc?: string | null;
  inv_in_detail_item_maker?: string | null;
  inv_in_detail_unit: string;
  inv_in_detail_weight: number;
  inv_in_detail_package: number;
  inv_in_detail_reff_qty?: number | null;
  inv_in_detail_qty: number;
  inv_in_detail_balance: number;
  inv_in_detail_price: number;
};

export type InventoryInPayload = {
  inv_in_date: string;
  inv_in_no: string;
  io_type_id: number;
  currency_id: number;
  supplier_id: number;
  work_place_id: number;
  warehouse_id: number;
  destination_id: number;
  document_type_id?: number;
  pph_id?: number;
  status_id: number;
  is_inv_in_use_vat: boolean;
  inv_in_exchange_rate: number;
  inv_in_do_date?: string;
  inv_in_do_no?: string;
  inv_in_invoice_date?: string;
  inv_in_invoice_no?: string;
  inv_in_aju_no?: string;
  inv_in_doc_date?: string;
  inv_in_doc_no?: string;
  inv_in_remark?: string;
  inv_in_disc_percent: number;
  inv_in_disc_amount: number;
  inv_in_detail: InventoryInDetailPayload[];
};

export type InventoryInDetailPayload = {
  key?: string;
  inv_in_detail_id?: number;
  purchase_order_id?: number;
  po_detail_id?: number | null;
  sales_order_id?: number;
  so_detail_id?: number | null;
  product_id?: number | null;
  item_id: number;
  document_type_id?: number;
  inv_in_detail_aju_no?: string;
  inv_in_detail_doc_date?: string;
  inv_in_detail_doc_no?: string;
  inv_in_detail_sort: number;
  inv_in_detail_weight: number;
  inv_in_detail_package: number;
  inv_in_detail_qty: number;
  inv_in_detail_price: number;
  inv_in_detail_remark?: string | null;
  static_payload?: StaticPayload;
};

export type StaticPayload = {
  po_number?: string;
  so_customer_po_no?: string;
  po_detail_qty?: number;
  product_name?: string;
  product_code?: string;
  product_unit?: string;
  item_name?: string;
  item_code?: string;
  item_unit?: string;
  item_description?: string;
};
