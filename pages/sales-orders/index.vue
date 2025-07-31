<template>
  <main>
    <page-header
      title="Sales Order List"
      subtitle="List of sales orders"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'green-lighten-2',
          label: 'Export',
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/sales-orders/create',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Sales Order List"
      subtitle="List of sales orders"
      type="list"
      create-page="/sales-orders/create"
    >
      <template #prepend-button>
        <v-btn
          prepend-icon="mdi-file-export"
          color="green-darken-2"
          elevation="0"
          variant="tonal"
        >
          Export
        </v-btn>
      </template>
    </y-breadcrumb> -->

    <v-row>
      <v-col
        cols="12"
        class="mt-2 mb-[-10px]"
      >
        <card-widget
          :cols="5"
          :data="summaryData"
        />
      </v-col>

      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.buyer_id"
                  label="Buyer"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.brand_id"
                  label="Brand"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.order_type_id"
                  label="Order Type"
                  :items="orderTypes"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.currency_id"
                  label="Currency"
                  :items="currencies"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.workplace_id"
                  label="Workplace"
                  :items="workplaces"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.status"
                  label="Status"
                  :items="['IN PROGRESS', 'COMPLETED', 'CANCELLED']"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.sales_order_date_from"
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.sales_order_date_to"
                  label="End Date"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.sales_order_no"
                  label="Sales Order No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.customer_po_no"
                  label="Customer PO No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.search"
                  label="Search"
                />
              </y-col>
              <y-col cols="3">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="salesStore.getAll()"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="salesStore.clearFilter()"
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
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => setActive('All') },
            { name: 'Detail', onClick: () => setActive('Detail') },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col
        v-if="activeTabName === 'All'"
        cols="12"
        class="mt-[-15px]"
      >
        <y-card
          title="List sales order"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class:
                  'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '32vh' : '49vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="salesOrders.data"
              :items-length="salesOrders.meta.total"
              :loading="loading"
              class="mb-2 rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page
                  salesStore.getAll()
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n
                  params.page = 1
                  salesStore.getAll()
                }
              "
            >
              <template #[`item.sales_order_status`]="{ item }">
                <div class="bg-yellow-400 px-1 rounded text-zinc-700 text-xs font-mono dark:bg-yellow-500">
                  {{ item?.sales_order_status || 'IN PROGRESS' }}
                </div>
              </template>
              <template #[`item.sales_order_date`]="{ item }">
                {{ formatDate(item?.sales_order_date) }}
              </template>
              <template #[`item.sales_order_delivery_date`]="{ item }">
                {{ formatDate(item?.sales_order_delivery_date) }}
              </template>
              <template #[`item.sales_order_sub_total_price`]="{ item }">
                {{ formatNumber(item?.sales_order_sub_total_price) }}
              </template>
              <template #[`item.sales_order_exchange_rate`]="{ item }">
                {{ formatNumber(item?.sales_order_exchange_rate) }}
              </template>
              <template #[`item.sales_order_discount`]="{ item }">
                {{ formatNumber(item?.sales_order_discount) }}
              </template>
              <template #[`item.sales_order_total_price`]="{ item }">
                {{ formatNumber(item?.sales_order_total_price) }}
              </template>
              <template #[`item.is_sales_order_use_vat`]="{ item }">
                <v-icon>{{ item?.is_sales_order_use_vat ? 'mdi-check' : 'mdi-close' }}</v-icon>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col
        v-if="activeTabName === 'Detail'"
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List sales order"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class:
                  'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="!showFilterCard ? '49vh' : '38vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="[]"
              :items-length="100"
              class="mb-2 rounded"
            />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import { useCustomerStore } from '~/stores/master/customer.store'
import { useSalesStore } from '~/stores/sales/sales.store'
import type { CommonCodeAutocomplete } from '~/types/master/common-code.types'
import type { ActiveTab } from '~/types/ui/active-tab.types'
import type { CardWidget } from '~/types/ui/card-widget.types'
import type { DbClick } from '~/types/ui/dbclick.types'

const showFilterCard = ref(false)
const salesStore = useSalesStore()
const { salesOrders, loading, params } = storeToRefs(salesStore)
const currencies = ref<Array<CommonCodeAutocomplete>>([])
const workplaces = ref<Array<CommonCodeAutocomplete>>([])
const orderTypes = ref<Array<CommonCodeAutocomplete>>([])
const commonCodeStore = useCommonCodeStore()
const customerStore = useCustomerStore()
const { customers } = storeToRefs(customerStore)
const summaryData = ref<Array<CardWidget>>([
  {
    icon: 'mdi-note-text',
    header: 'Total Sales Order',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-blue-500 dark:bg-blue-400',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-yellow-500 dark:bg-yellow-400',
  },
  { icon: 'mdi-check',
    header: 'Approved',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-green-500 dark:bg-green-500',
  },
  {
    icon: 'mdi-stop',
    header: 'Hold',
    title: '56.009',
    subtitle: '10 Sales',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-red-600 dark:bg-red-500',
  },
])

const headers = ref([
  { title: 'Status', key: 'sales_order_status', sortable: false },
  { title: 'Buyer', key: 'buyer.customer_name', sortable: false },
  { title: 'Brand', key: 'buyer.customer_name', sortable: false },
  { title: 'Customer PO No.', key: 'sales_order_customer_po_number', sortable: false },
  { title: 'Order. No.', key: 'sales_order_number', sortable: false },
  { title: 'Order. Date', key: 'sales_order_date', sortable: false },
  { title: 'Delivery Date', key: 'sales_order_delivery_date', sortable: false },
  { title: 'Order Type', key: 'order_type.common_code_name', sortable: false },
  { title: 'Workplace', key: 'work_place.common_code_name', sortable: false },
  { title: 'Ship To', key: 'sales_order_ship_to', sortable: false },
  { title: 'Currency', key: 'currency.common_code_name', sortable: false },
  { title: 'Exc. Rate', key: 'sales_order_exchange_rate', sortable: false },
  { title: 'Subtotal', key: 'sales_order_sub_total_price', sortable: false },
  { title: 'Disc.', key: 'sales_order_discount', sortable: false },
  { title: 'VAT', key: 'is_sales_order_use_vat', sortable: false },
  { title: 'Total', key: 'sales_order_total_price', sortable: false },
])

const detailHeaders = ref([
  { title: 'Customer', key: 'customer', sortable: false },
  { title: 'Brand', key: 'Brand', sortable: false },
  { title: 'Quo. No.', key: 'Brand', sortable: false },
  { title: 'Quo. Date', key: 'Brand', sortable: false },
  { title: 'Buyer Style', key: 'Brand', sortable: false },
  { title: 'Product Code', key: 'Brand', sortable: false },
  { title: 'Product Name', key: 'Brand', sortable: false },
  { title: 'Unit', key: 'Brand', sortable: false },
  { title: 'Print Info', key: 'Brand', sortable: false },
  { title: 'Plastic Type', key: 'Brand', sortable: false },
  { title: 'Spec.', key: 'Brand', sortable: false },
  { title: 'Exp. Date', key: 'Brand', sortable: false },
  { title: 'Currency', key: 'Brand', sortable: false },
  { title: 'Exc. Rate', key: 'Brand', sortable: false },
  { title: 'Subtotal', key: 'Brand', sortable: false },
  { title: 'Disc.', key: 'Brand', sortable: false },
  { title: 'VAT', key: 'Brand', sortable: false },
  { title: 'Total', key: 'Brand', sortable: false },
])

const activeTabName = ref<ActiveTab>('All')

const setActive = (name: ActiveTab) => {
  activeTabName.value = name
}

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.sales_order_id) {
    // navigateTo(`/sales-orders/${row.item.sales_order_id}/edit`)
    salesStore.getById(row.item.sales_order_id)
  }
}

const handleFilterShowContentChange = (value: boolean) => {
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}

onMounted(async () => {
  const res = await Promise.all([
    salesStore.getAll(),
    commonCodeStore.getCommonCodeByName('WORKPLACE'),
    commonCodeStore.getCommonCodeByName('CURRENCY'),
    commonCodeStore.getCommonCodeByName('ORDERTYPE'),
    customerStore.getCustomers(),
  ])

  workplaces.value = res[1].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  currencies.value = res[2].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  orderTypes.value = res[3].map(d => ({ id: d.common_code_id, name: d.common_code_name }))
})
</script>
