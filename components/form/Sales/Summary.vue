<template>
  <v-col cols="12">
    <y-card
      title="Summary Information"
      class="mt-[-10px]"
    >
      <template #content>
        <y-row>
          <y-col
            cols="12"
            class="pb-0"
          >
            <template v-if="!loading">
              <div
                v-for="(d, i) in [{ id: 1, name: 'USD' }, { id: 2, name: 'IDR' }]"
                :key="i"
                class="grid grid-cols-5 gap-2"
                :class="{ 'mb-2': i !== 2 }"
              >
                <template v-if="i === 0">
                  <card-summary
                    title="Total Qty"
                    :value="formatNumber(totalQty)"
                  />
                </template>
                <template v-else>
                  <div />
                </template>

                <card-summary
                  :title="`Subtotal (${d.name})`"
                  :value="formatNumber(countSubtotal)"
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
                  :title="`Grand total (${d.name})`"
                  :value="formatNumber(countGrandTotal(d.id))"
                  variant="primary"
                />
              </div>
            </template>
            <template v-else>
              <div
                class="grid grid-cols-1 gap-3"
              >
                <p class="text-center">
                  Loading...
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
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import { useSalesStore } from '~/stores/sales/sales.store'
import type { ExchangeRate } from '~/types'
import type { CommonCode } from '~/types/master/common-code.types'

const salesStore = useSalesStore()
const commonCodeStore = useCommonCodeStore()
const excRateStore = useExchangeRateStore()
const { payload } = storeToRefs(salesStore)
const { codes: commonCodes, loading, filter } = storeToRefs(commonCodeStore)
const selectedRate = ref<ExchangeRate>({
  id: 0,
  rate: 1,
  date: '',
})
const selectedVAT = ref<CommonCode>({
  id: 0,
  name: '',
  numberValue1: 0,
})

const totalQty = computed(() => {
  return Number(payload.value.sales_order_details.reduce((acc, cur) => acc + cur.so_detail_qty, 0)?.toFixed(2))
})

const totalDiscount = computed(() => {
  return payload.value.sales_order_details.reduce((acc, cur) => acc + cur.so_detail_discount_amount, 0)?.toFixed(2)
})

const countSubtotal = computed(() => {
  let res = 0
  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countSubtotal(d))
  })

  if (res > 0) {
    return Number(res?.toFixed(2))
  }

  return 0
})

watch(() => payload.value.sales_order_date, async (newVal) => {
  if (!newVal) {
    selectedRate.value = {
      id: 0,
      rate: 1,
      date: '',
    }
    return
  }

  selectedRate.value = await excRateStore.fetchExchangeRateById(Number(newVal))
})

watch(() => payload.value.vat_id, async (newVal) => {
  if (!newVal) {
    selectedVAT.value = {
      id: 0,
      name: '',
      numberValue1: 0,
    }
    return
  }

  selectedVAT.value = await commonCodeStore.getCommonCodeById(newVal)
})

const countTotalVAT = () => {
  let res = 0
  const RATE = selectedRate.value.rate

  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countTotalPrice(d))
  })

  const VAT = res * RATE * ((selectedVAT.value?.numberValue1 || 1) / 100)

  return Number(VAT?.toFixed(2))
}

const countGrandTotal = (currencyId: number) => {
  let res = 0
  const selectedCurrencyId = payload.value.currency_id
  const RATE = selectedRate.value.rate

  payload.value.sales_order_details.forEach((d) => {
    res += Number(salesStore.countTotalPrice(d))
  })

  const VAT = countTotalVAT()

  if (selectedCurrencyId == currencyId) {
    return Number(res + RATE + VAT)?.toFixed(2)
  }

  return Number(res * VAT)?.toFixed(2)
}

onMounted(async () => {
  filter.value.common_category_code = 'CURRENCY'
  filter.value.page = 1
  filter.value.limit = 100

  await commonCodeStore.getCommonCodes()
})
</script>
