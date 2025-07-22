import type { Company, CompanyBank, RawCompany, RawCompanyBank } from '~/types/master/company.types'

export const companyMapper = (raw: RawCompany): Company => ({
  id: raw.company_id,
  name: raw.company_name,
  address: raw.company_address,
  city: raw.company_city,
  phone: raw.company_phone,
  phone2: raw.company_phone2,
  email: raw.company_email,
  npwp: raw.company_npwp,
  website: raw.company_website,
  president: raw.company_president,
  presidentMail: raw.company_president_mail,
  logo: raw.company_logo,
  isActive: raw.is_company_active,
  ceisaNIB: raw.company_ceisa_nib,
  ceisaUsername: raw.company_ceisa_user_name,
  ceisaPassword: raw.company_ceisa_password,
  ceisaAPIKey: raw.company_ceisa_api_key,
  ceisaPrefix: raw.company_ceisa_prefix,
  createdAt: raw.created_at,
  updatedAt: raw.updated_at,
})

export const companyRevert = (data: Company): RawCompany => ({
  company_id: data.id,
  company_name: data.name,
  company_address: data.address,
  company_city: data.city,
  company_phone: data.phone,
  company_phone2: data.phone2,
  company_email: data.email,
  company_npwp: data.npwp,
  company_website: data.website,
  company_president: data.president,
  company_president_mail: data.presidentMail,
  company_logo: data.logo,
  is_company_active: data.isActive,
  company_ceisa_nib: data.ceisaNIB,
  company_ceisa_user_name: data.ceisaUsername,
  company_ceisa_password: data.ceisaPassword,
  company_ceisa_api_key: data.ceisaAPIKey,
  company_ceisa_prefix: data.ceisaPrefix,
  created_at: data.createdAt,
  updated_at: data.updatedAt,
})

export const companyBankMapper = (raw: RawCompanyBank[]): CompanyBank[] => (
  raw.map((r) => {
    return {
      id: r.bank_id,
      commonCodeBankId: r.company_bank_id,
      commonCodeCurrencyId: r.currency_id,
      bankName: r.company_bank_book_name,
      bookNo: r.company_bank_book_no,
      bookName: r?.bank?.common_code_name ?? '',
      currencyName: r?.company_bank_currency?.common_code_name ?? '',
      swift: r.company_bank_swift,
      isActive: r.is_company_bank_active,
    }
  })
)
