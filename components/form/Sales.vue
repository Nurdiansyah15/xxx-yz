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
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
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
                  class="mt-6"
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
                  class="mt-6"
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
                  class="mt-6"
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
                  class="mt-6"
                  :rules="[required('Status')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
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
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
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
                  v-model="payload.currency_sales_id"
                  :category-code="'CURRENCY'"
                  label="Currency Sales"
                  :required="true"
                  class="mt-6"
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
                  class="mt-6"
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
                      @click="quotationModal = true"
                    >
                      Quotation
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="20vh"
                >
                  <template #tbody>
                    <tr
                      v-for="(d, i) in payload.sales_order_details"
                      :key="i"
                    >
                      <td>{{ i + 1 }}</td>
                      <td>PRODUCT</td>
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
            <y-row>
              <y-col cols="12">
                <div
                  v-for="(d, i) in commonCodes"
                  :key="i"
                  class="grid grid-cols-5 gap-3"
                  :class="{ 'mb-2': i !== 2 }"
                >
                  <template v-if="i === 0">
                    <card-summary
                      title="Total Qty"
                      :value="0"
                    />
                  </template>
                  <template v-else>
                    <div />
                  </template>
                  <card-summary
                    :title="`Subtotal (${d.name})`"
                    value="10"
                  />
                  <card-summary
                    :title="`Disc. (${d.name})`"
                    value="10"
                  />
                  <card-summary
                    :title="`VAT (${d.name})`"
                    value="10"
                  />
                  <card-summary
                    :title="`Grandtotal (${d.name})`"
                    value="101232"
                    variant="primary"
                  />
                </div>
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
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import { useSalesStore } from '~/stores/sales/sales.store'

const { required } = useValidationRules()
const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)
const productStore = useProductStore()
const customerStore = useCustomerStore()
const excRateStore = useExchangeRateStore()
const commonCodeStore = useCommonCodeStore()
const salesStore = useSalesStore()
const { customers } = storeToRefs(customerStore)
const { exchangeRates } = storeToRefs(excRateStore)
const { codes: commonCodes } = storeToRefs(commonCodeStore)
const { payload } = storeToRefs(salesStore)

const thead = [
  '#', 'Reference', 'Buyer Style',
  {
    text: 'Product Information',
    children: ['Product Code', 'Product Name', 'Unit'],
  }, 'Print Info', 'Plastic Mass',
  {
    text: 'Spec.',
    children: ['Thick', 'Width', 'Gusset', 'Length', 'Flap', 'Under Gusset', 'Tape', 'Print'],
  }, 'Con/KG',
  {
    text: 'Consumption/Modal',
    children: ['Basic Price/KG', 'Price Tape', 'Price Print', 'Additional Price'],
  },
  'Price Modal', 'Margin', 'Unit Price', 'Disc.', 'Subtotal', 'Qty', 'Total Price', 'Remark', 'Action',
]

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
        product_plastic_type_price: 0,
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

onMounted(async () => {
  commonCodeStore.filter.common_category_code = 'CURRENCY'
  commonCodeStore.filter.page = 1
  commonCodeStore.filter.limit = 100

  await Promise.all([
    // commonCodeStore.getCommonCodes(),
    customerStore.getCustomers(),
    excRateStore.fetchExchangeRates(),
    commonCodeStore.getCommonCodes(),
  ])
})
</script>
