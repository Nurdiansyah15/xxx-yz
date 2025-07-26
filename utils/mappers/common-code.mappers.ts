import type { CommonCode, CommonCodePayload } from '~/types/master/common-code.types'

export const commonCodeMapper = (raw: any): CommonCode => ({
  id: raw?.common_code_id,
  categoryId: raw?.common_category_id,
  category: raw?.common_category
    ? {
        id: raw.common_category?.common_category_id,
        code: raw.common_category?.common_category_code,
        name: raw.common_category?.common_category_name,
        isActive: raw.common_category?.is_common_category_active,
        createdAt: raw.common_category?.created_at,
        updatedAt: raw.common_category?.updated_at,
      }
    : undefined,
  name: raw?.common_code_name,
  desc: raw?.common_code_desc,
  stringValue1: raw?.common_code_string_value_1,
  stringValue2: raw?.common_code_string_value_2,
  stringValue3: raw?.common_code_string_value_3,
  numberValue1: raw?.common_code_number_value_1,
  numberValue2: raw?.common_code_number_value_2,
  numberValue3: raw?.common_code_number_value_3,
  isActive: raw?.is_common_code_active,
  createdAt: raw?.created_at,
  updatedAt: raw?.updated_at,
})

export const toCommonCodePayload = (form: CommonCodePayload): Record<string, any> => ({
  common_category_id: form.categoryId,
  common_code_name: form.name,
  common_code_desc: form.description,
  is_common_code_active: form.isActive,
  common_code_string_value_1: form.stringValue1,
  common_code_string_value_2: form.stringValue2,
  common_code_string_value_3: form.stringValue3,
  common_code_number_value_1: Number(form.numberValue1),
  common_code_number_value_2: Number(form.numberValue2),
  common_code_number_value_3: Number(form.numberValue3),
  common_code_sort: form.sortOrder,
})
