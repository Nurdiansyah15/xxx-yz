export type Payload = {
  brand_id: number | null
  buyer_id: number | null
  currency_consumption_id: number | null
  currency_id: number | null
  order_type_id: number | null
  quo_id: number | null
  sales_order_attachment: string | null | File
  sales_order_customer_po_number: string | null
  sales_order_date: string | null
  sales_order_delivery_date: string | null
  sales_order_exchange_rate: number
  sales_order_remarks: string | null
  sales_order_ship_to: string | null
  is_sales_order_use_vat: boolean
  status_id: number | null
  vat_id: number | null
  pph_id: number | null
  work_place_id: number | null
  sales_order_details: Array<PayloadDetail>
}

export type PayloadDetail = {
  key?: string
  so_detail_id: number | null
  plastic_type_id: number
  product_id: number
  quo_detail_id: number | null
  so_detail_additional_price: number
  so_detail_discount_amount: number
  so_detail_discount_percent: number
  so_detail_flap: number
  so_detail_gusset: number
  so_detail_length: number
  so_detail_price: number
  so_detail_price_basic: number
  so_detail_price_print: number
  so_detail_price_tape: number
  so_detail_print: number
  so_detail_qty: number
  so_detail_remark: string | null
  so_detail_sort: number
  so_detail_thick: number
  so_detail_under_gusset: number
  so_detail_width: number
  unit_id: number
  product_plastic_type?: string
  product_plastic_type_price?: number
  product_unit?: string
  product_name?: string
  product_code?: string
  product_sheet_double?: boolean
  product_seal_tape?: boolean
  so_detail_buyer_style?: string | null
  so_detail_print_price?: number
  so_detail_tape?: number
  so_detail_attachment?: null | File
  so_detail_plastic_mass?: number
  so_detail_qty_actual?: number
  so_detail_unit_price?: number
  so_detail_margin?: number
  product_print_info?: string
}

export type Unit = 'kg' | 'pcs' | 'm' | 'cm' | 'roll' | 'meter'
