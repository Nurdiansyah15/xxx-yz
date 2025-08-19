<template>
  <v-col cols="12">
    <y-card
      title="Summary Information"
      class="mt-[-10px]"
    >
      <template #content>
        <y-row class="!pb-0">
          <y-col
            cols="12"
            class="!pb-0"
          >
            <template v-if="onlyShowUSDCurrency.length > 0">
              <div class="flex justify-end gap-3 w-full">
                <div class="flex flex-col">
                  <card-summary
                    title="Total Qty"
                    :value="formatNumber(totalQty)"
                  />
                </div>
                <div
                  v-for="(d, i) in onlyShowUSDCurrency"
                  :key="i"
                  class="flex flex-col gap-2"
                  :class="{ 'mb-2': i !== 2 }"
                >
                  <!-- <template v-if="i === 0">
                    <card-summary
                      title="Total Qty"
                      :value="formatNumber(totalQty)"
                    />
                  </template>
                  <template v-else>
                    <div />
                  </template> -->

                  <card-summary
                    :title="`Subtotal (${d.name})`"
                    :value="formatNumber(countSubtotal(d.id))"
                  />
                  <card-summary
                    :title="`Disc. (${d.name})`"
                    :value="formatNumber(totalDiscount)"
                  />
                  <card-summary
                    :title="`VAT (${d.name})`"
                    :value="formatNumber(countTotalVAT())"
                  />
                  <card-summary
                    :title="`Grandtotal (${d.name})`"
                    :value="formatNumber(countGrandTotal(d.id))"
                    variant="primary"
                  />
                </div>
              </div>
            </template>
            <template v-else>
              <div
                class="grid grid-cols-1 gap-3"
              >
                <p class="text-center">
                  Currency not found.
                </p>
              </div>
            </template>
          </y-col>
        </y-row>
      </template>
    </y-card>
  </v-col>
</template>

<script lang="ts" setup>
// import { useCommonCodeStore } from '~/stores/master/common-code.store'
// import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import { useSalesStore } from '~/stores/sales/sales.store'
// import type { ExchangeRate } from '~/types'
// import type { CommonCode } from '~/types/master/common-code.types'
import type { Unit } from '~/types/sales/sales.types'

const salesStore = useSalesStore()
// const commonCodeStore = useCommonCodeStore()
// const excRateStore = useExchangeRateStore()
const { payload } = storeToRefs(salesStore)
// const selectedRate = ref<ExchangeRate>({
//   id: 0,
//   rate: 1,
//   date: '',
// })
// const selectedVAT = ref<CommonCode>({
//   id: 0,
//   name: '',
//   numberValue1: 0,
// })

const props = defineProps({
  currencies: {
    type: Array as PropType<Array<{ id: number, name: string }>>,
    default: () => [],
  },
  units: {
    type: Array as PropType<Array<{ id: number, name: string }>>,
    default: () => [],
  },
})

const onlyShowUSDCurrency = computed(() => {
  // get currency with name USD
  const currencyUSDId = props.currencies.find(d => d.name?.toLocaleLowerCase() == 'usd')?.id

  // TODO: set ID
  if (payload.value.currency_id === currencyUSDId || !payload.value.currency_id) {
    return props.currencies.filter(d => d.name?.toLocaleLowerCase() == 'usd')
  }

  return props.currencies
})

const totalQty = computed(() => {
  return Number(payload.value.sales_order_details.reduce((acc, cur) => acc + cur.so_detail_qty, 0)?.toFixed(2))
})

const totalDiscount = computed(() => {
  // let res = 0

  // payload.value.sales_order_details.forEach((d) => {
  //   res += d.quo_detail_price_unit - d.so_detail_discount_amount
  // })

  // return Number(res?.toFixed(2))

  return payload.value.sales_order_details.reduce((acc, cur) => acc + cur.so_detail_discount_amount, 0)?.toFixed(2)
})

const countSubtotal = (_currencyId: number) => {
  let res = 0

  // const selectedCurrencyId = payload.value.currency_id
  // const RATE = selectedRate.value.rate
  // console.log('VAT', [selectedVAT.value?.numberValue1, VAT])
  // const RATE = payload.value.sales_order_exchange_rate || 1

  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countTotalPrice(d, setUnitNameById(d.unit_id)))
  })

  // if (res > 0) {
  //   if (selectedCurrencyId != currencyId) {
  //     return Number(res * RATE)?.toFixed(2)
  //   }

  //   return Number(res?.toFixed(2))
  // }

  // console.log('countSubtotal', res)

  return Number(res?.toFixed(2))
}

// watch(() => payload.value.sales_order_date, async (newVal) => {
//   if (!newVal) {
//     selectedRate.value = {
//       id: 0,
//       rate: 1,
//       date: '',
//     }
//     return
//   }

//   selectedRate.value = await excRateStore.fetchExchangeRateById(Number(newVal))
// })

// watch(() => payload.value.vat_id, async (newVal) => {
//   if (!newVal) {
//     selectedVAT.value = {
//       id: 0,
//       name: '',
//       numberValue1: 0,
//     }
//     return
//   }

//   selectedVAT.value = await commonCodeStore.getCommonCodeById(newVal)
// })

const countTotalVAT = () => {
  let res = 0
  // const RATE = Number(payload.value?.sales_order_exchange_rate || 1)

  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countTotalPrice(d, setUnitNameById(d.unit_id)))
  })

  // const VAT = res * RATE * ((selectedVAT.value?.numberValue1 || 1) / 100)
  const VAT = payload.value.is_sales_order_use_vat ? res * (11 / 100) : 0

  return Number(VAT?.toFixed(2))
}

const countGrandTotal = (currencyId: number) => {
  let res = 0
  const selectedCurrencyId = payload.value.currency_id
  // const RATE = selectedRate.value.rate
  const RATE = Number(payload.value?.sales_order_exchange_rate || 0)

  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countTotalPrice(d, setUnitNameById(d.unit_id)))
  })

  const VAT = countTotalVAT()
  // const VAT = 0

  if (selectedCurrencyId != currencyId) {
    return Number(res + RATE + VAT)?.toFixed(2)
  }

  return Number(res + VAT)?.toFixed(2)
}

const setUnitNameById = (id: number) => {
  return props.units.find(d => d.id === id)?.name?.toLocaleLowerCase() as Unit
}
</script>
