import type { CommonCode, RawCommonCode } from "./common-code.types";

export interface Customer {
  id: number;
  name?: string;
  typeId?: number;
  type?: CommonCode;
  customer_type?: string;
  companyName?: string;
  address?: string;
  city?: string;
  phone1?: string;
  phone2?: string;
  email?: string;
  npwp?: string;
  picName?: string;
  picPhone?: string;
  picEmail?: string;
  isActive?: boolean;
  bankId?: number;
  bank?: CommonCode;
  bankNo?: string;
  bankName?: string;
  currencyId?: number;
  currency?: CommonCode;
  swift?: string;
  photo?: string;
  createdAt?: string;
  updatedAt?: string;
  shortName?: string;
}

export interface RawCustomer {
  customer_id: number;
  customer_type_id: number;
  customer_type: RawCommonCode;
  customer_name: string;
  customer_company_name: string;
  customer_address: string;
  customer_city: string;
  customer_phone: string;
  customer_phone2: string;
  customer_email: string;
  customer_npwp: string;
  customer_pic_name: string;
  customer_pic_phone: string;
  customer_pic_email: string;
  is_customer_active: boolean;
  bank_id: number;
  bank: RawCommonCode;
  customer_bank_no: string | null;
  customer_bank_name: string | null;
  currency_id: number;
  currency: RawCommonCode;
  customer_swift: string | null;
  created_at: string;
  updated_at: string;
}
export interface CustomerPayload {
  name: string;
  shortName: string;
  email: string;
  phone1: string;
  phone2: string;
  address: string;
  city: string;
  companyName: string;
  npwp: string;
  picName: string;
  picPhone: string;
  picEmail: string;
  isActive: boolean;
  photo: File | string | null;
  typeId: string;
  bankId: string;
  bankNo: string;
  bankName: string;
  currencyId: string;
  swift: string;
}

export interface CustomerFilter {
  company_name?: string;
  customer_id?: number;
  customer_name?: string;
  customer_type_id?: number | null;
  is_customer_active?: boolean;
  limit?: number;
  page?: number;
  pic_name?: string;
  search?: string;
  sort_by?:
    | "customer_id"
    | "customer_type_id"
    | "customer_name"
    | "customer_company_name"
    | "customer_address"
    | "customer_city"
    | "customer_phone"
    | "customer_phone2"
    | "customer_email"
    | "customer_npwp"
    | "customer_pic_name"
    | "customer_pic_phone"
    | "customer_pic_email"
    | "is_customer_active"
    | "bank_id"
    | "customer_bank_no"
    | "customer_bank_name"
    | "currency_id"
    | "customer_swift"
    | "created_at"
    | "updated_at";
  sort_type?: "asc" | "desc";
}

export const dummyCustomers: Customer[] = [];
