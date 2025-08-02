<template>
  <v-dialog
    :model-value="props.isOpen"
    max-width="1200px"
    max-height="700px"
    persistent
    @update:model-value="(val) => emit('update:isOpen', val)"
  >
    <v-card>
      <v-card-title>
        <div class="flex justify-between w-full">
          <span class="text-lg font-semibold">List Sales Order</span>
          <v-btn
            size="sm"
            icon="mdi-close"
            @click="emit('update:isOpen', false)"
          />
        </div>
      </v-card-title>

      <v-container fluid>
        <y-row>
          <y-col cols="2">
            <y-input label="Customer" />
          </y-col>
          <y-col cols="2">
            <y-input label="Brand Name" />
          </y-col>
          <y-col cols="2">
            <y-input label="Order No" />
          </y-col>
          <y-col cols="2">
            <y-input label="Search" />
          </y-col>
        </y-row>
        <v-data-table-server
          class="rounded"
          density="compact"
          sticky
          :header-props="{
            class:
              'bg-primary text-white whitespace-nowrap border border-zinc-30',
          }"
          :row-props="{
            class: 'whitespace-nowrap border-b border-zinc-200',
          }"
          :cell-props="{
            class: 'border-x border-zinc-200 px-2 py-2',
          }"
          :height="'47vh'"
          :headers="headers"
          :items="[]"
          :loading="loading"
          :items-length="totalItems"
          item-value="product_id"
          show-select
          @update:page="
            (page) => {
              params.page = page
              productStore.getAllProducts()
            }
          "
          @update:items-per-page="
            (n) => {
              params.limit = n
              params.page = 1
              productStore.getAllProducts()
            }
          "
        >
          <template #[`item.select`]="{ item }">
            <v-checkbox
              :model-value="selectedItems.includes(item)"
              density="compact"
              hide-details
              @update:model-value="toggleItem(item)"
            />
          </template>
        </v-data-table-server>

        <div class="flex justify-end mt-2">
          <v-btn
            color="primary"
            @click="closeDialog"
          >
            ADD
          </v-btn>
          <v-btn
            class="ml-2"
            @click="closeDialog"
          >
            CANCEL
          </v-btn>
        </div>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { useProductStore } from '@/stores/master/product.store'
import type { Product } from '~/types/master/product.types'

const productStore = useProductStore()
const { params, loading } = storeToRefs(productStore)
const props = defineProps({
  isOpen: Boolean,
})

const emit = defineEmits(['update:isOpen', 'selected'])

const closeDialog = () => {
  emit('update:isOpen', false)
}
const totalItems = ref(0)
const selectedItems = ref<Product[]>([])

const headers = [
  {
    title: 'Customer',
    key: 'customer',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Brand Name',
    key: 'brand',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Order No',
    key: 'orderNo',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Order Date',
    key: 'orderDate',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Delivery Date',
    key: 'deliveryDate',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Subtotal',
    key: 'subtotal',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Discount',
    key: 'discount',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Vat',
    key: 'vat',
    align: 'center',
    sortable: false,
  },
  {
    title: 'Gran Total',
    key: 'grandTotal',
    align: 'center',
    sortable: false,
  },
]

const toggleItem = (item: Product) => {
  const index = selectedItems.value.findIndex(
    i => i.product_id === item.product_id,
  )
  if (index >= 0) {
    selectedItems.value.splice(index, 1)
  }
  else {
    selectedItems.value.push(item)
  }
}

// const submitSelection = () => {
//   console.log('Selected products:', selectedItems.value)
//   closeDialog()
// }

onMounted(async () => {
  await productStore.clear()
})
</script>
