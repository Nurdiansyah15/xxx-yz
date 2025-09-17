import type { CommonCategory } from "@/types/master/common-category.types";

export interface RawCommonCode {
  common_code_id: number;
  common_category_id: number;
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
  created_at: string;
  updated_at: string;
}

export interface CommonCode {
  id: number;
  categoryId?: number;
  category?: CommonCategory;
  name?: string;
  desc?: string;
  stringValue1?: string;
  stringValue2?: string;
  stringValue3?: string;
  numberValue1?: number;
  numberValue2?: number;
  numberValue3?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CommonCodePayload {
  categoryCode: string;
  name: string;
  description: string;
  isActive: boolean;
  stringValue1?: string;
  stringValue2?: string;
  stringValue3?: string;
  numberValue1?: number;
  numberValue2?: number;
  numberValue3?: number;
  sortOrder?: number;
}
export interface CommonCodeFilter {
  common_code_name?: string;
  common_category_id?: number;
  common_category_code?: string;
  global?: string;
  is_common_code_active?: boolean;
  limit?: number;
  page?: number;
  sort_by?: string;
  sort_type?: string;
}

export interface CommonCodeAutocomplete {
  id: number;
  name: string;
}

export interface CommonCodeResponse {
  common_code_id: number;
  common_category_code: string;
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
  common_code_number_value_3: number | null;
  is_common_code_active: boolean;
}
