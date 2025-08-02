import type { CommonCode } from './master/common-code.types'

export interface WIPProcess {
  date: string
  productionType?: CommonCode
  qty: number
  unit?: CommonCode
}
