import type { CommonCategory } from "./common-category.types";

export interface CommonCode {
  id: number;
  categoryId: number;
  category: CommonCategory;
  name: string;
  desc: string;
  stringValue1?: string;
  stringValue2?: string;
  stringValue3?: string;
  numberValue1?: number;
  numberValue2?: number;
  numberValue3?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CommonCodePayload {
  categoryId: number;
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
