export type PurchaseRequestPayload = {
  work_place_id: number;
  staff_id: number;
  req_due_date: string;
  req_date: string;
  req_to?: string | null;
  req_remarks?: string | null;
  request_details: Array<PurchaseRequestDetailPayload>;
};

export type PurchaseRequestDetailPayload = {
  so_id?: number | null;
  so_detail_id?: number | null;
  product_id?: number | null;
  item_id: number;
  source_type_id: number;
  reff_no: string | null;
  customer_po_no: string | null;
  material_name: string;
  material_code: string;
  material_unit: string | null;
  req_detail_qty_reff: number;
  source_type: string | null;
  req_detail_qty: number;
  req_detail_note: string | null;
  req_id?: number | null;
};

export type PurchaseRequestAll = {
  req_id: number;
  req_status: string;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_work_place: string;
  req_staff: string;
  req_to?: string | null;
  req_approval?: string | null;
};

export type PurchaseRequestAllDetail = {
  req_id: number;
  req_status: string;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_work_place: string;
  req_approval?: string | null;
  req_detail_id: number;
  req_detail_customer_po_number?: string | null;
  req_detail_product_code?: string | null;
  req_detail_product_name?: string | null;
  req_detail_product_unit?: string | null;
  req_detail_item_code: string;
  req_detail_item_name: string;
  req_detail_item_desc?: string | null;
  req_detail_item_unit: string;
  req_detail_item_maker?: string | null;
  req_detail_qty: number;
  req_detail_balance_qty: number;
};

export type PurchaseRequestDetail = {
  req_detail_id: number;
  req_id: number;
  source_type_id: number;
  source_type: string;
  so_id: number | null;
  so_customer_po_no: string | null;
  so_number: string | null;
  so_detail_id: number | null;
  so_product_id: number | null;
  so_product_name: string | null;
  so_product_code: string | null;
  so_product_unit: string | null;
  item_id: number;
  item_name: string;
  item_code: string;
  item_description: string | null;
  item_unit: string | null;
  req_detail_qty_reff: number;
  req_detail_qty: number;
  req_detail_note: string | null;
};

export type PurchaseRequestData = {
  req_id: number;
  work_place_id: number;
  staff_id: number;
  status_id: number;
  approval_id: number | null;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_to: string | null;
  req_remarks: string | null;
  request_details: PurchaseRequestDetail[];
};

export type PurchaseRequestParams = {
  work_place_id?: number | null;
  date_to?: string | null;
  date_from?: string | null;
  search?: string | null;
  req_no?: string | null;
  req_to?: string | null;
  staff_id?: number | null;
  status_id?: number | null;
  page?: number;
  limit?: number;
  date_type?: "req_date" | "req_due_date" | null;
};

export type PurchaseRequestWidget = {
  total_request: number;
  total_in_progress: number;
  total_approved: number;
  total_on_hold: number;
  total_cancelled: number;
  total_price_request: number;
  total_price_in_progress: number;
  total_price_approved: number;
  total_price_on_hold: number;
  total_price_cancelled: number;
  total_waiting: number;
  total_expired: number;
};
