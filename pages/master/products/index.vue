<template>
  <main>
    <master-tab />

    <page-header
      title="Products"
      subtitle="List of products"
      :actions="[
        {
          icon: 'mdi-file-export',
          label: 'Export',
          color: 'teal',
          to: '/master/products/export',
        },
        {
          icon: 'mdi-file-upload',
          label: 'Upload',
          color: 'secondary',
          to: '/master/products/upload',
        },
        {
          icon: 'mdi-plus',
          label: 'Create',
          color: 'primary',
          to: '/master/products/create',
        },
      ]"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="showFilterCard = !showFilterCard"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.category_id"
                  label="Category"
                  category-code="CATEGORY"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.type_id"
                  label="Type"
                  category-code="TYPE"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.group_id"
                  label="Group"
                  category-code="GROUP"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.sub_group_id"
                  label="Subgroup"
                  category-code="SUBGROUP"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.hs_code_id"
                  label="HS Code"
                  category-code="HSCODE"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.unit_id"
                  label="Unit"
                  category-code="UNIT"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.currency_id"
                  label="Currency"
                  category-code="CURRENCY"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.plastic_type_id"
                  label="Plastic Type"
                  category-code="TYPE"
                  hide-details
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.product_code"
                  label="Product Code"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.product_name"
                  label="Product Name"
                />
              </y-col>
              <y-col cols="4">
                <y-input
                  v-model="params.search"
                  label="Search"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-2 pb-0"
              >
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="productStore.getAllProducts"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="productStore.clear"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List Products"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="rounded"
              density="compact"
              sticky
              :header-props="{
                class:
                  'bg-primary text-white whitespace-nowrap border border-zinc-30',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              :height="showFilterCard ? '55vh' : '38vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="products.data"
              :items-length="products.meta.total"
              item-value="product_id"
              fixed-header
              :loading="loading"
              @dblclick:row="dbClick"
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
              <template #[`item.is_product_active`]="{ item }">
                <y-chip :is-active="item.is_product_active" />
              </template>
              <template #[`item.product_double`]="{ item }">
                <y-chip
                  :is-active="item.product_double"
                  :text="['Yes', 'No']"
                />
              </template>
              <template #[`item.product_zipper`]="{ item }">
                <y-chip
                  :is-active="item.product_zipper"
                  :text="['Yes', 'No']"
                />
              </template>
              <template #[`item.product_seal_tape`]="{ item }">
                <y-chip
                  :is-active="item.product_seal_tape"
                  :text="['Yes', 'No']"
                />
              </template>
              <template #[`item.product_price`]="{ item }">
                {{ formatNumber(item.product_price) }}
              </template>
              <template #[`item.product_plastic`]="{ item }">
                {{ formatNumber(item.product_plastic) }}
              </template>
              <template #[`item.product_tape_price`]="{ item }">
                {{ formatNumber(item.product_tape_price) }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useProductStore } from '~/stores/master/product.store'
import type { DbClick } from '~/types/ui/dbclick.types'

const productStore = useProductStore()
const { products, params, loading } = storeToRefs(productStore)

const showFilterCard = ref(false)

const headers = ref([
  {
    title: 'Category',
    key: 'category.common_code_name',
    sortable: false,
  },
  { title: 'Type', key: 'type.common_code_name', sortable: false },
  { title: 'Group', key: 'group.common_code_name', sortable: false },
  {
    title: 'Subgroup',
    key: 'sub_group.common_code_name',
    sortable: false,
  },
  { title: 'HS Code', key: 'hs_code.common_code_name', sortable: false },
  { title: 'Product Code', key: 'product_code', sortable: false },
  { title: 'Product name', key: 'product_name', sortable: false },
  { title: 'Description', key: 'product_description', sortable: false },
  { title: 'Unit', key: 'unit.common_code_name', sortable: false },
  {
    title: 'Currency',
    key: 'currency.common_code_name',
    sortable: false,
  },
  { title: 'Basic Price', key: 'product_price', sortable: false, align: 'end' },
  { title: 'Basic Type', key: 'product_basic_type', sortable: false },
  {
    title: 'Plastic Type',
    key: 'plastic_type.common_code_name',
    sortable: false,
  },
  {
    title: 'Plastic Type Price',
    key: 'product_plastic',
    sortable: false,
    align: 'end',
  },
  { title: 'Tape Price', key: 'product_tape_price', sortable: false, align: 'end' },
  { title: 'Tape', key: 'product_seal_tape', sortable: false },
  { title: 'Sheet 1/Double', key: 'product_double', sortable: false },
  { title: 'Zipper', key: 'product_zipper', sortable: false },
  { title: 'Is Active', key: 'is_product_active', sortable: false },
])

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.product_id) {
    // if (user.can(PERMISSIONS.COLOR.UPDATE)) {
    navigateTo(`/master/products/${row.item.product_id}/edit`)
    // }
  }
}

onMounted(async () => await productStore.clear())
</script>
