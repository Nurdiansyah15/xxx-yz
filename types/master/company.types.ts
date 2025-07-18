export type RawCompany = {
  company_id: number
  company_name: string
  company_address: string | null
  company_city: string | null
  company_phone: string
  company_phone2: string
  company_email: string | null
  company_npwp: string | null
  company_website: string | null
  company_president: string | null
  company_president_mail: string | null
  company_logo: string | null
  is_company_active: boolean
  company_ceisa_nib: string | null
  company_ceisa_user_name: string | null
  company_ceisa_password: string | null
  company_ceisa_api_key: string | null
  company_ceisa_prefix: string | null
  created_at: string
  updated_at: string
}

export type Company = {
  id: number
  name: string
  address: string | null
  city: string | null
  phone: string
  phone2: string
  email: string | null
  npwp: string | null
  website: string | null
  president: string | null
  presidentMail: string | null
  logo: string | null
  isActive: boolean
  ceisaNIB: string | null
  ceisaUsername: string | null
  ceisaPassword: string | null
  ceisaAPIKey: string | null
  ceisaPrefix: string | null
  createdAt: string
  updatedAt: string
}

export type CompanyBank = {
  id?: number
  commonCodeId: number
  currencyId: number
  bankName: string
  bookNo: string
  bookName: string
  currencyName: string
  swift: string
  isActive: boolean
}

export type RawCompanyBank = {
  company_bank_id: number
  company_id: number
  company: {
    company_id: number
    company_name: string
    company_address: string | null
    company_city: string | null
    company_phone: string
    company_phone2: string
    company_email: string | null
    company_npwp: string | null
    company_website: string | null
    company_president: string | null
    company_president_mail: string | null
    company_logo: string | null
    is_company_active: boolean
    company_ceisa_nib: string | null
    company_ceisa_user_name: string | null
    company_ceisa_password: string | null
    company_ceisa_api_key: string | null
    company_ceisa_prefix: string | null
    created_at: string
    updated_at: string
  }
  bank_id: number
  company_bank_book_no: string
  company_bank_book_name: string
  currency_id: number
  company_bank_swift: string
  is_company_bank_active: boolean
  created_at: string
  updated_at: string
  bank?: {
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
    created_at: string
    updated_at: string
  }
  company_bank_currency?: {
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
    created_at: string
    updated_at: string
  }
}
