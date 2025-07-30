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
                <y-autocomplete
                  v-model="payload.buyer_id"
                  label="Customer"
                  :items="customers"
                  :required="true"
                  item-title="companyName"
                  item-value="id"
                  :rules="[required('Customer')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-autocomplete
                  v-model="payload.brand_id"
                  label="Brand"
                  :items="customers"
                  :required="true"
                  class="mt-6"
                  item-title="companyName"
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
                <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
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
                <y-autocomplete
                  label="Order Type"
                  :items="['ORDER']"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Order Type')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-autocomplete
                  label="Status"
                  :items="['IN PROGRESS', 'COMPLETED', 'CANCELLED']"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Status')]"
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
                  v-model="isActive"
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
                <dropdown-common-code
                  v-model="payload.currency_id"
                  :category-code="'CURRENCY'"
                  :required="true"
                  :rules="[required('Currency')]"
                  label="Currency"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <dropdown-common-code
                  v-model="payload.currency_consumption_id"
                  :category-code="'CURRENCY'"
                  label="Currency Sales"
                  :required="true"
                  class="mt-7"
                  :rules="[required('Currency Sales')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-autocomplete
                  v-model="payload.sales_order_exchange_rate"
                  :items="exchangeRates"
                  label="Exchange Rate"
                  :required="true"
                  class="mt-7"
                  item-title="rate"
                  item-value="id"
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
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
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
                      @click="addDummy"
                    >
                      Add Quotation
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <form-sales-table />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
      <form-sales-summary />
    </v-row>

    <y-modal
      :show-modal="productModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="productModal = false"
    >
      <template #content>
        <modal-product
          :prop-selected-product="payload.sales_order_details.map((m: { product_id: number }) => m.product_id)"
          @add-selected-product="addSelected"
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

const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)
const productStore = useProductStore()
const customerStore = useCustomerStore()
const excRateStore = useExchangeRateStore()
const salesStore = useSalesStore()
const { required } = useValidationRules()
const { customers } = storeToRefs(customerStore)
const { exchangeRates } = storeToRefs(excRateStore)
const { payload } = storeToRefs(salesStore)

watch(() => payload.value.buyer_id, async (newVal) => {
  if (newVal) {
    const customer = await customerStore.fetchCustomerById(newVal)

    payload.value.sales_order_ship_to = customer?.address || null
  }
})

const addSelected = async (ids: number[]) => {
  ids.forEach(async (id) => {
    if (!payload.value.sales_order_details.some((d: { product_id: number }) => d.product_id === id)) {
      const res = await productStore.getProductByIdData(id)

      await nextTick()

      console.log('res', res)

      payload.value.sales_order_details.push({
        key: randomString(),
        so_detail_id: null,
        plastic_type_id: res.data.plastic_type_id,
        product_id: res.data.product_id,
        quo_detail_id: null,
        so_detail_additional_price: 0,
        so_detail_discount_amount: 0,
        so_detail_discount_percent: 0,
        so_detail_flap: 0,
        so_detail_gusset: 0,
        so_detail_length: 0,
        so_detail_price: 0,
        so_detail_price_basic: 0,
        so_detail_price_print: 0,
        so_detail_price_tape: 0,
        so_detail_print: 0,
        so_detail_qty: 0,
        so_detail_remark: null,
        so_detail_sort: 0,
        so_detail_thick: 0,
        so_detail_under_gusset: 0,
        so_detail_width: 0,
        unit_id: 0,
        product_plastic_type: '',
        product_plastic_type_price: 1,
        product_unit: '',
        product_name: '',
        product_code: '',
        product_sheet_double: res.data.product_double,
        product_seal_tape: res.data.product_seal_tape,
        so_detail_buyer_style: '',
        so_detail_print_price: 0,
        so_detail_tape: 0,
      })
    }
  })

  await nextTick()

  productModal.value = false
}

const addDummy = () => {
  payload.value.sales_order_details.push({
    key: randomString(),
    so_detail_id: null,
    quo_detail_id: null,
    product_id: 0,
    plastic_type_id: 0,
    so_detail_additional_price: 0,
    so_detail_discount_amount: 0,
    so_detail_discount_percent: 0,
    so_detail_flap: 0,
    so_detail_gusset: 0,
    so_detail_length: 0,
    so_detail_price: 0,
    so_detail_price_basic: 0,
    so_detail_price_print: 0,
    so_detail_price_tape: 0,
    so_detail_print: 0,
    so_detail_qty: 0,
    so_detail_remark: null,
    so_detail_sort: 0,
    so_detail_thick: 0,
    so_detail_under_gusset: 0,
    so_detail_width: 0,
    unit_id: 0,
    product_plastic_type: '',
    product_plastic_type_price: 1,
    product_unit: 'PCS',
    product_name: '',
    product_code: '',
    product_sheet_double: false,
    product_seal_tape: false,
    so_detail_buyer_style: '',
    so_detail_print_price: 0,
    so_detail_tape: 0,
    so_detail_attachment: null,
    so_detail_plastic_mass: 0,
    so_detail_qty_actual: 0,
    so_detail_unit_price: 0,
  })
}

onMounted(async () => {
  await Promise.all([
    customerStore.getCustomers(),
    excRateStore.fetchExchangeRates(),
  ])
})
</script>
