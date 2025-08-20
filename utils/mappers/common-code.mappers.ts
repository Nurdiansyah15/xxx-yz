import type { CommonCategory } from '~/types/master/common-category.types'
import type { CommonCode, CommonCodePayload } from '~/types/master/common-code.types'

export const commonCodeMapper = (raw: Record<string, unknown>): CommonCode => ({
  id: raw?.common_code_id as number,
  categoryId: raw?.common_category_id as number,
  category: raw.common_category
    ? ({
        id: raw.common_category?.common_category_id as number,
        code: raw.common_category?.common_category_code as string,
        name: raw.common_category?.common_category_name as string,
        isActive: raw.common_category?.is_common_category_active,
        createdAt: raw.common_category?.created_at,
        updatedAt: raw.common_category?.updated_at,
      } as CommonCategory)
    : undefined,
  name: raw?.common_code_name as string,
  desc: raw?.common_code_desc as string,
  stringValue1: raw?.common_code_string_value_1 as string,
  stringValue2: raw?.common_code_string_value_2 as string,
  stringValue3: raw?.common_code_string_value_3 as string,
  numberValue1: raw?.common_code_number_value_1 as number,
  numberValue2: raw?.common_code_number_value_2 as number,
  numberValue3: raw?.common_code_number_value_3 as number,
  isActive: raw?.is_common_code_active as boolean,
  createdAt: raw?.created_at as string,
  updatedAt: raw?.updated_at as string,
})

export const toCommonCodePayload = (form: CommonCodePayload): Record<string, unknown> => ({
  common_category_code: form.categoryCode,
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
