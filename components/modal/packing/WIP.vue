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
              v-model="filters.category"
              label="Category"
              category-code="CATEGORY"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <y-autocomplete
              v-model="filters.type"
              label="Type"
              :items="[
                'Small Size',
                'Medium Size',
                'Large',
                'Transparent',
                'Reinforced',
              ]"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <dropdown-common-code
              v-model="filters.group"
              label="Group"
              category-code="GROUP"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <dropdown-common-code
              v-model="filters.subGroup"
              label="Sub Group"
              category-code="SUBGROUP"
              hide-details
            />
          </y-col>
          <y-col cols="2">
            <y-input
              v-model="filters.search"
              label="Global Search"
              hide-details
            />
          </y-col>
          <y-col cols="6">
            <div class="flex justify-start gap-2">
              <v-btn
                color="grey-lighten-2"
                prepend-icon="mdi-magnify"
                elevation="0"
                :loading="loading"
                @click="fetchData"
              >
                Search
              </v-btn>

              <v-btn
                color="grey-darken-1"
                prepend-icon="mdi-refresh"
                elevation="0"
                :loading="loading"
                @click="clearFilters"
              >
                Clear
              </v-btn>
            </div>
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
          :headers="headers"
          :items="products"
          :items-length="totalItems"
          :loading="loading"
          :items-per-page="pagination.itemsPerPage"
          :page="pagination.page"
          item-value="id"
          show-select
          @update:page="
            (page) => {
              pagination.page = page
              fetchData()
            }
          "
          @update:items-per-page="
            (n) => {
              pagination.itemsPerPage = n
              pagination.page = 1
              fetchData()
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
          <v-btn color="primary">
            ADD
          </v-btn>
          <v-btn class="ml-2">
            CANCEL
          </v-btn>
        </div>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { Product } from '~/types/master/product.types'

const props = defineProps({
  isOpen: Boolean,
})
const emit = defineEmits(['update:isOpen', 'selected'])

const loading = ref(false)
const products = ref<Product[]>([])
const selectedItems = ref<Product[]>([])
const totalItems = ref(0)

const pagination = reactive({
  page: 1,
  itemsPerPage: 10,
})

const filters = reactive({
  category: '',
  type: '',
  group: '',
  subGroup: '',
  search: '',
})

const headers = [
  { title: 'Group', key: 'group', sortable: true },
  { title: 'Customer PO No.', key: 'customer_po_no', sortable: true },
  { title: 'Product Code', key: 'product_code', sortable: true },
  { title: 'Product Name', key: 'product_name', sortable: true },
  { title: 'Description', key: 'description', sortable: true },
  { title: 'Unit', key: 'unit', sortable: true },
  { title: 'Qty FG', key: 'qty_fg', sortable: true },
  { title: 'Qty Delivery', key: 'qty_delivery', sortable: true },
  { title: 'Qty Balance', key: 'qty_balance', sortable: true },
]

const toggleItem = (item: Product) => {
  const index = selectedItems.value.findIndex(
    i => i.product_id === item.product_id,
  )
  if (index !== -1) selectedItems.value.splice(index, 1)
  else selectedItems.value.push(item)
}

const fetchData = async () => {
  loading.value = true
  try {
    totalItems.value = 10 // total from server
  }
  finally {
    loading.value = false
  }
}

const clearFilters = () => {
  Object.assign(filters, {
    category: '',
    type: '',
    group: '',
    subGroup: '',
    search: '',
  })
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>
