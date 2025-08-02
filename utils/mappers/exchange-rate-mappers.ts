import type { ExchangeRate, ExchangeRatePayload, RawExchangeRate } from '~/types'
import { commonCodeMapper } from './common-code.mappers'

export const toRawPayloadRate = (data: ExchangeRatePayload): Record<string, unknown> => ({
  currency_id: data.currency,
  exchange_rate_date: data.date,
  exchange_rate_exch: Number(data.rate),
  is_active: data.isActive,
})

export const exchangeRateMapper = (data: RawExchangeRate): ExchangeRate => ({
  id: data.exchange_rate_id,
  rate: data.exchange_rate_exch,
  displayName: `${data.exchange_rate_exch} | ${data.exchange_rate_currency?.common_code_name}`,
  date: formatDate(data.exchange_rate_date),
  currency: data.exchange_rate_currency
    ? commonCodeMapper(data.exchange_rate_currency)
    : undefined,
  isActive: data.is_active ?? false,
})
