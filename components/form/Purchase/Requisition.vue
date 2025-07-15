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
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Request Information
                </p>
                <y-autocomplete
                  label="Workplace"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-date-picker
                  label="Request Date"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-input
                  label="Request No"
                  :required="true"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="3"
              >
                <y-input
                  label="Request To"
                  :required="true"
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
                      prepend-icon="mdi-web"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Global Need
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-mini-sd"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Minimum Stock
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-basket"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="productModal = true"
                    >
                      Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="30vh"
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
const theme = useTheme()
const productModal = ref(false)
const materialModal = ref(false)

const thead = [
  '#', 'Reference ID', 'Customer PO No.', 'Product Code', 'Product Name', 'Unit', 'Item Code', 'Reference Qty', 'Reference Qty', 'Request Qty', 'Action',
]
</script>
