export type ProductPayload = {
  category_id: number | null;
  currency_id: number | null;
  group_id: number | null;
  hs_code_id: number | null;
  plastic_type_id: number | null;
  product_code: string | null;
  product_description: string | null;
  product_double: boolean;
  product_name: string | null;
  product_price: number | null;
  sub_group_id: number | null;
  type_id: number | null;
  unit_id: number | null;
  unit_convert_id: number | null;
  product_plastic: number | null;
  product_tape_price: number | null;
  is_product_active: boolean;
  product_seal_tape: boolean;
  product_zipper: boolean;
  product_unit?: string;
  product_plastic_type?: string;
  product_print?: string | number;
  product_bom: ProductBOMPayload[];
};

export type ProductBOMPayload = {
  // sent
  bom_id?: number | null;
  bom_percent: number;
  item_id: number;
  unit_convert_id: number | null;
  unit_id: number | null;
  // not sent
  item_name: string;
  item_code: string;
  item_description: string | null;
  item_price_buy: number | string;
  item_unit: string;
};

export type Products = {
  status?: string;
  status_code?: number;
  message?: string;
  data: Product[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
};

// export type ProductBOMs = {
//   status: string
//   status_code: number
//   message: string
//   data: Array<ProductBOM>
//   meta: {
//     current_page: number
//     per_page: number
//     total: number
//     total_pages: number
//   }
// }

export type Product = {
  product_id: number;
  category_id: number;
  category: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort?: number;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2?: string;
    common_code_string_value_3?: string;
    common_code_number_value_1?: number;
    common_code_number_value_2?: number;
    common_code_number_value_3?: number;
    is_common_code_active: boolean;
  };
  type_id: number;
  type: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  group_id: number;
  group: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  sub_group_id: number;
  sub_group: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  hs_code_id: number;
  hs_code: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  product_code: string;
  product_name: string;
  product_description: string;
  unit_id: number;
  unit: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  currency_id: number;
  currency: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  product_price: number;
  plastic_type_id: number;
  plastic_type: {
    common_code_id: number;
    common_category_id: number;
    parent_id: number | null;
    common_code_name: string;
    common_code_sort: number | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: number | null;
    common_code_number_value_2: number | null;
    common_code_number_value_3: number | null;
    is_common_code_active: boolean;
  };
  product_seal_tape: boolean;
  product_zipper: boolean;
  product_double: boolean;
  product_print: number | null | boolean;
  product_plastic: number;
  product_tape_price: number;
  is_product_active: boolean;
  product_bom: ProductBOM[];
  created_at: string;
  updated_at: string;
};

export type ProductBOM = {
  bom_id: number;
  item_id: number;
  item: {
    item_id: number;
    category_id: number;
    type_id: number;
    group_id: number;
    sub_group_id: number;
    hs_code_id: number;
    item_code: string;
    item_name: string;
    item_description: string;
    color_id: number;
    maker_id: number;
    purchase_unit_id: number;
    inventory_unit_id: number;
    convert_unit_id: number;
    item_convert_qty: number;
    currency_id: number;
    item_price_buy: number;
    item_price_sales: number;
    is_item_active: boolean;
    item_minimum: number;
    created_at: string;
    updated_at: string;
  };
  product_id: number;
  product: {
    product_id: number;
    category_id: number;
    type_id: number;
    group_id: number;
    sub_group_id: number;
    hs_code_id: number;
    product_code: string;
    product_name: string;
    product_description: string;
    unit_id: number;
    currency_id: number;
    product_price: number;
    plastic_type_id: number;
    product_seal_tape: boolean;
    product_zipper: boolean;
    product_double: boolean;
    product_print: string | null;
    is_product_active: boolean;
    created_at: string;
    updated_at: string;
  };
  bom_percent: number;
  unit_id: number;
  unit: {
    common_code_id: number;
    common_category_id: number;
    parent_id: string | null;
    common_code_name: string;
    common_code_sort: string | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: string | null;
    common_code_number_value_2: string | null;
    common_code_number_value_3: string | null;
    is_common_code_active: boolean;
  };
  unit_convert_id: number;
  unit_convert: {
    common_code_id: number;
    common_category_id: number;
    parent_id: string | null;
    common_code_name: string;
    common_code_sort: string | null;
    common_code_desc: string;
    common_code_string_value_1: string;
    common_code_string_value_2: string;
    common_code_string_value_3: string;
    common_code_number_value_1: string | null;
    common_code_number_value_2: string | null;
    common_code_number_value_3: string | null;
    is_common_code_active: boolean;
  };
  created_at: string;
  updated_at: string;
};

export type ProductParam = {
  type_id: number | null;
  category_id: number | null;
  group_id: number | null;
  sub_group_id: number | null;
  hs_code_id: number | null;
  product_code: string | null;
  product_name: string | null;
  unit_id: number | null;
  currency_id: number | null;
  plastic_type_id: number | null;
  product_seal_tape: boolean | null;
  product_zipper: boolean | null;
  product_double: boolean | null;
  product_print: number | null;
  is_product_active: boolean | null;
  search: string;
  limit: number;
  page: number;
};
