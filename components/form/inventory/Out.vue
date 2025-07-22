<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Inventory Out Information"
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
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Inventory Out Information
                </p>
                <y-input
                  label="Out No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Ingoing Date"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Ingoing Type"
                  :required="true"
                  class="mt-6"
                  :items="[]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  DO Information
                </p>
                <y-autocomplete
                  label="DO No."
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="DO Date"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Invoice Information
                </p>
                <y-input
                  label="Invoice No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Invoice Date"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Document Information
                </p>
                <y-input
                  label="AJU No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Document No."
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Document Type"
                  :items="[]"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Document Date"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Doc Destination Information
                </p>
                <y-autocomplete
                  :required="true"
                  label="Doc. Destination"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Warehouse"
                  :items="[]"
                  :required="true"
                  class="mt-6"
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
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Currency"
                  :items="[]"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Remark"
                  class="mt-6"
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
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card
          title="Material Information"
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
                      Material Request
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Inventory IN
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-quora"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="quotationModal = true"
                    >
                      Master Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="23vh"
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
import type { Thead } from '~/types/ui/thead-table.types'

const isActive = ref(true)
const theme = useTheme()
const productModal = ref(false)
const quotationModal = ref(false)

const thead = ref<(string | Thead)[]>([
  '#', 'Reference', 'Customer PO No.', 'Customer Name',
  {
    text: 'Product Information',
    children: ['Product Code', 'Product Name', 'Unit'],
  },
  {
    text: 'Document Pabean Information',
    children: ['AJU No.', 'Document No.', 'Document Type', 'Document Date'],
  },
  'HS Code', 'Request Qty', 'Balance Qty', 'Remark',
])
</script>
