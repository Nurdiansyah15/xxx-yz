<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Request Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Req. Material No."
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Request Date"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Workplace"
                  :items="['CURUG', 'KBN']"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Request To"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  v-model="userName"
                  label="Request Staff"
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Remark"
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
                  <div class="flex justify-end gap-2">
                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Sales Order
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Master Material
                    </v-btn>
                  </div>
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
import { useAuthStore } from '~/stores/auth/auth.store'

const theme = useTheme()
const productModal = ref(false)
const auth = useAuthStore()

const userName = computed(() => auth.user?.user_name || 'N/A')

const thead = [
  '#', 'Reference', 'Customer PO No.', 'Customer Name',
  {
    text: 'Product Information',
    children: ['Product Code', 'Product Name', 'Unit'],
  },
  {
    text: 'Material Information',
    children: ['Item Code', 'Item Name', 'Unit'],
  },
  'Consumption', 'Request Qty', 'Balance Qty', 'Remark',
]
</script>
