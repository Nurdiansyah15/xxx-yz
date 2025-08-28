import type { Customer, RawCustomer } from '~/types/master/customer.types'
import { commonCodeMapper } from './common-code.mappers'

import type { CustomerPayload } from '@/types'

export function purchaseMinimumNeedsMapper(raw: RawCustomer): Customer {
  return {
    id: raw.customer_id,
    name: raw.customer_name,
    typeId: raw.customer_type_id,
    type: raw.customer_type ? commonCodeMapper(raw.customer_type) : undefined,
    companyName: raw.customer_company_name,
    address: raw.customer_address,
    city: raw.customer_city,
    phone1: raw.customer_phone,
    phone2: raw.customer_phone2,
    email: raw.customer_email,
    npwp: raw.customer_npwp,
    picName: raw.customer_pic_name,
    picPhone: raw.customer_pic_phone,
    picEmail: raw.customer_pic_email,
    isActive: raw.is_customer_active,
    bankId: raw.bank_id,
    bank: raw.bank ? commonCodeMapper(raw.bank) : undefined,
    bankNo: raw.customer_bank_no ?? undefined,
    bankName: raw.customer_bank_name ?? undefined,
    currencyId: raw.currency_id,
    currency: raw.currency ? commonCodeMapper(raw.currency) : undefined,
    swift: raw.customer_swift ?? undefined,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    shortName: raw.customer_name, // fallback, bisa disesuaikan nanti
  };
}

export function toRawPayloadCustomer(payload: CustomerPayload) {
  return {
    bank_id: Number(payload.bankId),
    currency_id: Number(payload.currencyId),
    customer_address: payload.address,
    customer_bank_name: payload.bankName,
    customer_bank_no: payload.bankNo,
    customer_city: payload.city,
    customer_company_name: payload.companyName,
    customer_email: payload.email,
    customer_name: payload.name,
    customer_npwp: payload.npwp,
    customer_phone: payload.phone1,
    customer_phone2: payload.phone2,
    customer_pic_email: payload.picEmail,
    customer_pic_name: payload.picName,
    customer_pic_phone: payload.picPhone,
    customer_swift: payload.swift,
    customer_type_id: Number(payload.typeId),
    is_customer_active: payload.isActive,
  }
}
