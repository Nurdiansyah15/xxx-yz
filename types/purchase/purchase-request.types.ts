export type PurchaseRequestPayload = {
  req_date: string | null;
  req_due_date: string | null;
  req_no: string | null;
  req_remarks: string | null;
  req_to: string | null;
  request_details: Array<PurchaseRequestDetailPayload>;
  staff_id: number | null;
  work_place_id: number | null;
  status_id: number | null;
  source_type_id: number | null;
  req_customer_po_no: string | null;
};

export type PurchaseRequestDetailPayload = {
  req_detail_id: number | null;
  key: string;
  item_id: number;
  req_detail_note: string | null;
  req_detail_qty: number;
  req_detail_qty_reff: number;
  sales_order_id: number | null;
  so_detail_id: number | null;
  source_type_id: number | null;
  unit_id: number | null;
  material_name: string;
  material_code: string;
  material_unit: string;
  customer_po_no: string | null;
};

export type PurchaseRequestAll = {
  req_id: number;
  req_status: string;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_work_place: string;
  req_staff: string;
  req_to: string;
  req_approval: string | null;
  req_remarks: string;
};

export type PurchaseRequestAllDetail = {
  req_id: number;
  req_status: string;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_work_place: string;
  req_approval: string | null;
  req_detail_id: number;
  req_detail_product_code: string | null;
  req_detail_product_name: string | null;
  req_detail_customer_po_number: string | null;
  req_detail_unit: string;
  req_detail_item_code: string;
  req_detail_item_name: string;
  req_detail_item_desc: string;
  req_detail_item_unit: string;
  req_detail_item_maker: string | null;
  req_detail_qty: number;
  req_detail_balance_qty: number;
};

export type PurchaseRequestParams = {
  work_place_id: number | null;
  req_date_to: string | null;
  req_date_from: string | null;
  search: string | null;
  req_no: string | null;
  req_to: string | null;
  staff_id: number | null;
  status_id: number | null;
  current_page: number;
  per_page: number;
};

export type PurchaseRequestWidget = {
  total_request: number;
  total_in_progress: number;
  total_approved: number;
  total_on_hold: number;
  total_cancelled: number;
  total_price_request: number;
  total_price_in_progress: number;
  total_price_approved: number;
  total_price_on_hold: number;
  total_price_cancelled: number;
};

export type PurchaseRequestDetail = {
  req_id: number;
  work_place_id: number;
  work_place: {
    common_code_id: number;
    common_category_id: number;
    common_category: {
      common_category_id: number;
      common_category_code: string;
      common_category_name: string;
      is_common_category_active: boolean;
    };
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number;
    common_code_desc: string | null;
    common_code_string_value_1: string | null;
    common_code_string_value_2: string | null;
    common_code_string_value_3: string | null;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: string | null;
    is_common_code_active: boolean;
  };
  staff_id: number;
  staff: {
    user_id: number;
    work_place_id: number;
    work_place: {
      common_code_id: number;
      common_category_id: number;
      common_category: {
        common_category_id: number;
        common_category_code: string;
        common_category_name: string;
        is_common_category_active: boolean;
      };
      parent_id: number | null;
      common_code_name: string;
      common_code_sort: string | null;
      common_code_desc: string | null;
      common_code_string_value_1: string | null;
      common_code_string_value_2: string | null;
      common_code_string_value_3: string | null;
      common_code_number_value_1: number | null;
      common_code_number_value_2: number | null;
      common_code_number_value_3: number | null;
      is_common_code_active: boolean;
    };
    role_id: number;
    role: {
      role_id: number;
      role_name: string;
      role_level: number;
      is_role_admin: boolean;
      is_role_active: boolean;
      created_at: string;
      updated_at: string;
    };
    user_name: string;
    user_email: string;
    is_user_active: boolean;
    user_photo: string | null;
    user_expired_date: string | null;
    created_at: string;
    updated_at: string;
  };
  status_id: number;
  status: {
    common_code_id: number;
    common_category_id: number;
    common_category: {
      common_category_id: number;
      common_category_code: string;
      common_category_name: string;
      is_common_category_active: boolean;
    };
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: string | null;
    common_code_desc: string | null;
    common_code_string_value_1: string | null;
    common_code_string_value_2: string | null;
    common_code_string_value_3: string | null;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: string | null;
    is_common_code_active: boolean;
  };
  approval_id: number | null;
  req_no: string;
  req_date: string;
  req_due_date: string;
  req_customer_po_number: string | null;
  req_to: string;
  req_remarks: string;
  request_details: Array<{
    req_detail_id: number;
    req_id: number;
    request: {
      req_id: number;
      work_place_id: number;
      work_place: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      staff_id: number;
      staff: {
        user_id: number;
        work_place_id: number;
        work_place: {
          common_code_id: number;
          common_category_id: number;
          common_category: {
            common_category_id: number;
            common_category_code: string;
            common_category_name: string;
            is_common_category_active: boolean;
          };
          parent_id: number | null;
          common_code_name: string;
          common_code_sort: string | null;
          common_code_desc: string | null;
          common_code_string_value_1: string | null;
          common_code_string_value_2: string | null;
          common_code_string_value_3: string | null;
          common_code_number_value_1: number | null;
          common_code_number_value_2: number | null;
          common_code_number_value_3: string | null;
          is_common_code_active: boolean;
        };
        role_id: number;
        role: {
          role_id: number;
          role_name: string;
          role_level: number;
          is_role_admin: boolean;
          is_role_active: boolean;
          created_at: string;
          updated_at: string;
        };
        user_name: string;
        user_email: string;
        is_user_active: boolean;
        user_photo: string | null;
        user_expired_date: string | null;
        created_at: string;
        updated_at: string;
      };
      status_id: number;
      status: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      approval_id: number | null;
      req_no: string;
      req_date: string;
      req_due_date: string;
      req_customer_po_number: string | null;
      req_to: string | null;
      req_remarks: string | null;
    };
    sales_order_id: number | null;
    so_detail_id: number | null;
    item_id: number;
    item: {
      item_id: number;
      category_id: number;
      category: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      type_id: number | null;
      group_id: number | null;
      sub_group_id: number | null;
      hs_code_id: number | null;
      maker_id: number | null;
      purchase_unit_id: number;
      purchase_unit: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      inventory_unit_id: number;
      inventory_unit: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      convert_unit_id: number | null;
      currency_id: number;
      currency: {
        common_code_id: number;
        common_category_id: number;
        common_category: {
          common_category_id: number;
          common_category_code: string;
          common_category_name: string;
          is_common_category_active: boolean;
        };
        parent_id: number | null;
        common_code_name: string;
        common_code_sort: string | null;
        common_code_desc: string | null;
        common_code_string_value_1: string | null;
        common_code_string_value_2: string | null;
        common_code_string_value_3: string | null;
        common_code_number_value_1: number | null;
        common_code_number_value_2: number | null;
        common_code_number_value_3: string | null;
        is_common_code_active: boolean;
      };
      item_code: string;
      item_name: string;
      item_color: string | null;
      item_description: string | null;
      item_convert_qty: string | null;
      item_price_buy: string | null;
      item_price_sales: string | null;
      is_item_active: boolean;
      item_minimum: number;
    };
    unit_id: number;
    unit: {
      common_code_id: number;
      common_category_id: number;
      common_category: {
        common_category_id: number;
        common_category_code: string;
        common_category_name: string;
        is_common_category_active: boolean;
      };
      parent_id: number | null;
      common_code_name: string;
      common_code_sort: string | null;
      common_code_desc: string | null;
      common_code_string_value_1: string | null;
      common_code_string_value_2: string | null;
      common_code_string_value_3: string | null;
      common_code_number_value_1: number | null;
      common_code_number_value_2: number | null;
      common_code_number_value_3: number | null;
      is_common_code_active: boolean;
    };
    source_type_id: number;
    source_type: {
      common_code_id: number;
      common_category_id: number;
      common_category: {
        common_category_id: number;
        common_category_code: string;
        common_category_name: string;
        is_common_category_active: boolean;
      };
      parent_id: number | null;
      common_code_name: string;
      common_code_sort: string | null;
      common_code_desc: string | null;
      common_code_string_value_1: string | null;
      common_code_string_value_2: string | null;
      common_code_string_value_3: string | null;
      common_code_number_value_1: number | null;
      common_code_number_value_2: number | null;
      common_code_number_value_3: number | null;
      is_common_code_active: boolean;
    };
    req_detail_qty_reff: number;
    req_detail_qty: number;
    req_detail_note: string;
  }>;
};
