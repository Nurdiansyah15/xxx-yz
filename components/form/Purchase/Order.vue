<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Purchase Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Supplier Information
                </p>
                <y-autocomplete
                  label="Supplier"
                  :items="customers"
                  :required="true"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Supplier')]"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <dropdown-common-code
                  category-code="SHIPPINGTO"
                  label="Delivery To"
                  :rules="[required('Delivery To')]"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  class="mt-6"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Purchase Information
                </p>
                <y-input
                  label="Purchase No."
                  :required="true"
                  :rules="[required('Purchase No.')]"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-date-picker
                  label="Purchase Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Purchase Date')]"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-date-picker
                  label="Delivery Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Delivery Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Currency Information
                </p>
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-autocomplete
                  label="Exchange Rate"
                  :items="exchangeRates"
                  :required="true"
                  class="mt-6"
                  item-title="rate"
                  item-value="id"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <!-- <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Payment Terms Information
                </p> -->
                <dropdown-common-code
                  category-code="TERMOFPAYMENT"
                  label="Payment Terms"
                  :rules="[required('Payment Terms')]"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <dropdown-common-code
                  category-code="PPH"
                  label="PPH"
                  :rules="[required('PPH')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <!-- <y-radio
                  v-model="isActive"
                  :required="true"
                  label="Use VAT"
                  class="mt-5"
                /> -->
                <dropdown-common-code
                  category-code="VAT"
                  label="VAT"
                  class="mt-6"
                  :rules="[required('VAT')]"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card
          title="Product Information"
          class="mt-[-10px]"
        >
          <template #content>
            <y-row>
              <y-col cols="12">
                <div class="flex justify-between text-zinc-700 dark:text-zinc-300">
                  <p>Reference Data</p>
                  <div class="flex justify-end gap-3">
                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Add Product
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="materialModal = true"
                    >
                      Add Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col
                cols="12"
                class="pb-0"
              >
                <y-table
                  :thead="thead"
                  height="30vh"
                  class="mb-0"
                >
                  <template #tbody>
                    <tr
                      v-for="i in 10"
                      :key="i"
                    >
                      <td
                        v-for="j in thead.length"
                        :key="j"
                      >
                        {{ i }}
                      </td>
                    </tr>
                  </template>
                </y-table>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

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
                <template v-if="currencies.length > 0">
                  <div class="flex justify-end gap-3 w-full">
                    <div class="flex flex-col">
                      <card-summary
                        title="Total Qty"
                        :value="formatNumber(0)"
                      />
                    </div>
                    <div
                      v-for="(d, i) in currencies"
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
                        :value="formatNumber(0)"
                      />
                      <card-summary
                        :title="`Disc. (${d.name})`"
                        :value="formatNumber(0)"
                      />
                      <card-summary
                        :title="`VAT (${d.name})`"
                        :value="formatNumber(0)"
                      />
                      <card-summary
                        :title="`Grandtotal (${d.name})`"
                        :value="formatNumber(0)"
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
                      Loading...
                    </p>
                  </div>
                </template>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>

    <y-modal
      :show-modal="productModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="productModal = false"
    >
      <template #content>
        <modal-product />
      </template>
    </y-modal>

    <y-modal
      :show-modal="materialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import { useCustomerStore } from '~/stores/master/customer.store'
import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import type { CommonCodeAutocomplete } from '~/types/master/common-code.types'

const theme = useTheme()
const productModal = ref(false)
const materialModal = ref(false)
const currencies = ref<Array<CommonCodeAutocomplete>>([])
const commonCodeStore = useCommonCodeStore()
const excRateStore = useExchangeRateStore()
const { required } = useValidationRules()
const { exchangeRates } = storeToRefs(excRateStore)
const customerStore = useCustomerStore()
const { customers } = storeToRefs(customerStore)

const thead = [
  '#', 'Reference ID', 'Customer PO No.', 'Product Code', 'Product Name', 'Unit', 'Item Code', 'Reference Qty', 'PO Qty', 'Price Buy', 'Disc.', 'Total', 'Action',
]

onMounted(async () => {
  excRateStore.filter.search = ''
  excRateStore.pagination.page = 1
  excRateStore.pagination.perPage = 100

  customerStore.filter.search = ''
  customerStore.pagination.page = 1
  customerStore.pagination.perPage = 100

  const res = await Promise.all([
    commonCodeStore.getCommonCodeByName('CURRENCY'),
    excRateStore.fetchExchangeRates(),
    customerStore.getCustomers(),
  ])
  currencies.value = res[0].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
})
</script>
