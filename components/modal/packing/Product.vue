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
          <span class="text-lg font-semibold">Master Product</span>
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
            <dropdown-common-code
              label="Category"
              category-code="CATEGORY"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <y-autocomplete
              label="Type"
              :items="['admin', 'user', 'guest']"
            />
          </y-col>
          <y-col cols="2">
            <dropdown-common-code
              label="Group"
              category-code="GROUP"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <dropdown-common-code
              label="Subgroup"
              category-code="SUBGROUP"
              hide-details
            />
          </y-col>

          <y-col cols="2">
            <y-input label="Search" />
          </y-col>
        </y-row>
        <v-data-table-server
          class="rounded"
          density="comfortable"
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
          :headers="productHeaders"
          :items="products.data"
          :items-length="products.data.length"
          :loading="loading"
          item-value="product_id"
          show-select
          @update:page="
            (page) => {
              params.page = page;
              productStore.getAllProducts();
            }
          "
          @update:items-per-page="
            (n) => {
              params.limit = n;
              params.page = 1;
              productStore.getAllProducts();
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
const { products, params, loading } = storeToRefs(productStore)
const props = defineProps({
  isOpen: Boolean,
})

const emit = defineEmits(['update:isOpen', 'selected'])

const closeDialog = () => {
  emit('update:isOpen', false)
}
// const totalItems = ref(0)
const selectedItems = ref<Product[]>([])

const productHeaders = [
  { title: 'Product Code', key: 'product_code', align: 'start', sortable: true },
  { title: 'Product Name', key: 'product_name', align: 'start', sortable: true },
  {
    title: 'Category',
    key: 'product_category.common_code_name',
    align: 'start',
    sortable: true,
  },
  {
    title: 'Type',
    key: 'product_type.common_code_name',
    align: 'start',
    sortable: true,
  },
  {
    title: 'Group',
    key: 'product_group.common_code_name',
    align: 'start',
    sortable: true,
  },
  {
    title: 'Sub Group',
    key: 'product_sub_group.common_code_name',
    align: 'start',
    sortable: true,
  },
  {
    title: 'HS Code',
    key: 'product_hs_code.common_code_name',
    align: 'start',
    sortable: true,
  },
  { title: 'Description', key: 'description', align: 'start', sortable: true },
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
