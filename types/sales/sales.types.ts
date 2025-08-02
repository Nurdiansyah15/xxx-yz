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
  so_detail_print_info: string | null
  so_detail_qty: number
  so_detail_remark: string | null
  so_detail_sort: number
  so_detail_thick: number
  so_detail_under_gusset: number
  so_detail_width: number
  unit_id: number
  product_plastic_type?: string | null | number
  so_detail_plastic: number
  product_unit?: string
  product_name?: string
  product_code?: string
  product_sheet_double?: boolean
  product_seal_tape?: boolean
  so_detail_buyer_style?: string | null
  so_detail_print_price?: number
  so_detail_tape?: number
  so_detail_attachment?: null | File
  so_detail_attach_file_name?: string | null
  so_detail_plastic_mass?: number
  so_detail_qty_actual: number
  so_detail_unit_price: number
  so_detail_margin?: number
  product_print_info?: string
}

export type Unit = 'kg' | 'pcs' | 'm' | 'cm' | 'roll' | 'meter'

export type SalesOrders = {
  status: string
  status_code: number
  message: string
  data: Array<{
    so_id: number
    so_status: string
    so_number: string
    so_customer_name: string
    so_brand_name: string
    so_customer_po_number: string
    so_work_place: string
    so_order_type: string
    so_order_date: string
    so_delivery_date: string
    so_total_qty: number
    so_currency: string
    so_exchange_rate: number
    so_total_price: number
  }>
  meta: {
    current_page: number
    per_page: number
    total: number
    total_pages: number
  }
}

export type SalesOrder = {
  sales_order_id: number
  quo_id: number | null
  buyer_id: number
  vat_id: number
  quo_detail_id?: number | null
  buyer: {
    customer_id?: number
    customer_type_id?: number
    bank_id?: number | null
    currency_id?: number | null
    customer_name: string
    customer_company_name?: string
    customer_address?: string | null
    customer_city?: string | null
    customer_phone?: string | null
    customer_phone2?: string | null
    customer_email?: string | null
    customer_npwp?: string | null
    customer_pic_name?: string | null
    customer_pic_phone?: string | null
    customer_pic_email?: string | null
    customer_bank_no?: string | null
    customer_bank_name?: string | null
    customer_swift?: string | null
    is_customer_active?: boolean
    created_at?: string
    updated_at?: string
  }
  brand_id: number
  brand: {
    customer_id?: number
    customer_type_id?: number
    bank_id?: number | null
    currency_id?: number | null
    customer_name: string
    customer_company_name?: string
    customer_address?: string | null
    customer_city?: string | null
    customer_phone?: string | null
    customer_phone2?: string | null
    customer_email?: string | null
    customer_npwp?: string | null
    customer_pic_name?: string | null
    customer_pic_phone?: string | null
    customer_pic_email?: string | null
    customer_bank_no?: string | null
    customer_bank_name?: string | null
    customer_swift?: string | null
    is_customer_active?: boolean
    created_at?: string
    updated_at?: string
  }
  currency_consumption_id: number
  currency_consumption: {
    common_code_id: number
    common_category_id?: number
    parent_id?: number | null
    common_code_name: string
    common_code_sort?: number
    common_code_desc?: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2?: string | null
    common_code_string_value_3?: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2?: string | null
    common_code_number_value_3?: string | null
    is_common_code_active?: boolean
  }
  currency_id: number
  currency: {
    common_code_id: number
    common_category_id?: number
    parent_id?: number | null
    common_code_name: string
    common_code_sort?: number
    common_code_desc?: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2?: string | null
    common_code_string_value_3?: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2?: string | null
    common_code_number_value_3?: string | null
    is_common_code_active?: boolean
  }
  work_place_id: number
  work_place: {
    common_code_id: number
    common_category_id?: number
    parent_id?: number | null
    common_code_name: string
    common_code_sort?: number
    common_code_desc?: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2?: string | null
    common_code_string_value_3?: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2?: string | null
    common_code_number_value_3?: string | null
    is_common_code_active?: boolean
  }
  order_type_id?: number
  order_type?: {
    common_code_id: number
    common_category_id?: number
    parent_id?: number | null
    common_code_name: string
    common_code_sort?: number
    common_code_desc?: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2?: string | null
    common_code_string_value_3?: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2?: string | null
    common_code_number_value_3?: string | null
    is_common_code_active?: boolean
  }
  pph_id?: number
  bom_type_id?: number
  status_id?: number
  status?: {
    common_code_id: number
    common_category_id?: number
    parent_id?: number | null
    common_code_name: string
    common_code_sort?: number
    common_code_desc?: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2?: string | null
    common_code_string_value_3?: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2?: string | null
    common_code_number_value_3?: string | null
    is_common_code_active?: boolean
  }
  is_sales_order_use_vat: boolean
  sales_order_number: string
  sales_order_date: string
  sales_order_delivery_date: string
  sales_order_exchange_rate: number
  sales_order_customer_po_number: string
  sales_order_ship_to: string
  sales_order_total_qty: number
  sales_order_sub_total_price: number
  sales_order_discount: number
  sales_order_vat_percent: number
  sales_order_vat_total: number
  sales_order_pph_percent: number
  sales_order_pph_total: number
  sales_order_total_price: number
  sales_order_remarks?: string
  sales_order_details: Array<{
    so_detail_id: number
    quo_detail_id: number | null
    sales_order_id: number
    product_id: number
    unit_id: number
    plastic_type_id: number
    so_detail_sort: number
    so_detail_buyer_style: string
    so_detail_print_info: string | null
    so_detail_plastic_mass: number
    so_detail_thick: number
    so_detail_width: number
    so_detail_gusset: number
    so_detail_length: number
    so_detail_flap: number
    so_detail_under_gusset: number
    so_detail_seal_tape: boolean
    so_detail_print: number
    so_detail_con_kg: number
    so_detail_price_basic: number
    so_detail_price_tape: number
    so_detail_price_print: number
    so_detail_additional_price: number
    so_detail_total_con: number
    so_detail_price_con_modal: number
    so_detail_discount_amount: number
    so_detail_discount_percent: number
    so_detail_price_sales: number
    so_detail_unit_price: number
    so_detail_qty: number
    so_detail_qty_actual: number
    so_detail_total_price: number
    so_detail_remark: string
    so_detail_attachment: string
    created_at?: string
    updated_at?: string
  }>
  created_at: string
  updated_at: string
}

export type Params = {
  buyer_id: number | null
  brand_id: number | null
  order_type_id: number | null
  currency_id: number | null
  work_place_id: number | null
  status: string | null
  sales_order_date_from: string | null
  sales_order_date_to: string | null
  sales_order_delivery_date_from: string | null
  sales_order_delivery_date_to: string | null
  sales_order_number: string | null
  sales_order_customer_po_number: string | null
  page: number
  limit: number
  search: string | null
  status_id: number | null
  date_type: string | null
}

export type Widget = {
  total_sales_order: number
  total_in_progress: number
  total_approved: number
  total_on_hold: number
  total_cancelled: number
  total_price_sales_order: number
  total_price_in_progress: number
  total_price_approved: number
  total_price_on_hold: number
  total_price_cancelled: number
}
