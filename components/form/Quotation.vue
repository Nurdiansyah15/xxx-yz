<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Quotation Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <y-autocomplete
                  v-model="payload.buyer_id"
                  label="Customer"
                  :items="customers"
                  item-title="companyName"
                  item-value="id"
                  :loading="loadingCustomer"
                  :required="true"
                  :rules="[required('Customer')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  v-model="payload.brand_id"
                  label="Brand"
                  :required="true"
                  class="mt-6"
                  :items="customers"
                  item-title="companyName"
                  item-value="id"
                  :loading="loadingCustomer"
                  :rules="[required('Brand')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Quotation Information
                </p>
                <y-input
                  v-model="payload.quo_no"
                  label="Quotation No."
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  v-model="payload.quo_date"
                  label="Quotation Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Quotation Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  v-model="payload.quo_expired"
                  label="Expired Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Expired Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Status"
                  :items="['IN PROGRESS', 'APPROVED', 'CANCELLED']"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Status')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Currency Information
                </p>
                <!-- <y-autocomplete
                  v-model="payload.currency_id"
                  label="Currency"
                  :items="['IDR', 'USD']"
                  :required="true"
                  :rules="[required('Currency')]"
                /> -->
                <dropdown-common-code
                  v-model="payload.currency_id"
                  :category-code="'CURRENCY'"
                  label="Currency"
                  :rules="[required('Currency')]"
                  :return-object="false"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3"
              >
                <y-autocomplete
                  v-model="payload.quo_rate"
                  label="Exchange Rate"
                  :items="exchangeRates"
                  :required="true"
                  :rules="[required('Exchange Rate')]"
                  item-title="rate"
                  item-value="id"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3"
              >
                <!-- <y-radio
                  v-model="payload.quo_use_vat"
                  :required="true"
                  label="Use VAT"
                  class="mt-6"
                /> -->
                <dropdown-common-code
                  v-model="payload.vat_id"
                  :category-code="'VAT'"
                  label="VAT"
                  :return-object="false"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3"
              >
                <y-input
                  v-model="payload.quo_remarks"
                  label="Remark"
                  class="mt-6"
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
                  <v-btn
                    prepend-icon="mdi-cart"
                    density="compact"
                    :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                    elevation="0"
                    @click="productModal = true"
                  >
                    Add Product
                  </v-btn>
                </div>
              </y-col>
              <y-col cols="12">
                <form-quotation-table />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <form-quotation-summary />
    </v-row>

    <y-modal
      :show-modal="productModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="productModal = false"
    >
      <template #content>
        <modal-product
          :prop-selected-product="payload.quotation_details.map((m: { product_id: number }) => m.product_id)"
          @add-selected-product="addSelected"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'
import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import { useProductStore } from '~/stores/master/product.store'
import { useQuotationStore } from '~/stores/sales/quotation.store'

const theme = useTheme()
const customerStore = useCustomerStore()
const excRateStore = useExchangeRateStore()
const productStore = useProductStore()
const productModal = ref(false)
const quoStore = useQuotationStore()
const { payload } = storeToRefs(quoStore)
const { exchangeRates } = storeToRefs(excRateStore)
const { customers, loading: loadingCustomer } = storeToRefs(customerStore)
const { required } = useValidationRules()
// const { payloadProduct } = storeToRefs(productStore)

const addSelected = async (ids: number[]) => {
  ids.forEach(async (id) => {
    if (!payload.value.quotation_details.some((d: { product_id: number }) => d.product_id === id)) {
      const res = await productStore.getProductByIdData(id)

      await nextTick()

      payload.value.quotation_details.push({
        key: randomString(),
        product_code: res.data.product_code || '',
        product_name: res.data.product_name || '',
        product_unit: res.data?.product_unit?.common_code_name,
        product_plastic_type: res.data?.product_plastic_type?.common_code_name,
        product_plastic_type_price: res.data?.product_plastic_type_price || res.data?.product_plastic_type?.common_code_number_value_1 || 0,
        product_sheet_double: res.data?.product_double || false,
        product_seal_tape: res.data.product_seal_tape || false,
        product_id: id,
        quo_detail_id: null,
        quo_detail_additional_price: 0,
        quo_detail_buyer_style: null,
        quo_detail_discount_amount: 0,
        quo_detail_discount_percent: 0,
        quo_detail_flap: 0,
        quo_detail_gusset: 0,
        quo_detail_length: 0,
        quo_detail_margin_percent: 0,
        quo_detail_price: res.data.product_price || 0,
        quo_detail_price_basic: res.data.product_price || 0,
        quo_detail_price_modal: res.data.product_price || 0,
        quo_detail_price_unit: res.data.product_price || 0,
        quo_detail_price_print: 0,
        quo_detail_price_tape: 0,
        quo_detail_print: parseInt((res.data.product_print || '0')?.toString()),
        quo_detail_qty: 0,
        quo_detail_remark: null,
        quo_detail_sort: 0,
        quo_detail_thick: 0,
        quo_detail_under_gusset: 0,
        quo_detail_width: 0,
      })
    }
  })

  await nextTick()

  productModal.value = false
}

onMounted(async () => {
  customerStore.filter.search = ''
  customerStore.filter.page = 1
  customerStore.filter.limit = 1000

  excRateStore.filter.search = ''
  excRateStore.pagination.page = 1
  excRateStore.pagination.perPage = 1000

  await Promise.all([
    customerStore.getCustomers(),
    excRateStore.fetchExchangeRates(),
  ])
})
</script>
