<template>
  <div>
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
                  @click="purchaseOrderModal = true"
                >
                  Purchase Order
                </v-btn>

                <v-btn
                  prepend-icon="mdi-package"
                  density="compact"
                  :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                  elevation="0"
                  @click="materialModal = true"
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
    <y-modal
      :show-modal="purchaseOrderModal"
      title="Purchase Order List"
      icon="mdi-package"
      @close-modal="purchaseOrderModal = false"
    >
      <template #content>
        <modal-purchase-order
          :selected-purchase-order="[]"
          @add-selected="selectPurchaseOrder"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="materialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="[]"
          @add-selected-material="selectMaterial"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialStore } from '~/stores/master/material.store'
import { usePurchaseOrderStore } from '~/stores/purchase/purchase-order.store'
import type { Thead } from '~/types/ui/thead-table.types'

const materialStore = useMaterialStore()
const purchaseOrderStore = usePurchaseOrderStore()
const purchaseOrderModal = ref(false)
const materialModal = ref(false)
const theme = useTheme()
const thead = ref<(string | Thead)[]>([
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
])

const selectMaterial = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids))
  const promises = uniqueIds.map(id => materialStore.getByIdData(id))

  const materials = await Promise.all(promises)
  console.log('materials', materials)
  materialModal.value = false
}

const selectPurchaseOrder = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids))
  const promises = uniqueIds.map(id => purchaseOrderStore.getByIdData(id))

  const purchaseOrders = await Promise.all(promises)
  console.log('purchaseOrders', purchaseOrders)
  purchaseOrderModal.value = false
}
</script>
