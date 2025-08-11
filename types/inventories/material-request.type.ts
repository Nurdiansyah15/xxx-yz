export type MaterialRequestPayload = {
  material_request_no: string | null
  material_request_date: string | null
  work_place_id: number | null
  material_request_to: string | null
  material_request_remarks: string | null
  staff_id: number | null
  material_request_to_id: number | null
  material_request_details: Array<MaterialRequestDetailPayload>
}

export type MaterialRequestDetailPayload = {
  key: string
  so_detail_id: number | null
  material_request_id: number | null
  material_request_detail_id: number | null
  item_id: number
  material_request_detail_consumption_qty: number
  material_request_detail_request_qty: number
  material_request_detail_remark: string | null
  item_name: string
  item_code: string
  item_unit: string
  customer_po_no: string | null
  customer_name: string | null
}
