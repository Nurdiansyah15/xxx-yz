<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Quotation Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-200">
                  Customer Information
                </p>
                <y-autocomplete
                  label="Customer"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Brand"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-200">
                  Quotation Information
                </p>
                <y-input
                  label="Quotation No."
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  label="Quotation Date"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  label="Expired Date"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300">
                  TAX Information
                </p>
                <y-radio
                  v-model="isActive"
                  :required="true"
                  label="Use VAT"
                />
              </y-col>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300">
                  Currency Information
                </p>
                <y-autocomplete
                  label="Currency"
                  :items="['IDR', 'USD']"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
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
                <y-table
                  :thead="thead"
                  height="31vh"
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
                  <div class="bg-zinc-100 dark:bg-zinc-600 py-1 rounded px-2 items-center">
                    <div class="flex justify-between">
                      <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
                        Total Qty
                      </p>
                      <p>123</p>
                    </div>
                  </div>
                  <div class="bg-zinc-100 dark:bg-zinc-600 py-1 rounded px-2 items-center">
                    <div class="flex justify-between">
                      <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
                        Subtotal ({{ d }})
                      </p>
                      <p>11.509</p>
                    </div>
                  </div>
                  <div class="bg-zinc-100 dark:bg-zinc-600 py-1 rounded px-2 items-center">
                    <div class="flex justify-between">
                      <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
                        Discount ({{ d }})
                      </p>
                      <p>0</p>
                    </div>
                  </div>
                  <div class="bg-zinc-100 dark:bg-zinc-600 py-1 rounded px-2 items-center">
                    <div class="flex justify-between">
                      <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
                        VAT ({{ d }})
                      </p>
                      <p>8.00</p>
                    </div>
                  </div>
                  <div class="bg-blue-600 dark:bg-blue-500 text-zinc-100 py-1 rounded px-2 items-center">
                    <div class="flex justify-between">
                      <p class="font-semibold text-sm mb-1 text-zinc-100 dark:text-zinc-200">
                        Grandtotal ({{ d }})
                      </p>
                      <p>1.256.99</p>
                    </div>
                  </div>
                </div>
                <!-- <div class="flex justify-end gap-3">
                  <div class="flex flex-col">
                    <div class="bg-zinc-100 dark:bg-zinc-600 p-1 rounded-t flex justify-between w-72 py-2 px-3">
                      <div>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
                          Total Qty
                        </p>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-200">
                          Subtotal (USD)
                        </p>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-200">
                          Discount (USD)
                        </p>
                        <p class="font-semibold text-sm text-zinc-700 dark:text-zinc-200">
                          VAT (USD)
                        </p>
                      </div>
                      <div>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          20
                        </p>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          11.509
                        </p>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          8.00
                        </p>
                        <p class="text-right text-zinc-700 dark:text-zinc-200">
                          1.256.99
                        </p>
                      </div>
                    </div>
                    <div class="bg-blue-600 dark:bg-blue-500 rounded-b py-2 px-3 text-zinc-100 font-semibold">
                      <div class="flex justify-between">
                        <p>Grandtotal (USD)</p>
                        <p class="text-right">
                          1.256.99
                        </p>
                      </div>
                    </div>
                  </div>

                  <div class="flex flex-col">
                    <div class="bg-zinc-100 dark:bg-zinc-600 p-1 rounded-t flex justify-between w-72 py-2 px-3">
                      <div>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-200">
                          Total Qty
                        </p>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-200">
                          Subtotal (IDR)
                        </p>
                        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-200">
                          Discount (IDR)
                        </p>
                        <p class="font-semibold text-sm text-zinc-700 dark:text-zinc-200">
                          VAT (IDR)
                        </p>
                      </div>
                      <div>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          20
                        </p>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          11.509
                        </p>
                        <p class="text-right mb-1 text-zinc-700 dark:text-zinc-200">
                          8.00
                        </p>
                        <p class="text-right text-zinc-700 dark:text-zinc-200">
                          1.256.99
                        </p>
                      </div>
                    </div>
                    <div class="bg-blue-600 dark:bg-blue-500 rounded-b py-2 px-3 text-zinc-100 font-semibold">
                      <div class="flex justify-between">
                        <p>Grandtotal (IDR)</p>
                        <p class="text-right">
                          1.256.99
                        </p>
                      </div>
                    </div>
                  </div>
                </div> -->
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
  </v-form>
</template>

<script lang="ts" setup>
const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)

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
]
</script>
