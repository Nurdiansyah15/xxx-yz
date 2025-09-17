<template>
  <v-col cols="12">
    <y-card title="Summary Information" class="mt-[-10px] !mb-[-50px]">
      <template #content>
        <y-row class="!pb-0">
          <y-col cols="12" class="!pb-0">
            <!-- {{ onlyShowUSDCurrency }} -->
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
                  <!-- <card-summary
                    :title="`VAT (${d.name})`"
                    :value="formatNumber(countTotalVAT())"
                  /> -->
                  <card-summary
                    :title="`Grandtotal (${d.name})`"
                    :value="formatNumber(countGrandTotal(d.id))"
                    variant="primary"
                  />
                </div>
              </div>
            </template>
            <template v-else>
              <div class="grid grid-cols-1 gap-3">
                <p class="text-center">Loading...</p>
              </div>
            </template>
          </y-col>
        </y-row>
      </template>
    </y-card>
  </v-col>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
// import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import { useQuotationStore } from "~/stores/order/quotation.store";
import type { Unit } from "~/types/order/sales.types";
// import type { ExchangeRate } from '~/types'
// import type { CommonCode } from '~/types/master/common-code.types'

const quoStore = useQuotationStore();
const commonCodeStore = useCommonCodeStore();
// const excRateStore = useExchangeRateStore()
const { payload } = storeToRefs(quoStore);
const units = ref<Array<{ id: number; name: string }>>([]);
const currencies = ref<Array<{ id: number; name: string }>>([]);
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

const onlyShowUSDCurrency = computed(() => {
  // TODO: set ID
  if (payload.value.currency_id === 8 || !payload.value.currency_id) {
    return currencies.value.filter((d) => d.id == 8);
  }

  return currencies.value;
});

const totalQty = computed(() => {
  return Number(
    payload.value.quotation_details
      .reduce((acc, cur) => acc + cur.quo_detail_qty, 0)
      ?.toFixed(2)
  );
});

const totalDiscount = computed(() => {
  // let res = 0

  // payload.value.quotation_details.forEach((d) => {
  //   res += d.quo_detail_price_unit - d.quo_detail_discount_amount
  // })

  // return Number(res?.toFixed(2))

  return payload.value.quotation_details
    .reduce((acc, cur) => acc + cur.quo_detail_discount_amount, 0)
    ?.toFixed(2);
});

const countSubtotal = (currencyId: number) => {
  let res = 0;

  const selectedCurrencyId = payload.value.currency_id;
  // const RATE = selectedRate.value.rate
  // console.log('VAT', [selectedVAT.value?.numberValue1, VAT])
  const RATE = payload.value.quo_exchange_rate || 1;

  payload.value.quotation_details.forEach((d) => {
    if (d.quo_detail_qty > 0) {
      res += Number(
        quoStore.countTotalPrice(d, setUnitNameById(d.unit_id) as Unit)
      );
    }
  });

  if (res > 0) {
    if (selectedCurrencyId != currencyId) {
      return Number(res * RATE)?.toFixed(2);
    }

    return Number(res?.toFixed(2));
  }

  return 0;
};
// const countGrandTotal = computed(() => {
//   let res = 0

//   payload.value.quotation_details.forEach((d) => {
//     res += Number(quoStore.countTotalPrice(d))
//   })

//   return Number(res?.toFixed(2))
// })\

// watch(() => payload.value.quo_rate, async (newVal) => {
//   if (!newVal) {
//     selectedRate.value = {
//       id: 0,
//       rate: 1,
//       date: '',
//     }
//     return
//   }

//   selectedRate.value = await excRateStore.fetchExchangeRateById(newVal)
//   // await nextTick()
//   // console.log('selectedRate', selectedRate.value)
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
//   // await nextTick()
//   // console.log('selectedVAT', selectedVAT.value)
// })

// const countTotalVAT = () => {
//   let res = 0
//   const RATE = selectedRate.value.rate

//   payload.value.quotation_details.forEach((d) => {
//     res += Number(quoStore.countTotalPrice(d))
//   })

//   const VAT = res * RATE * ((selectedVAT.value?.numberValue1 || 1) / 100)

//   return Number(VAT?.toFixed(2))
// }

const countGrandTotal = (currencyId: number) => {
  let res = 0;
  const selectedCurrencyId = payload.value.currency_id;
  // const RATE = selectedRate.value.rate
  // console.log('VAT', [selectedVAT.value?.numberValue1, VAT])
  const RATE = payload.value.quo_exchange_rate || 1;

  payload.value.quotation_details.forEach((d) => {
    if (d.quo_detail_qty > 0) {
      res += Number(
        quoStore.countTotalPrice(d, setUnitNameById(d.unit_id) as Unit)
      );
    }
  });

  // const VAT = countTotalVAT()
  const VAT = 0;

  if (selectedCurrencyId != currencyId) {
    return Number(res * RATE + VAT)?.toFixed(2);
  }

  // return Number(res * VAT)?.toFixed(2)
  return Number(res)?.toFixed(2);
};

const setUnitNameById = (id: number) => {
  return units.value.find((d) => d.id === id)?.name.toLocaleLowerCase();
};

onMounted(async () => {
  // filter.value.common_category_code = 'CURRENCY'
  // filter.value.page = 1
  // filter.value.limit = 100

  // await commonCodeStore.getCommonCodes()

  const resUnits = await commonCodeStore.getCommonCodeByName("UNIT");
  const resCurrencies = await commonCodeStore.getCommonCodeByName("CURRENCY");

  await nextTick();

  currencies.value = resCurrencies.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
  units.value = resUnits.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
});
</script>
