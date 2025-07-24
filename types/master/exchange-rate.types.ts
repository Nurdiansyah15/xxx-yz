import type { CommonCode, RawCommonCode } from "./common-code.types";

export interface RawExchangeRate {
  exchange_rate_id: number;
  exchange_rate_exch: number;
  exchange_rate_date: string;
  exchange_rate_currency?: RawCommonCode;
  currency_id: number;
  is_active: boolean;
  //   created_at
  // :
  // "2025-07-22T13:35:18+07:00"
  // currency_id
  // :
  // 8
  // exchange_rate_date
  // :
  // "2025-07-22T00:00:00+07:00"
  // exchange_rate_exch
  // :
  // 10
  // exchange_rate_id
  // :
  // 1
  // updated_at
  // :
  // "2025-07-22T13:35:18+07:00"
}
export interface ExchangeRate {
  id: number;
  rate: number;
  date?: string;
  currency?: CommonCode;
  displayName?: string;
  isActive?: boolean;
  created_at?: Date;
  updated_at?: Date;
}

export interface ExchangeRateFilter {
  search?: string;
  exchange_rate_date?: string;
  exchange_rate_exch?: number;
  currency_id?: number;
}

export interface ExchangeRatePayload {
  rate: number;
  date: string;
  currency: string;
  isActive: boolean;
}
