export type MaterialRequestPayload = {
  req_material_date: string | null;
  req_material_due_date: string | null;
  req_material_no: string | null;
  req_material_remark: string | null;
  req_material_to: string | null;
  staff_id: number | null;
  work_place_id: number | null;
  req_material_detail: Array<MaterialRequestDetailPayload>;
};

export type MaterialRequestDetailPayload = {
  // sent
  req_material_detail_id: number | null;
  key: string;
  item_id: number | null;
  so_detail_id: number | null;
  req_material_detail_con_qty: number;
  req_material_detail_qty: number;
  req_material_detail_sort: number;
  req_material_detail_remarks: string | null;
  // not sent
  doc_ref_number: string | null;
  customer_name: string | null;
  item_code: string | null;
  item_name: string | null;
  item_unit: string | null;
  customer_po_no: string | null;
};

export type MaterialRequestParams = {
  date_from: string | null;
  date_to: string | null;
  date_type: string | null;
  limit: number;
  page: number;
  search: string | null;
  req_material_id: string | null;
  req_material_no: string | null;
  staff_id: number | null;
  req_material_to: string | null;
  status_id: number | null;
  work_place_id: number | null;
};

export type MaterialRequestAll = {
  req_material_date: string;
  req_material_due_date: string;
  req_material_status: string;
  req_material_id: number;
  req_material_no: string;
  req_material_remark: string;
  req_material_staff: string;
  req_material_to: string;
  req_approval: string;
};

export type MaterialRequestDetail = {
  req_material_id: number;
  req_material_status: string;
  req_material_no: string;
  req_material_date: string;
  req_material_work_place: string;
  req_material_due_date: string;
  req_material_staff?: string | null;
  req_material_to?: string | null;
  req_material_approval?: string | null;
  rm_detail_id: number;
  rm_detail_doc_reff_number?: string | null;
  rm_detail_customer_name?: string | null;
  rm_detail_customer_po_no?: string | null;
  rm_detail_product_id: number;
  rm_detail_product_name?: string | null;
  rm_detail_product_code?: string | null;
  rm_detail_product_unit?: string | null;
  rm_detail_item_id: number;
  rm_detail_item_code: string;
  rm_detail_item_name: string;
  rm_detail_item_desc?: string | null;
  rm_detail_item_unit: string;
  rm_detail_con_qty: number;
  rm_detail_qty: number;
  rm_detail_balance: number;
};

export type MaterialRequestWidget = {
  total_req_material: number;
  total_waiting: number;
  total_approved: number;
};

export type ReqMaterialResponse = {
  req_material_id: number;
  work_place_id: number;
  status_id: number;
  approval_id?: number | null;
  staff_id?: number | null;
  req_material_no: string;
  req_material_date: string;
  req_material_due_date: string;
  req_material_to?: string | null;
  req_material_remark?: string | null;
  req_material_details?: ReqMaterialDetailResponse[];
};

export type ReqMaterialDetailResponse = {
  req_material_detail_id: number;
  req_material_id: number;
  so_detail_id?: number | null;
  so_detail_customer_name?: string | null;
  so_detail_customer_po_number?: string | null;
  item_id: number;
  item_name: string;
  item_code: string;
  item_unit: string;
  req_material_detail_sort: number;
  req_material_detail_con_qty: number;
  req_material_detail_qty: number;
  req_material_detail_balance: number;
  req_material_detail_remarks?: string | null;
  req_material_reff_no?: string | null;
};
