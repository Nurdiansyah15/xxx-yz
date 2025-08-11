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
  po_id: number
  po_status: string | null
  po_reff_no: string | null
  po_no: string
  po_supplier: string
  po_work_place: string
  po_date: string
  po_delivery_date: string
  po_type: string | null
  po_qty: number
  po_currency: string
  po_exchange_rate: number
  is_po_use_vat: boolean
  po_sub_total_price: number
  po_vat_total: number
  po_total_price: number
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
  purchase_order_id: number
  currency_id: number
  currency: {
    common_code_id: number
    common_category_id: number
    common_category: {
      common_category_id: number
      common_category_code: string
      common_category_name: string
      is_common_category_active: boolean
    }
    parent_id: number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2: string | null
    common_code_string_value_3: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  supplier_id: number
  supplier: {
    customer_id: number
    customer_type_id: number
    customer_type: {
      common_code_id: number
      common_category_id: number
      common_category: {
        common_category_id: number
        common_category_code: string
        common_category_name: string
        is_common_category_active: boolean
      }
      parent_id: number | null
      common_code_name: string
      common_code_sort: string | null
      common_code_desc: string | null
      common_code_string_value_1: string | null
      common_code_string_value_2: string | null
      common_code_string_value_3: string | null
      common_code_number_value_1: string | null
      common_code_number_value_2: string | null
      common_code_number_value_3: string | null
      is_common_code_active: boolean
    }
    bank_id: number | null
    currency_id: number | null
    customer_name: string
    customer_company_name: string
    customer_address: string | null
    customer_city: string | null
    customer_phone: string | null
    customer_phone2: string | null
    customer_email: string | null
    customer_npwp: string | null
    customer_pic_name: string | null
    customer_pic_phone: string | null
    customer_pic_email: string | null
    customer_bank_no: string | null
    customer_bank_name: string | null
    customer_swift: string | null
    is_customer_active: boolean
    created_at: string
    updated_at: string
  }
  shipping_id: number
  shipping: {
    common_code_id: number
    common_category_id: number
    common_category: {
      common_category_id: number
      common_category_code: string
      common_category_name: string
      is_common_category_active: boolean
    }
    parent_id: number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2: string | null
    common_code_string_value_3: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  work_place_id: number
  work_place: {
    common_code_id: number
    common_category_id: number
    common_category: {
      common_category_id: number
      common_category_code: string
      common_category_name: string
      is_common_category_active: boolean
    }
    parent_id: number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2: string | null
    common_code_string_value_3: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  payment_term_id: number
  payment_term: {
    common_code_id: number
    common_category_id: number
    common_category: {
      common_category_id: number
      common_category_code: string
      common_category_name: string
      is_common_category_active: boolean
    }
    parent_id: number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2: string | null
    common_code_string_value_3: string | null
    common_code_number_value_1: string | null
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  type_id: number | null
  vat_id: number | null
  status_id: number | null
  pph_id: number
  pph: {
    common_code_id: number
    common_category_id: number
    common_category: {
      common_category_id: number
      common_category_code: string
      common_category_name: string
      is_common_category_active: boolean
    }
    parent_id: number | null
    common_code_name: string
    common_code_sort: number
    common_code_desc: string | null
    common_code_string_value_1: string | null
    common_code_string_value_2: string | null
    common_code_string_value_3: string | null
    common_code_number_value_1: number
    common_code_number_value_2: string | null
    common_code_number_value_3: string | null
    is_common_code_active: boolean
  }
  is_purchase_order_use_vat: boolean
  purchase_order_no: string
  purchase_order_date: string
  purchase_order_delivery_date: string
  purchase_order_exchange_rate: number
  purchase_order_total_qty: number
  purchase_order_discount: number
  purchase_order_vat_percent: number
  purchase_order_vat_total: number
  purchase_order_remarks: string | null
  purchase_order_pph_percent: number
  purchase_order_pph_total: number
  purchase_order_sub_total_price: number
  purchase_order_total_price: number
  purchase_order_details: Array<{
    po_detail_id: number
    purchase_order_id: number
    purchase_order: {
      purchase_order_id: number
      currency_id: number
      currency: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      supplier_id: number
      supplier: {
        customer_id: number
        customer_type_id: number
        customer_type: {
          common_code_id: number
          common_category_id: number
          common_category: {
            common_category_id: number
            common_category_code: string
            common_category_name: string
            is_common_category_active: boolean
          }
          parent_id: number | null
          common_code_name: string
          common_code_sort: string | null
          common_code_desc: string | null
          common_code_string_value_1: string | null
          common_code_string_value_2: string | null
          common_code_string_value_3: string | null
          common_code_number_value_1: string | null
          common_code_number_value_2: string | null
          common_code_number_value_3: string | null
          is_common_code_active: boolean
        }
        bank_id: number | null
        currency_id: number | null
        customer_name: string
        customer_company_name: string
        customer_address: string | null
        customer_city: string | null
        customer_phone: string | null
        customer_phone2: string | null
        customer_email: string | null
        customer_npwp: string | null
        customer_pic_name: string | null
        customer_pic_phone: string | null
        customer_pic_email: string | null
        customer_bank_no: string | null
        customer_bank_name: string | null
        customer_swift: string | null
        is_customer_active: boolean
        created_at: string
        updated_at: string
      }
      shipping_id: number
      shipping: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      work_place_id: number | null
      payment_term_id: number | null
      type_id: number | null
      vat_id: number | null
      status_id: number | null
      pph_id: number | null
      is_purchase_order_use_vat: boolean
      purchase_order_no: string
      purchase_order_date: string
      purchase_order_delivery_date: string
      purchase_order_exchange_rate: number
      purchase_order_total_qty: number
      purchase_order_discount: number
      purchase_order_vat_percent: number
      purchase_order_vat_total: number
      purchase_order_remarks: string | null
      purchase_order_pph_percent: number
      purchase_order_pph_total: number
      purchase_order_sub_total_price: number
      purchase_order_total_price: number
      created_at: string
      updated_at: string
    }
    req_id: number | null
    req_detail_id: number | null
    req_detail_sort: number
    product_id: number | null
    product_unit_id: number | null
    item_id: number
    item: {
      item_id: number
      category_id: number
      category: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      type_id: number
      group_id: number
      sub_group_id: number
      hs_code_id: number
      maker_id: number | null
      purchase_unit_id: number
      purchase_unit: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      inventory_unit_id: number
      inventory_unit: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      convert_unit_id: number | null
      currency_id: number
      currency: {
        common_code_id: number
        common_category_id: number
        common_category: {
          common_category_id: number
          common_category_code: string
          common_category_name: string
          is_common_category_active: boolean
        }
        parent_id: number | null
        common_code_name: string
        common_code_sort: string | null
        common_code_desc: string | null
        common_code_string_value_1: string | null
        common_code_string_value_2: string | null
        common_code_string_value_3: string | null
        common_code_number_value_1: string | null
        common_code_number_value_2: string | null
        common_code_number_value_3: string | null
        is_common_code_active: boolean
      }
      item_code: string
      item_name: string
      item_color: string
      item_description: string
      item_convert_qty: string | null
      item_price_buy: number
      item_price_sales: number
      is_item_active: boolean
      item_minimum: number
    }
    unit_id: number
    unit: {
      common_code_id: number
      common_category_id: number
      common_category: {
        common_category_id: number
        common_category_code: string
        common_category_name: string
        is_common_category_active: boolean
      }
      parent_id: number | null
      common_code_name: string
      common_code_sort: number
      common_code_desc: string | null
      common_code_string_value_1: string | null
      common_code_string_value_2: string | null
      common_code_string_value_3: string | null
      common_code_number_value_1: string | null
      common_code_number_value_2: string | null
      common_code_number_value_3: string | null
      is_common_code_active: boolean
    }
    po_detail_req_detail_qty: number
    po_detail_qty: number
    po_detail_price: number
    po_detail_total_price: number
    po_detail_remark: string | null
    created_at: string
    updated_at: string
  }>
  created_at: string | null
  updated_at: string | null
}
