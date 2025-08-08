export type PurchaseOrderPayload = {
  currency_id: number | null
  is_purchase_order_use_vat: boolean
  payment_term_id: number | null
  pph_id: number | null
  purchase_order_date: string | null
  purchase_order_delivery_date: string | null
  purchase_order_details: Array<PurchaseOrderDetailPayload>
  purchase_order_exchange_rate: number
  purchase_order_remarks: string | null
  shipping_id: number | null
  status_id: number | null
  supplier_id: number | null
  type_id: number | null
  vat_id: number | null
  work_place_id: number | null
  purchase_order_exchange_rate_id: number | null
  purchase_order_no: string | null
}

export type PurchaseOrderDetailPayload = {
  key: string
  item_id: number
  po_detail_price: number
  po_detail_qty: number
  po_detail_remark: string | null
  po_detail_req_detail_qty: number
  product_id: number | null
  product_unit_id: number | null
  req_detail_id: number | null
  req_detail_sort: number | null
  req_id: number | null
  unit_id: number | null
  customer_po_no: string | null
  material_name: string
  material_code: string
  material_unit: string
  po_detail_discount: number
  po_detail_discount_percent: number
  po_detail_discount_nominal: number
  ref_no: string | null
}

export type PurchaseOrderAll = {
  purchase_order_id: number
  purchase_order_status: string
  purchase_order_no: string
  purchase_order_date: string
  purchase_order_due_date: string
  purchase_order_work_place: string
  purchase_order_staff: string
  purchase_order_to: string
  purchase_order_approval: string | null
  purchase_order_remarks: string
}

export type PurchaseOrderParams = {
  work_place_id: number | null
  req_date_to: string | null
  req_date_from: string | null
  search: string | null
  req_no: string | null
  req_to: string | null
  staff_id: number | null
  status_id: number | null
  current_page: number
  per_page: number
}

export type PurchaseOrderWidget = {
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

export type PurchaseOrderDetail = {
  req_id: number
}
