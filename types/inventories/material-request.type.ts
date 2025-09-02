export type RequestMaterialPayload = {
  work_place_id: number;
  staff_id?: number | null;
  req_material_date: string; // YYYY-MM-DD
  req_material_due_date: string; // YYYY-MM-DD
  req_material_to?: string | null;
  req_material_remark?: string | null;
  additional_info: {
    req_material_no?: string | null;
  };
  req_material_detail: RequestMaterialPayloadDetail[];
};

export type RequestMaterialPayloadDetail = {
  key: string;
  req_material_detail_id?: number | null;
  sales_order_id?: number | null;
  so_detail_id?: number | null;
  product_id?: number | null;
  item_id: number;
  req_material_detail_sort: number;
  req_material_detail_con_qty: number;
  req_material_detail_qty: number;
  req_material_detail_remarks?: string | null;
  additional_info?: {
    so_number?: string | null;
    so_customer_po_no?: string | null;
    so_customer_name?: string | null;
    item_code?: string | null;
    item_name?: string | null;
    item_unit?: string | null;
    balance?: number | null;
  };
};

export type ReqMaterialQueryParams = {
  page?: number;
  limit?: number;
  search?: string | null;
  req_material_id?: number | null;
  req_material_no?: string | null;
  date_type?: "req_material_date" | "req_material_due_date" | null;
  date_from?: string | null; // format YYYY-MM-DD
  date_to?: string | null; // format YYYY-MM-DD
  work_place_id?: number | null;
  status_id?: number | null;
  staff_id?: number | null;
  req_material_to?: string | null;
};

export type AllReqMaterialsResponse = {
  req_material_id: number;
  req_material_status: string;
  req_material_no: string;
  req_material_date: string;
  req_material_work_place: string;
  req_material_due_date: string;
  req_material_staff: string | null;
  req_material_to: string | null;
  req_approval: string | null;
};

export type ReqMaterialDetailsResponse = {
  req_material_id: number;
  req_material_status: string;
  req_material_no: string;
  req_material_date: string;
  req_material_work_place: string;
  req_material_due_date: string;
  req_material_staff: string | null;
  req_material_to: string | null;
  req_material_approval: string | null;
  rm_detail_id: number;
  rm_detail_doc_reff_number: string | null;
  rm_detail_customer_name: string | null;
  rm_detail_customer_po_no: string | null;
  rm_detail_product_id: number | null;
  rm_detail_product_name: string | null;
  rm_detail_product_code: string | null;
  rm_detail_product_unit: string | null;
  rm_detail_item_id: number;
  rm_detail_item_code: string;
  rm_detail_item_name: string;
  rm_detail_item_desc: string | null;
  rm_detail_item_unit: string;
  rm_detail_con_qty: number;
  rm_detail_qty: number;
  rm_detail_balance: number;
};

export type ReqMaterialWidgetResponse = {
  total_req_material: number;
  total_waiting: number;
  total_approved: number;
};

export type ReqMaterialResponse = {
  req_material_id: number;
  work_place_id: number;
  status_id: number;
  approval_id: number | null;
  staff_id: number | null;
  req_material_no: string;
  req_material_date: string;
  req_material_due_date: string;
  req_material_to: string | null;
  req_material_remark: string | null;
  req_material_details?: ReqMaterialDetailResponse[];
};

export type ReqMaterialDetailResponse = {
  req_material_detail_id: number;
  req_material_id: number;
  sales_order_id: number | null;
  // sales_order_customer_name: string | null;
  // sales_order_customer_po_no: string | null;
  so_detail_id: number | null;
  product_id: number | null;
  item_id: number;
  // item_name: string;
  // item_code: string;
  // item_unit: string;
  req_material_detail_sort: number;
  req_material_detail_con_qty: number;
  req_material_detail_qty: number;
  req_material_detail_balance: number;
  req_material_detail_remarks: string | null;
  req_material_reff_no: string | null;
};
