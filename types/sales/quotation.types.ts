export type Quotation = {
  quo_id: number
  quo_no: string
  quo_date: string
  quo_expired: string
  currency_id: number
  quo_rate: number
  buyer_id: number
  buyer: {
    customer_id: number
    customer_type_id: number
    customer_name: string
    customer_company_name: string
    customer_address: string
    customer_city: string
    customer_phone: string
    customer_phone2: string
    customer_email: string
    customer_npwp: string
    customer_pic_name: string
    customer_pic_phone: string
    customer_pic_email: string
    is_customer_active: boolean
    bank_id: number
    customer_bank_no: string
    customer_bank_name: string
    currency_id: number
    customer_swift: string
    created_at: string
    updated_at: string
  }
  brand_id: number
  brand: {
    customer_id: number
    customer_type_id: number
    customer_name: string
    customer_company_name: string
    customer_address: string
    customer_city: string
    customer_phone: string
    customer_phone2: string
    customer_email: string
    customer_npwp: string
    customer_pic_name: string
    customer_pic_phone: string
    customer_pic_email: string
    is_customer_active: boolean
    bank_id: number
    customer_bank_no: string
    customer_bank_name: string
    currency_id: number
    customer_swift: string
    created_at: string
    updated_at: string
  }
  quo_buyer_style: string
  quo_markup_percent: number
  quo_qty: number
  quo_total: number
  quo_discount: number
  vat_id: number
  vat: {
    common_code_id: number
    common_category_id: number
    parent_id: string | number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2: string | number | null
    common_code_string_value_3: string | number | null
    common_code_number_value_1: number
    common_code_number_value_2: number
    common_code_number_value_3: number
    is_common_code_active: boolean
  }
  quo_vat: number
  quo_vat_total: number
  quo_grand_total: number
  quo_remarks: string
  quotation_details: Array<QuotationDetail>
  created_at: string
  updated_at: string
}

export type QuotationDetail = {
  quo_detail_id: number
  quo_id: number
  quo_detail_sort: number
  quo_detail_buyer_style: string
  product_id: number
  unit_id: number
  quo_detail_print_info: boolean
  plastic_type_id: number
  quo_detail_thick: number
  quo_detail_width: number
  quo_detail_gusset: number
  quo_detail_length: number
  quo_detail_flap: number
  quo_detail_under_gusset: number
  quo_detail_seal_tape: boolean
  quo_detail_print: number
  quo_detail_con_kg: number
  quo_detail_price_basic: number
  quo_detail_price_tape: number
  quo_detail_price_print: number
  quo_detail_price_con_modal: number
  quo_detail_additional_price: number
  quo_detail_margin_percent: number
  quo_detail_price: number
  quo_detail_discount_amount: number
  quo_detail_discount_percent: number
  quo_detail_sub_total: number
  quo_detail_qty: number
  quo_detail_total: number
  quo_detail_remark: string
  created_at: string
  updated_at: string
}

export type Quotations = {
  status: string
  status_code: number
  message: string
  data: Array<Quotation>
  meta: {
    current_page: number
    per_page: number
    total: number
    total_pages: number
  }
}

export type PayloadDetail = {
  key?: string
  quo_detail_id?: number | null
  product_id: number
  quo_detail_additional_price: number
  quo_detail_buyer_style: string | null
  quo_detail_discount_amount: number
  quo_detail_discount_percent: number
  quo_detail_flap: number
  quo_detail_gusset: number
  quo_detail_length: number
  quo_detail_margin_percent: number
  quo_detail_price: number
  quo_detail_price_basic: number
  quo_detail_price_print: number
  quo_detail_price_unit: number
  quo_detail_price_tape: number
  quo_detail_print: number
  quo_detail_qty: number
  quo_detail_remark: string | null
  quo_detail_sort: number
  quo_detail_thick: number
  quo_detail_under_gusset: number
  quo_detail_width: number
  product_name?: string | null
  product_code?: string | null
  product_unit?: string | null
  product_plastic_type?: string | null
  product_plastic_type_price?: number | null
  quo_detail_price_modal?: number
  product_seal_tape?: boolean
  product_sheet_double?: boolean
}

export type Payload = {
  quo_no: string | null
  brand_id: number | null
  buyer_id: number | null
  currency_id: number | null
  quo_buyer_style: string | null
  quo_date: string | null
  quo_expired: string | null
  quo_markup_percent: number
  quo_rate: number | null
  quo_remarks: string | null
  quotation_details: Array<PayloadDetail>
  quo_use_vat: boolean
  vat_id: number | null
}

export type Params = {
  brand_id: number | null
  buyer_id: number | null
  currency_id: number | null
  limit: number
  page: number
  start_date: string | null
  end_date: string | null
  expired_from: string | null
  expired_to: string | null
  quo_no: string | null
  search: string | null
  sort_by: string | null
  sort_type: string | null
  vat_id: number | null
}
