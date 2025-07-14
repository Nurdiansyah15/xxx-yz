<template>
  <v-form>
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
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200">
                  Supplier Information
                </p>
                <y-autocomplete
                  label="Supplier"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Delivery To"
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
                  label="Workplace"
                  :items="[]"
                  :required="true"
                  class="mt-5"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200">
                  Purchase Information
                </p>
                <y-input
                  label="Purchase No."
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Purchase Date"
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
                <p class="text-zinc-700 dark:text-zinc-300">
                  Currency Information
                </p>
                <y-autocomplete
                  label="Currency"
                  :items="['IDR', 'USD']"
                  :required="true"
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
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-300">
                  Payment Terms Information
                </p>
                <y-autocomplete
                  label="Payment Terms"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-300">
                  TAX Information
                </p>
                <y-autocomplete
                  label="PPH"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-radio
                  v-model="isActive"
                  :required="true"
                  label="Use VAT"
                  class="mt-4"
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
                    @click="productModal = true"
                  >
                    Add Material
                  </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="32vh"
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
                  class="grid grid-cols-6 gap-3"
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
                    :title="`PPH (${d})`"
                    value="0"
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
      :show-modal="materialModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="materialModal = false"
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
const materialModal = ref(false)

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
