export type Quotation = {
  quo_id: number;
  currency_id: number;
  // currency: {
  //   common_code_id: number
  //   common_category_id: number
  //   parent_id: number | null
  //   common_code_name: string
  //   common_code_sort: number
  //   common_code_desc: string | null
  //   common_code_string_value_1: string | null
  //   common_code_string_value_2: string | null
  //   common_code_string_value_3: string | null
  //   common_code_number_value_1: number | null
  //   common_code_number_value_2: number | null
  //   common_code_number_value_3: number | null
  //   is_common_code_active: boolean
  // }
  buyer_id: number;
  status_id: number;
  // buyer: {
  //   customer_id: number
  //   customer_type_id: number
  //   bank_id: number | null
  //   currency_id: number | null
  //   customer_name: string
  //   customer_company_name: string
  //   customer_address: string | null
  //   customer_city: string | null
  //   customer_phone: string | null
  //   customer_phone2: string | null
  //   customer_email: string | null
  //   customer_npwp: string | null
  //   customer_pic_name: string | null
  //   customer_pic_phone: string | null
  //   customer_pic_email: string | null
  //   customer_bank_no: string | null
  //   customer_bank_name: string | null
  //   customer_swift: string | null
  //   is_customer_active: boolean
  //   created_at: string
  //   updated_at: string
  // }
  brand_id: number;
  // brand: {
  //   customer_id: number
  //   customer_type_id: number
  //   bank_id: number | null
  //   currency_id: number | null
  //   customer_name: string
  //   customer_company_name: string
  //   customer_address: string | null
  //   customer_city: string | null
  //   customer_phone: string | null
  //   customer_phone2: string | null
  //   customer_email: string | null
  //   customer_npwp: string | null
  //   customer_pic_name: string | null
  //   customer_pic_phone: string | null
  //   customer_pic_email: string | null
  //   customer_bank_no: string | null
  //   customer_bank_name: string | null
  //   customer_swift: string | null
  //   is_customer_active: boolean
  //   created_at: string
  //   updated_at: string
  // }
  quo_no: string;
  quo_date: string;
  quo_expired: string;
  quo_exchange_rate: number;
  quo_buyer_style: string;
  quo_remarks: string;
  quo_markup_percent: number;
  quo_total_qty: number;
  quo_discount: number;
  quo_sub_total_price: number;
  quo_vat_percent: number;
  quo_vat_total: number;
  quo_total_price: number;
  vat_id: number;
  quo_status?: string;
  quotation_details: Array<{
    quo_detail_id: number;
    quo_id: number;
    product_id: number;
    unit_id: number;
    plastic_type_id: number;
    quo_detail_print_info: string | null;
    quo_detail_sort: number;
    quo_detail_buyer_style: string;
    quo_detail_plastic: number;
    quo_detail_thick: number;
    quo_detail_width: number;
    quo_detail_gusset: number;
    quo_detail_length: number;
    quo_detail_flap: number;
    quo_detail_under_gusset: number;
    quo_detail_seal_tape: boolean;
    quo_detail_print: number;
    quo_detail_con_kg: number;
    quo_detail_price_basic: number;
    quo_detail_price_tape: number;
    quo_detail_price_print: number;
    quo_detail_additional_price: number;
    quo_detail_price_con_modal: number;
    quo_detail_margin_percent: number;
    quo_detail_unit_price: number;
    quo_detail_discount_amount: number;
    quo_detail_discount_percent: number;
    quo_detail_price_sales: number;
    quo_detail_qty: number;
    quo_detail_total_price: number;
    quo_detail_remark: string | null;
    created_at?: string;
    updated_at?: string;
  }>;
  created_at: string;
  updated_at: string;
};

export type QuotationDetail = {
  quo_detail_id: number;
  quo_id: number;
  quo_detail_sort: number;
  quo_detail_buyer_style: string;
  product_id: number;
  unit_id: number;
  quo_detail_print_info: boolean;
  plastic_type_id: number;
  quo_detail_thick: number;
  quo_detail_width: number;
  quo_detail_gusset: number;
  quo_detail_length: number;
  quo_detail_flap: number;
  quo_detail_under_gusset: number;
  quo_detail_seal_tape: boolean;
  quo_detail_print: number;
  quo_detail_con_kg: number;
  quo_detail_price_basic: number;
  quo_detail_price_tape: number;
  quo_detail_price_print: number;
  quo_detail_price_con_modal: number;
  quo_detail_additional_price: number;
  quo_detail_margin_percent: number;
  quo_detail_price: number;
  quo_detail_discount_amount: number;
  quo_detail_discount_percent: number;
  quo_detail_sub_total: number;
  quo_detail_unit_price: number;
  quo_detail_qty: number;
  quo_detail_total: number;
  quo_detail_remark: string;
  created_at: string;
  updated_at: string;
};

export type Quotations = {
  status: string;
  status_code: number;
  message: string;
  data: Array<Quotation>;
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
};

export type PayloadDetail = {
  key?: string;
  quo_detail_id?: number | null;
  product_id: number;
  quo_detail_additional_price: number;
  quo_detail_buyer_style: string | null;
  quo_detail_discount_amount: number;
  quo_detail_discount_percent: number;
  quo_detail_flap: number;
  quo_detail_gusset: number;
  quo_detail_length: number;
  quo_detail_margin_percent: number;
  quo_detail_price: number;
  quo_detail_price_basic: number;
  quo_detail_price_print: number;
  quo_detail_price_unit: number;
  quo_detail_price_tape: number;
  quo_detail_print: number;
  quo_detail_print_info: string | null;
  quo_detail_qty: number;
  quo_detail_remark: string | null;
  quo_detail_sort: number;
  quo_detail_thick: number;
  quo_detail_under_gusset: number;
  quo_detail_width: number;
  product_name?: string | null;
  product_code?: string | null;
  product_unit?: string | null;
  product_plastic_type?: string | null;
  quo_detail_plastic: number;
  quo_detail_price_modal?: number;
  product_seal_tape?: boolean;
  product_sheet_double?: boolean;
  // quo_detail_plastic_mass: number
  quo_detail_unit_price: number;
  unit_id: number;
};

export type Payload = {
  brand_id: number | null;
  buyer_id: number | null;
  currency_id: number | null;
  quo_buyer_style: string | null;
  quo_date: string | null;
  quo_no: string | null;
  quo_exchange_rate: number | null;
  quo_expired: string | null;
  quo_remarks: string | null;
  quo_use_vat: boolean;
  vat_id: number | null;
  quo_markup_percent: number;
  quo_status?: string;
  status_id: number | null;
  quotation_details: Array<PayloadDetail>;
};

export type Params = {
  brand_id?: number | null;
  buyer_id?: number | null;
  currency_id?: number | null;
  limit?: number;
  page?: number;
  quo_date_from?: string | null;
  quo_date_to?: string | null;
  expired_from?: string | null;
  expired_to?: string | null;
  quo_no?: string | null;
  search?: string | null;
  sort_by?: string | null;
  sort_type?: string | null;
  vat_id?: number | null;
  date_type?: "quo_date" | "quo_expired" | null;
  status_id?: number | null;
  quo_detail_product_name?: string | null;
  quo_detail_product_code?: string | null;
  quo_detail_buyer_style?: string | null;
};

export type Widget = {
  status?: string;
  status_code?: number;
  message?: string;
  data: {
    total_quotation: number;
    total_price_quotation: number;
    total_in_progress: number;
    total_price_in_progress: number;
    total_approved: number;
    total_price_approved: number;
    total_on_hold: number;
    total_price_on_hold: number;
    total_cancelled: number;
    total_price_cancelled: number;
  };
};

export type AllQuotationDetail = {
  quo_id: number;
  quo_detail_id: number;
  quo_no: string;
  quo_status: string;
  quo_date: string;
  quo_expired: string;
  quo_exchange_rate: number;
  quo_currency_name: string;
  quo_detail_buyer_style: string;
  quo_detail_product_code: string;
  quo_detail_product_name: string;
  quo_detail_unit: string;
  quo_detail_print_info: string;
  // quo_detail_plastic_mass: number
  quo_detail_thick: number;
  quo_detail_width: number;
  quo_detail_gusset: number;
  quo_detail_length: number;
  quo_detail_flap: number;
  quo_detail_under_gusset: number;
  quo_detail_seal_tape: boolean;
  quo_detail_print: number;
  quo_detail_con_kg: number;
  quo_detail_price_basic: number;
  quo_detail_price_tape: number;
  quo_detail_price_print: number;
  quo_detail_additional_price: number;
  quo_detail_price_con_modal: number;
  quo_detail_margin_percent: number;
  quo_detail_unit_price: number;
  quo_detail_discount_amount: number;
  quo_detail_discount_percent: number;
  quo_detail_price_sales: number;
  quo_detail_qty: number;
  quo_detail_total_price: number;
  quo_detail_plastic: number;
};

export type PaginationMeta = {
  current_page: number;
  per_page: number;
  total: number;
  total_pages: number;
};

export type AllQuotationSummary = {
  quo_id: number;
  quo_detail_id: number;
  quo_no: string;
  quo_status: string;
  quo_date: string;
  quo_expired: string;
  quo_exchange_rate: number;
  quo_customer_name: string;
  quo_customer_brand: string;
  quo_currency: string;
  quo_detail_product_code: string;
  quo_detail_product_name: string;
  quo_detail_unit: string;
  quo_detail_price_sales: number;
  quo_detail_qty: number;
  quo_detail_total_price: number;
};
