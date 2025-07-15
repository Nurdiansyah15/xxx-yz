<template>
  <v-form>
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
                <p class="text-zinc-700 dark:text-zinc-200">
                  Customer Information
                </p>
                <y-autocomplete
                  label="Customer"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Brand"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Customer PO No."
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Ship To"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200">
                  Workplace Information
                </p>
                <y-autocomplete
                  label="Workplace"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200">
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
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Delivery Date"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Order Type"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Status"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-300">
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
                <p class="text-zinc-700 dark:text-zinc-300">
                  Currency Information
                </p>
                <y-autocomplete
                  label="Currency Consumption"
                  :items="['IDR', 'USD']"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Currency Sales"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                  :required="true"
                  class="mt-5"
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
            <y-tab
              :tabs="[
                { name: 'Product', onClick: () => setActive('Product') },
                { name: 'Remark', onClick: () => setActive('Remark') },
              ]"
              :active-name="activeTabName"
            />

            <template v-if="activeTabName === 'Product'">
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
            <template v-else>
              <y-row>
                <y-col cols="4">
                  <y-input
                    label="Remark"
                    class="mt-1"
                  />
                </y-col>
              </y-row>
            </template>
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
      :show-modal="quotationModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="quotationModal = false"
    >
      <template #content>
        <modal-product />
      </template>
    </y-modal>
  </v-form>
</template>

<script lang="ts" setup>
import type { ActiveTab } from '~/types/ui/active-tab.types'

const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)
const activeTabName = ref<ActiveTab>('Product')

const setActive = (name: ActiveTab) => {
  activeTabName.value = name
}

const thead = [
  '#', 'Buyer Code', 'Product Code', 'Product Name', 'Unit', 'Print Info', 'Plastic Type',
  {
    text: 'Spec.',
    children: ['Thick', 'Width', 'Gusset', 'Length', 'Flap', 'Under Gusset', 'Tape', 'Print'],
  }, 'Consumption/KG',
  {
    text: 'Consumption/Modal',
    children: ['Basic Price/KG', 'Price Tape', 'Price Print', 'Additional Price'],
  },
  'Price Modal', 'Margin', 'Unit Price', 'Disc.', 'Subtotal', 'Qty', 'Total Price', 'Remark',
  {
    text: 'Sales',
    children: ['Unit Price', 'Total Sales'],
  },
  'File Attachment',
  'Remark', 'Action',
]
</script>
