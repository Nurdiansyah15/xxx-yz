import type { Pagination } from "../api.types"

export interface ExchangeRate {
    id: number
    rate: number
    date: Date
    is_active: boolean
    created_at: Date
    updated_at: Date
}

export interface ExchangeRateFilter {
    search?: string
    status?: boolean
}

export interface ExchangeRatePayload {
    rate: number
    date: Date
    currency: string
    is_active: boolean
}
export interface ExchangeRateQueryParams extends ExchangeRateFilter, Pick<Pagination, 'page' | 'perPage'> {}export const dummyExchangeRates: ExchangeRate[] = [
  {
    id: 1,
    rate: 15300,
    date: new Date('2025-07-01'),
    is_active: true,
    created_at: new Date('2025-07-01T08:00:00Z'),
    updated_at: new Date('2025-07-01T08:00:00Z'),
  },
  {
    id: 2,
    rate: 15280,
    date: new Date('2025-07-02'),
    is_active: true,
    created_at: new Date('2025-07-02T08:00:00Z'),
    updated_at: new Date('2025-07-02T08:00:00Z'),
  },
  {
    id: 3,
    rate: 15310,
    date: new Date('2025-07-03'),
    is_active: true,
    created_at: new Date('2025-07-03T08:00:00Z'),
    updated_at: new Date('2025-07-03T08:00:00Z'),
  },
  {
    id: 4,
    rate: 15320,
    date: new Date('2025-07-04'),
    is_active: false,
    created_at: new Date('2025-07-04T08:00:00Z'),
    updated_at: new Date('2025-07-05T10:00:00Z'),
  },
  {
    id: 5,
    rate: 15350,
    date: new Date('2025-07-05'),
    is_active: true,
    created_at: new Date('2025-07-05T08:00:00Z'),
    updated_at: new Date('2025-07-05T08:00:00Z'),
  },
  {
    id: 6,
    rate: 15345,
    date: new Date('2025-07-06'),
    is_active: true,
    created_at: new Date('2025-07-06T08:00:00Z'),
    updated_at: new Date('2025-07-06T08:00:00Z'),
  },
  {
    id: 7,
    rate: 15340,
    date: new Date('2025-07-07'),
    is_active: false,
    created_at: new Date('2025-07-07T08:00:00Z'),
    updated_at: new Date('2025-07-08T09:00:00Z'),
  },
  {
    id: 8,
    rate: 15360,
    date: new Date('2025-07-08'),
    is_active: true,
    created_at: new Date('2025-07-08T08:00:00Z'),
    updated_at: new Date('2025-07-08T08:00:00Z'),
  },
  {
    id: 9,
    rate: 15370,
    date: new Date('2025-07-09'),
    is_active: true,
    created_at: new Date('2025-07-09T08:00:00Z'),
    updated_at: new Date('2025-07-09T08:00:00Z'),
  },
  {
    id: 10,
    rate: 15390,
    date: new Date('2025-07-10'),
    is_active: true,
    created_at: new Date('2025-07-10T08:00:00Z'),
    updated_at: new Date('2025-07-10T08:00:00Z'),
  },
]
