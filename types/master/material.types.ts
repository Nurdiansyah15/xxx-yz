export type MaterialPayload = {
  category_id: number | null
  color_id: number | null
  convert_unit_id: number | null
  currency_id: number | null
  group_id: number | null
  hs_code_id: number | null
  inventory_unit_id: number | null
  is_item_active: boolean
  item_code: string
  item_convert_qty: number
  item_description: string
  item_minimum: number
  item_name: string
  item_price_buy: number
  item_price_sales: number
  maker_id: number | null
  purchase_unit_id: number | null
  sub_group_id: number | null
  type_id: number | null
  item_color: string | null
}

export type Materials = {
  status?: string
  status_code?: number
  message?: string
  data: Array<Material>
  meta: {
    current_page: number
    per_page: number
    total: number
    total_pages: number
  }
}

export type Material = {
  item_id: number
  category_id: number
  item_category: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort: string | null
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2: string
    common_code_string_value_3: string
    common_code_number_value_1: string | null
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  type_id: number
  item_type: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  group_id: number
  item_group: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  sub_group_id: number
  item_sub_group: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  hs_code_id: number
  item_code: string
  item_name: string
  item_description: string
  color_id: number
  item_color: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  inventory_unit: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  maker_id: number
  item_maker: {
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
  purchase_unit_id: number
  item_purchase_unit: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  inventory_unit_id: number
  item_inventory_unit: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  convert_unit_id: number
  item_convert_unit: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  item_convert_qty: number
  currency_id: number
  item_currency: {
    common_code_id: number
    common_category_id: number
    common_code_name: string
    common_code_sort?: number
    common_code_desc: string
    common_code_string_value_1: string
    common_code_string_value_2?: string
    common_code_string_value_3?: string
    common_code_number_value_1?: number
    common_code_number_value_2?: number
    common_code_number_value_3?: number
    is_common_code_active: boolean
  }
  item_price_buy: number
  item_price_sales: number
  is_item_active: boolean
  item_minimum: number
  created_at: string
  updated_at: string
}

export type MaterialParam = {
  category_id: number | null
  color_id: number | null
  convert_unit_id: number | null
  currency_id: number | null
  group_id: number | null
  hs_code_id: number | null
  inventory_unit_id: number | null
  item_code: string
  item_convert_qty: number | null
  item_description: string
  item_minimum: number | null
  item_name: string
  item_price_buy: number | null
  item_price_sales: number | null
  maker_id: number | null
  purchase_unit_id: number | null
  sub_group_id: number | null
  type_id: number | null
  search: string
  page: number
  limit: number
}
