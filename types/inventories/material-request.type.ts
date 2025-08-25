export type MaterialRequestPayload = {
  approval_id: number | null
  req_material_date: string | null
  req_material_due_date: string | null
  req_material_no: string | null
  req_material_remark: string | null
  req_material_staff: string | null
  req_material_to: string | null
  status_id: number | null
  work_place_id: number | null
    req_material_detail: Array<{
    item_id: number | null;
    product_id: number;
    req_material_detail_balance: number;
    req_material_detail_con_qty: number;
    req_material_detail_qty: number;
    req_material_detail_remarks: string | null;
    req_material_detail_sort: number;
    req_material_id: number | null;
    req_material_reff_no: string;
    sales_order_id: number;
    so_detail_id: number;
  }>;
}

// export type MaterialRequestDetailPayload = {
//   key: string
//   item_id: number | null
//   product_id: number | null
//   req_material_detail_balance?: number
//   req_material_detail_con_qty: number
//   req_material_detail_qty: number
//   req_material_detail_remarks: string | null
//   req_material_detail_sort: number
//   req_material_id?: number | null
//   req_material_reff_no: string | null
//   sales_order_id: number | null
//   so_detail_id: number | null
//   item_code: string | null
//   item_name: string | null
//   item_unit: string | null
//   customer_po_no: string | null
//   customer_name: string | null
//   req_material_detail_discount: number
// }
export type MaterialRequestDetailPayload = {
  item_id: number | null;
  product_id: number;
  req_material_detail_balance: number;
  req_material_detail_con_qty: number;
  req_material_detail_qty: number;
  req_material_detail_remarks: string | null;
  req_material_detail_sort: number;
  req_material_id: number | null;
  req_material_reff_no: string;
  sales_order_id: number;
  so_detail_id: number;
};

export type MaterialRequestParams = {
  date_form: string | null
  date_to: string | null
  date_type: string | null
  limit: number
  page: number
  search: string | null
  req_material_id: string | null
  req_material_no: string | null
  req_material_staff: number | null
  req_material_to: string | null
  status_id: number | null
  work_place_id: number | null
}

export type MaterialRequestAll = {
  req_material_date: string
  req_material_due_date: string
  req_material_id: number
  req_material_no: string
  req_material_remark: string
  req_material_staff: string
  req_material_to: string
}

export type MaterialRequestWidget = {
  total_request: number
  total_in_progress: number
  total_approved: number
  total_on_hold: number
  total_cancelled: number
  total_price_request: number
  total_price_in_progress: number
  total_price_approved: number
  total_price_on_hold: number
  total_price_cancelled: number
}

export type MaterialRequestDetail = {
  req_material_detail_balance: number
  req_material_detail_con_qty: number
  req_material_detail_qty: number
}


