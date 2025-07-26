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
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <y-autocomplete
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
                class="pr-3 pb-2"
              >
                <y-autocomplete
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
                class="pr-3 pb-2"
              >
                <y-input
                  label="Customer PO No."
                  :required="true"
                  class="mt-6"
                  :rules="[required('Customer PO No.')]"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Ship To"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Ship To')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Workplace Information
                </p>
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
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
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Order Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Order Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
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
                class="pr-3 pb-2"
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
                class="pr-3 pb-2"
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
                class="pr-3 pb-2"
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
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Currency Information
                </p>
                <dropdown-common-code
                  :category-code="'CURRENCY'"
                  :required="true"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <dropdown-common-code
                  :category-code="'CURRENCY'"
                  label="Currency Sales"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Currency Sales')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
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
                class="pr-3 pb-2"
              >
                <y-input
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
            <y-row>
              <y-col cols="12">
                <div
                  v-for="(d, i) in ['USD', 'IDR']"
                  :key="i"
                  class="grid grid-cols-5 gap-3"
                  :class="{ 'mb-2': i !== 2 }"
                >
                  <card-summary
                    :title="`Total Qty (${d})`"
                    value="10"
                  />
                  <card-summary
                    :title="`Subtotal (${d})`"
                    value="10"
                  />
                  <card-summary
                    :title="`Disc. (${d})`"
                    value="10"
                  />
                  <card-summary
                    :title="`VAT (${d})`"
                    value="10"
                  />
                  <card-summary
                    :title="`Grandtotal (${d})`"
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
          :prop-selected-product="[]"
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

const { required } = useValidationRules()
const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)
const productStore = useProductStore()
const customerStore = useCustomerStore()
const excRateStore = useExchangeRateStore()

const { customers } = storeToRefs(customerStore)
const { exchangeRates } = storeToRefs(excRateStore)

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
    // if (!payload.value.quotation_details.some((d: { product_id: number }) => d.product_id === id)) {
    const res = await productStore.getProductByIdData(id)

    await nextTick()

    console.log('res', res)

    // payload.value.quotation_details.push({
    //   key: randomString(),
    //   product_code: res.data.product_code || '',
    //   product_name: res.data.product_name || '',
    //   product_unit: res.data?.product_unit?.common_code_name,
    //   product_plastic_type: res.data?.product_plastic_type?.common_code_name,
    //   product_plastic_type_price: res.data?.product_plastic_type_price || res.data?.product_plastic_type?.common_code_number_value_1 || 0,
    //   product_sheet_double: res.data?.product_double || false,
    //   product_seal_tape: res.data.product_seal_tape || false,
    //   product_id: id,
    //   quo_detail_id: null,
    //   quo_detail_additional_price: 0,
    //   quo_detail_buyer_style: null,
    //   quo_detail_discount_amount: 0,
    //   quo_detail_discount_percent: 0,
    //   quo_detail_flap: 0,
    //   quo_detail_gusset: 0,
    //   quo_detail_length: 0,
    //   quo_detail_margin_percent: 0,
    //   quo_detail_price: res.data.product_price || 0,
    //   quo_detail_price_basic: res.data.product_price || 0,
    //   quo_detail_price_modal: res.data.product_price || 0,
    //   quo_detail_price_unit: res.data.product_price || 0,
    //   quo_detail_price_print: 0,
    //   quo_detail_price_tape: 0,
    //   quo_detail_print: parseInt((res.data.product_print || '0')?.toString()),
    //   quo_detail_qty: 0,
    //   quo_detail_remark: null,
    //   quo_detail_sort: 0,
    //   quo_detail_thick: 0,
    //   quo_detail_under_gusset: 0,
    //   quo_detail_width: 0,
    // })
    // }
  })

  await nextTick()

  productModal.value = false
}

onMounted(async () => {
  await Promise.all([
    // commonCodeStore.getCommonCodes(),
    customerStore.getCustomers(),
    excRateStore.fetchExchangeRates(),
  ])
})
</script>
