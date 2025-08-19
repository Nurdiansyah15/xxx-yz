<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Sales Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <!-- :items="customers.filter((item) => item.typeId != 77)" -->
                <y-autocomplete
                  v-model="payload.buyer_id"
                  label="Customer"
                  :items="customers"
                  :required="true"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Customer')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- :items="customers.filter((item) => item.typeId == 77)" -->
                <y-autocomplete
                  v-model="payload.brand_id"
                  label="Brand"
                  :items="customers"
                  :required="true"
                  class="mt-6"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Brand')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.sales_order_customer_po_number"
                  label="Customer PO No."
                  :required="true"
                  class="mt-6"
                  :rules="[required('Customer PO No.')]"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.sales_order_ship_to"
                  label="Ship To"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Ship To')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Workplace Information
                </p>
                <!-- <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
                  :rules="[required('Workplace')]"
                /> -->
                <!-- <y-autocomplete
                  v-model="payload.work_place_id"
                  :items="workplaces"
                  label="Workplace"
                  :required="true"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Workplace')]"
                /> -->
                <infinite-autocomplete
                  v-model="payload.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-200 my-1">
                  Order Information
                </p>
                <y-input
                  label="Order No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-date-picker
                  v-model="payload.sales_order_date"
                  label="Order Date"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Order Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-date-picker
                  v-model="payload.sales_order_delivery_date"
                  label="Delivery Date"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Delivery Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <y-autocomplete
                  v-model="payload.order_type_id"
                  label="Order Type"
                  :items="orderTypes"
                  :required="true"
                  class="mt-7"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Order Type')]"
                /> -->
                <infinite-autocomplete
                  v-model="payload.order_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=ORDERTYPE"
                  label="Order Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Order Type')]"
                  class="mt-7"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <y-autocomplete
                  v-model="payload.status_id"
                  label="Status"
                  :items="orderStatus"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Status')]"
                  item-title="name"
                  item-value="id"
                /> -->
                <infinite-autocomplete
                  v-model="payload.status_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=ORDERSTATUS"
                  label="Status"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Status')]"
                  class="mt-7"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 my-1">
                  TAX Information
                </p>
                <y-radio
                  v-model="payload.is_sales_order_use_vat"
                  :required="true"
                  label="Use VAT"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 my-1">
                  Currency Information
                </p>
                <!-- <y-autocomplete
                  v-model="payload.currency_id"
                  :items="currencies"
                  label="Currency Sales"
                  :required="true"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Currency Sales')]"
                /> -->
                <infinite-autocomplete
                  v-model="payload.currency_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=CURRENCY"
                  label="Currency Sales"
                  :required="true"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Currency Sales')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <dropdown-common-code
                  v-model="payload.currency_consumption_id"
                  :category-code="'CURRENCY'"
                  label="Currency Consumption"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Currency Sales')]"
                /> -->
                <!-- <y-autocomplete
                  v-model="payload.currency_consumption_id"
                  :items="currencies"
                  label="Currency Consumption"
                  :required="true"
                  class="mt-7"
                  item-title="name"
                  item-value="id"
                  :rules="[required('Currency Consumption')]"
                /> -->
                <infinite-autocomplete
                  v-model="payload.currency_consumption_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=CURRENCY"
                  label="Currency Consumption"
                  :required="true"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  class="mt-7"
                  :rules="[required('Currency Consumption')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <y-autocomplete
                  v-model="payload.sales_order_exchange_rate"
                  :items="exchangeRates"
                  label="Exchange Rate"
                  :required="true"
                  class="mt-7"
                  item-title="rate"
                  item-value="id"
                  :rules="[required('Exchange Rate')]"
                /> -->
                <y-currency
                  v-model="payload.sales_order_exchange_rate"
                  label="Exchange Rate"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Exchange Rate')]"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.sales_order_remarks"
                  label="Remark"
                  class="mt-7"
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
                      :disabled="!!payload.quo_id"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-5'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Add Product
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-quora"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="quotationModal = true"
                    >
                      Add Quotation
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <form-sales-table :units="units" />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
      <form-sales-summary
        :currencies="currencies"
        :units="units"
      />
    </v-row>

    <y-modal
      :show-modal="productModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="productModal = false"
    >
      <template #content>
        <modal-product
          :selected-product="payload.sales_order_details.map((m: { product_id: number }) => m.product_id)"
          @add-selected-product="addSelectedProduct"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="quotationModal"
      title="Quotation List"
      icon="mdi-package"
      @close-modal="quotationModal = false"
    >
      <template #content>
        <modal-quotation
          @select-quotation="selectQuotation"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useProductStore } from '~/stores/master/product.store'
import { useCustomerStore } from '~/stores/master/customer.store'
import { useExchangeRateStore } from '~/stores/master/exchange-rate.store'
import { useSalesStore } from '~/stores/sales/sales.store'
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import type { CommonCodeAutocomplete } from '~/types/master/common-code.types'
import { useQuotationStore } from '~/stores/sales/quotation.store'

const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)
const productStore = useProductStore()
const customerStore = useCustomerStore()
const excRateStore = useExchangeRateStore()
const salesStore = useSalesStore()
const { required } = useValidationRules()
const { customers } = storeToRefs(customerStore)
const { payload } = storeToRefs(salesStore)
const units = ref<Array<CommonCodeAutocomplete>>([])
const currencies = ref<Array<CommonCodeAutocomplete>>([])
// const workplaces = ref<Array<CommonCodeAutocomplete>>([])
// const orderTypes = ref<Array<CommonCodeAutocomplete>>([])
// const orderStatus = ref<Array<CommonCodeAutocomplete>>([])
const commonCodeStore = useCommonCodeStore()
const quoStore = useQuotationStore()

// watch(() => payload.value.buyer_id, async (newVal) => {
//   if (newVal) {
//     const customer = await customerStore.fetchCustomerById(newVal)

//     console.log('customer', customer)

//     payload.value.sales_order_ship_to = customer?.address || null
//   }
// })

const selectQuotation = async (id: number) => {
  await quoStore.getById(id)

  await nextTick()

  payload.value.sales_order_details = []

  quoStore.payload.quotation_details.forEach((d) => {
    payload.value.sales_order_details.push({
      key: randomString(),
      so_detail_id: null,
      plastic_type_id: Number(d?.product_plastic_type || 0),
      product_id: d.product_id,
      quo_detail_id: d?.quo_detail_id || null,
      so_detail_additional_price: d.quo_detail_additional_price,
      so_detail_discount_amount: d.quo_detail_discount_amount,
      so_detail_discount_percent: d.quo_detail_discount_percent,
      so_detail_flap: d.quo_detail_flap,
      so_detail_gusset: d.quo_detail_gusset,
      so_detail_length: d.quo_detail_length,
      so_detail_price: d.quo_detail_price,
      so_detail_price_basic: d.quo_detail_price_basic,
      so_detail_price_print: d.quo_detail_price_print,
      so_detail_price_tape: d.quo_detail_price_tape,
      so_detail_print: Number(d.quo_detail_print),
      so_detail_qty: d.quo_detail_qty,
      so_detail_remark: d.quo_detail_remark,
      so_detail_sort: d.quo_detail_sort,
      so_detail_thick: d.quo_detail_thick,
      so_detail_margin: d.quo_detail_margin_percent,
      so_detail_under_gusset: d.quo_detail_under_gusset,
      so_detail_width: d.quo_detail_width,
      unit_id: d.unit_id,
      product_plastic_type: d?.product_plastic_type || '',
      so_detail_plastic: Number(d?.quo_detail_plastic || 0),
      product_unit: '',
      product_name: d?.product_name || '',
      product_code: d?.product_code || '',
      product_sheet_double: d.product_sheet_double,
      product_seal_tape: d.product_seal_tape,
      product_print_info: `-`,
      so_detail_buyer_style: d.quo_detail_buyer_style,
      so_detail_print_price: d.quo_detail_price_print,
      so_detail_tape: d.quo_detail_price_tape,
      so_detail_print_info: d.quo_detail_print_info,
      so_detail_unit_price: d.quo_detail_unit_price,
      so_detail_qty_actual: d.quo_detail_qty,
    })
  })

  payload.value.quo_id = id

  quotationModal.value = false
}

const addSelectedProduct = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids))
  const products = await Promise.all(
    uniqueIds.map(id => productStore.getProductByIdData(id)),
  )

  products.forEach((product) => {
    if (!payload.value.sales_order_details.some((d: { product_id: number }) => d.product_id === product.product_id)) {
      payload.value.sales_order_details.push({
        key: randomString(),
        so_detail_id: null,
        plastic_type_id: product.plastic_type_id,
        product_id: product.product_id,
        quo_detail_id: null,
        so_detail_additional_price: 0,
        so_detail_discount_amount: 0,
        so_detail_discount_percent: 0,
        so_detail_flap: 0,
        so_detail_gusset: 0,
        so_detail_length: 0,
        so_detail_price: 0,
        so_detail_price_basic: product?.product_price || 0,
        so_detail_price_print: 0,
        so_detail_price_tape: product?.product_tape_price || 0,
        so_detail_print: 0,
        so_detail_qty: 0,
        so_detail_remark: null,
        so_detail_sort: 1,
        so_detail_thick: 0,
        so_detail_under_gusset: 0,
        so_detail_width: 0,
        unit_id: product.unit_id,
        product_plastic_type: product?.product_plastic_type?.common_code_name,
        so_detail_plastic: product.product_plastic,
        product_unit: product.unit?.common_code_name,
        product_name: product.product_name,
        product_code: product.product_code,
        product_sheet_double: product.product_double,
        product_seal_tape: product.product_seal_tape,
        product_print_info: `'${product.product_print}'`,
        so_detail_buyer_style: null,
        so_detail_print_price: 0,
        so_detail_tape: 0,
        so_detail_print_info: null,
        so_detail_unit_price: 0,
        so_detail_qty_actual: 0,
      })
    }
  })

  await nextTick()

  productModal.value = false
}

onMounted(async () => {
  customerStore.filter.page = 1
  customerStore.filter.limit = 100
  customerStore.filter.search = ''

  const [_, _1, resUnits, resCurrencies] = await Promise.all([
    customerStore.getCustomers(),
    excRateStore.fetchExchangeRates(),
    commonCodeStore.getCommonCodeByName('UNIT'),
    commonCodeStore.getCommonCodeByName('CURRENCY'),
    // commonCodeStore.getCommonCodeByName('WORKPLACE'),
    // commonCodeStore.getCommonCodeByName('ORDERTYPE'),
    // commonCodeStore.getCommonCodeByName('ORDERSTATUS'),
  ])

  await nextTick()

  // workplaces.value = res[2].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  units.value = resUnits.map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  currencies.value = resCurrencies.map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  // orderTypes.value = res[5].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  // orderStatus.value = res[6].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
})
</script>
