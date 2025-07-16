import type { CommonCategory } from "~/types/master/common-category.types";

export const commonCategoryMapper = (raw: any): CommonCategory => ({
  id: raw.common_category_id,
  code: raw.common_category_code,
  name: raw.common_category_name,
  isActive: raw.is_common_category_active,
  createdAt: raw.created_at,
  updatedAt: raw.updated_at,
})
