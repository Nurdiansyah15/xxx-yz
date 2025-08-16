<template>
  <main>
    <page-header
      title="Quotation List"
      subtitle="List of quotations"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
          loading: loading,
          click: () => quoStore.exportExcel(activeTabName == 'All' ? 'all' : 'detail'),
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/sales/quotations/create',
        },

      ]"
    />
    <!-- <y-breadcrumb
      title="Quotation List"
      subtitle="List of quotations"
      type="list"
      create-page="/quotations/create">
      <template #prepend-button>
        <v-btn
          prepend-icon="mdi-file-export"
          color="green-darken-2"
          elevation="0"
          variant="tonal">
          Export
        </v-btn>
      </template>
    </y-breadcrumb> -->

    <v-row>
      <v-col
        cols="12"
        class="mt-2 mb-0"
      >
        <card-widget
          :cols="summaryData.length"
          :data="summaryData"
        />
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="showFilterCard = !showFilterCard"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <y-autocomplete
                  v-model="params.buyer_id"
                  label="Buyer"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <y-autocomplete
                  v-model="params.brand_id"
                  label="Brand"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <!-- <y-autocomplete
                  v-model="params.currency_id"
                  label="Currency"
                  :items="[]"
                /> -->
                <dropdown-common-code
                  v-model="params.currency_id"
                  :return-object="false"
                  category-code="CURRENCY"
                  label="Currency"
                  :hide-details="true"
                />
              </y-col>
              <!-- <y-col cols="2"  class="pr-2 pb-0">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2"  class="pr-2 pb-0">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                />
              </y-col> -->
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[{ id: 'quo_date', name: 'Quotation Date' }, { id: 'expire_date', name: 'Expiry Date' }]"
                  :hide-details="true"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <y-date-picker
                  v-model="params.start_date"
                  label="Start Date"
                  :hide-details="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-3"
              >
                <y-date-picker
                  v-model="params.end_date"
                  label="End Date"
                  :hide-details="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="params.quo_no"
                  label="Quotation No."
                  :min="3"
                  minlength="3"
                  :hide-details="true"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-2 pb-0"
              >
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
                    @click="quoStore.getAll"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="quoStore.clear"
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
        class="mt-[-12px] mb-0"
      >
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => activeTabName = 'All' },
            { name: 'Detail', onClick: () => activeTabName = 'Detail' },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col
        v-if="activeTabName === 'All'"
        cols="12"
        class="mt-[-20px]"
      >
        <y-card
          title="List quotation"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :loading="loading"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100 border',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '49vh' : '36vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="quotations.data"
              :items-length="quotations.meta.total"
              class="rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page
                  quoStore.getAll()
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage
                  params.page = 1
                  quoStore.getAll()
                }
              "
            >
              <template #[`item.quo_status`]="{ item }">
                <status-text :status="item?.quo_status || 'IN PROGRESS'" />
              </template>
              <template #[`item.quo_date`]="{ item }">
                {{ formatDate(item?.quo_date) }}
              </template>
              <template #[`item.quo_expired`]="{ item }">
                {{ formatDate(item?.quo_expired) }}
              </template>
              <template #[`item.quo_total`]="{ item }">
                {{ formatNumber(item?.quo_sub_total_price) }}
              </template>
              <template #[`item.quo_rate`]="{ item }">
                {{ formatNumber(item?.quo_exchange_rate) }}
              </template>
              <template #[`item.quo_discount`]="{ item }">
                {{ formatNumber(item?.quo_discount) }}
              </template>
              <template #[`item.quo_grand_total`]="{ item }">
                {{ formatNumber(item?.quo_total_price) }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col
        v-if="activeTabName === 'Detail'"
        cols="12"
        class="mt-[-20px]"
      >
        <y-card
          title="List quotation detail"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :loading="loading"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100 border',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '49vh' : '36vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="allQuotationDetail.data"
              :items-length="allQuotationDetail!.meta!.total"
              class="rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  paramsDetail.page = page
                  quoStore.getAllDetails()
                  // console.log('@update:page=', page)
                }
              "
              @update:items-per-page="
                (perPage) => {
                  paramsDetail.limit = perPage
                  paramsDetail.page = 1
                  quoStore.getAllDetails()
                }
              "
            >
              <template #[`item.quo_status`]="{ item }">
                <status-text :status="item?.quo_status || 'IN PROGRESS'" />
              </template>
              <template #[`item.quo_date`]="{ item }">
                {{ formatDate(item?.quo_date) }}
              </template>
              <template #[`item.quo_expired`]="{ item }">
                {{ formatDate(item?.quo_expired) }}
              </template>
              <template #[`item.quo_detail_total_price`]="{ item }">
                {{ formatNumber(item?.quo_detail_total_price) }}
              </template>
              <template #[`item.quo_detail_qty`]="{ item }">
                {{ formatNumber(item?.quo_detail_qty) }}
              </template>
              <template #[`item.quo_detail_discount_amount`]="{ item }">
                {{ formatNumber(item?.quo_detail_discount_amount) }}
              </template>
              <template #[`item.quo_detail_unit_price`]="{ item }">
                {{ formatNumber(item?.quo_detail_unit_price) }}
              </template>
              <template #[`item.quo_detail_additional_price`]="{ item }">
                {{ formatNumber(item?.quo_detail_additional_price) }}
              </template>
              <template #[`item.quo_detail_price_basic`]="{ item }">
                {{ formatNumber(item?.quo_detail_price_basic) }}
              </template>
              <template #[`item.quo_detail_plastic`]="{ item }">
                {{ formatNumber(item?.quo_detail_plastic) }}
              </template>
              <template #[`quo_detail_seal_tape`]="{ item }">
                <y-chip
                  :is-active="item.quo_detail_seal_tape"
                  :text="['Yes', 'No']"
                />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'
import { useQuotationStore } from '~/stores/sales/quotation.store'
import type { CardWidget } from '~/types/ui/card-widget.types'
import type { DbClick } from '~/types/ui/dbclick.types'

const quoStore = useQuotationStore()
const customerStore = useCustomerStore()
const { quotations, params, loading, allQuotationDetail, paramsDetail } = storeToRefs(quoStore)
const { customers, loading: loadingCustomer } = storeToRefs(customerStore)
const showFilterCard = ref(false)

const summaryData = ref<Array<CardWidget>>([])

const headers = ref([
  { title: 'Status', key: 'quo_status', sortable: false },
  { title: 'Quo. No.', key: 'quo_no', sortable: false },
  { title: 'Buyer', key: 'quo_customer_name', sortable: false },
  { title: 'Brand', key: 'quo_customer_brand', sortable: false },
  { title: 'Quo. Date', key: 'quo_date', sortable: false },
  { title: 'Exp. Date', key: 'quo_expired', sortable: false },
  { title: 'Currency', key: 'quo_currency', sortable: false },
  { title: 'Exc. Rate', key: 'quo_rate', sortable: false, align: 'end' },
  // { title: 'Subtotal', key: 'quo_total', sortable: false, align: 'end' },
  { title: 'Disc.', key: 'quo_discount', sortable: false, align: 'end' },
  // { title: 'VAT', key: 'quo_vat', sortable: false, align: 'end' },
  { title: 'Grand Total', key: 'quo_grand_total', sortable: false, align: 'end' },
])

const detailHeaders = ref([
  { title: 'Status', key: 'quo_status', sortable: false },
  { title: 'Quo. No.', key: 'quo_no', sortable: false },
  { title: 'Date', key: 'quo_date', sortable: false },
  { title: 'Exp. Date', key: 'quo_expired', sortable: false },
  { title: 'Buyer Style', key: 'quo_detail_buyer_style', sortable: false },
  { title: 'Product Code', key: 'quo_detail_product_code', sortable: false },
  { title: 'Product Name', key: 'quo_detail_product_name', sortable: false },
  { title: 'Unit', key: 'quo_detail_unit', sortable: false },
  { title: 'Print Info', key: 'quo_detail_print_info', sortable: false },
  { title: 'Plastic Masa', key: 'quo_detail_plastic', sortable: false },
  { title: 'Thick', key: 'quo_detail_thick', sortable: false, align: 'end' },
  { title: 'Width', key: 'quo_detail_width', sortable: false, align: 'end' },
  { title: 'Gusset', key: 'quo_detail_gusset', sortable: false, align: 'end' },
  { title: 'Length', key: 'quo_detail_length', sortable: false, align: 'end' },
  { title: 'Flap', key: 'quo_detail_flap', sortable: false, align: 'end' },
  { title: 'Under Gusset', key: 'quo_detail_under_gusset', sortable: false, align: 'end' },
  { title: 'Seal Tape', key: 'quo_detail_seal_tape', sortable: false, align: 'end' },
  { title: 'Con/KG', key: 'quo_detail_con_kg', sortable: false, align: 'end' },
  { title: 'Price Basic', key: 'quo_detail_price_basic', sortable: false, align: 'end' },
  { title: 'Price Print', key: 'quo_detail_price_print', sortable: false, align: 'end' },
  { title: 'Add. Price', key: 'quo_detail_additional_price', sortable: false, align: 'end' },
  { title: 'Price Modal', key: 'quo_detail_price_con_modal', sortable: false, align: 'end' },
  { title: 'Margin', key: 'quo_detail_margin_percent', sortable: false, align: 'end' },
  { title: 'Unit Price', key: 'quo_detail_unit_price', sortable: false, align: 'end' },
  { title: 'Discount', key: 'quo_detail_discount_amount', sortable: false, align: 'end' },
  { title: 'Qty', key: 'quo_detail_qty', sortable: false, align: 'end' },
  { title: 'Total Price', key: 'quo_detail_total_price', sortable: false, align: 'end' },
])

// const detailHeaders = ref([
//   { title: 'Status', key: 'quo_status', sortable: false },
//   { title: 'Quo. No.', key: 'quo_no', sortable: false },
//   { title: 'Buyer', key: 'buyer.customer_name', sortable: false },
//   { title: 'Brand', key: 'brand.customer_name', sortable: false },
//   { title: 'Quo. Date', key: 'quo_date', sortable: false },
//   { title: 'Exp. Date', key: 'quo_expired', sortable: false },
//   { title: 'Currency', key: 'currency_id', sortable: false },
//   { title: 'Exc. Rate', key: 'quo_rate', sortable: false, align: 'end' },
//   { title: 'Subtotal', key: 'quo_total', sortable: false, align: 'end' },
//   { title: 'Disc.', key: 'quo_discount', sortable: false, align: 'end' },
//   { title: 'VAT', key: 'quo_vat', sortable: false, align: 'end' },
//   { title: 'Total', key: 'quo_grand_total', sortable: false, align: 'end' },
//   { title: 'Buyer Style', key: 'asd', sortable: false },
//   { title: 'Product Information', sortable: false, align: 'center', children:
//     [
//       { title: 'Product Code', key: 'product_code', sortable: false },
//       { title: 'Product Name', key: 'product_name', sortable: false },
//       { title: 'Unit', key: 'product_unit', sortable: false },
//     ],
//   },
//   { title: 'Print Info', key: 'print_info', sortable: false },
//   { title: 'Mass Plastic', key: 'plastic_type', sortable: false },
//   { title: 'Spec.', sortable: false, align: 'center', children:
//     [
//       { title: 'Thick', key: 'detail_thick', sortable: false, align: 'end' },
//       { title: 'Width', key: 'detail_width', sortable: false, align: 'end' },
//       { title: 'Gusset', key: 'detail_gusset', sortable: false, align: 'end' },
//       { title: 'Length', key: 'detail_length', sortable: false, align: 'end' },
//       { title: 'Flap', key: 'detail_flap', sortable: false, align: 'end' },
//       { title: 'Under Gusset', key: 'detail_under_gusset', sortable: false, align: 'end' },
//       { title: 'Tape', key: 'detail_tape', sortable: false, align: 'end' },
//       { title: 'Print', key: 'detail_print', sortable: false, align: 'end' },
//     ],
//   },
//   { title: 'Con/KG', key: 'con_kg', sortable: false, align: 'end' },
//   { title: 'Consumption/Modal', sortable: false, align: 'center', children:
//     [
//       { title: 'Basic Price/KG', key: 'basic_price', sortable: false },
//       { title: 'Tape Price', key: 'tape_price', sortable: false },
//       { title: 'Print Price', key: 'print_price', sortable: false },
//       { title: 'Add. Price', key: 'add_price', sortable: false },
//     ],
//   },
//   { title: 'Price Modal', key: 'price_modal', sortable: false, align: 'end' },
//   { title: 'Margin %', key: 'margin', sortable: false, align: 'end' },
//   { title: 'Unit Price', key: 'price_unit', sortable: false, align: 'end' },
//   { title: 'Disc.', key: 'discount', sortable: false, align: 'end' },
//   { title: 'Price Sales', key: 'price_sales', sortable: false, align: 'end' },
//   { title: 'Qty', key: 'qty', sortable: false, align: 'end' },
//   { title: 'Remark', key: 'remark', sortable: false },
//   { title: 'Grand Total (USD)', key: 'quo_grand_total', sortable: false, align: 'end' },
//   { title: 'Grand Total (IDR)', key: 'quo_grand_total', sortable: false, align: 'end' },
// ])

const activeTabName = ref<'All' | 'Detail'>('All')

watch(activeTabName, () => {
  switch (activeTabName.value) {
    case 'All':
      params.value.page = 1
      quoStore.getAll()
      break
    case 'Detail':
      paramsDetail.value.page = 1
      quoStore.getAllDetails()
      break
  }
})

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.quo_id) {
    navigateTo(`/sales/quotations/${row.item.quo_id}/edit`)
  }
}

onMounted(async () => {
  customerStore.filter.page = 1
  customerStore.filter.limit = 1000

  await Promise.all([
    quoStore.clear(),
    quoStore.getWidget(),
    quoStore.getAllDetails(),
    customerStore.getCustomers(),
  ])

  await nextTick()

  summaryData.value = [{
    icon: 'mdi-note-text',
    header: 'Total Quotation',
    title: formatNumber(quoStore.widget?.data?.total_price_quotation),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_quotation)} Quotations`,
    color: 'bg-blue-400 dark:bg-blue-500 hover:bg-blue-600 dark:hover:bg-blue-600',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    title: formatNumber(quoStore.widget?.data?.total_price_in_progress),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_in_progress)} Quotations`,
    color: 'bg-yellow-500 dark:bg-yellow-400',
  },
  { icon: 'mdi-check',
    header: 'Approved',
    title: formatNumber(quoStore.widget?.data?.total_price_approved),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_approved)} Quotations`,
    color: 'bg-green-500 dark:bg-green-500',
  },
  {
    icon: 'mdi-stop',
    header: 'Hold',
    title: formatNumber(quoStore.widget?.data?.total_price_on_hold),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_on_hold)} Quotations`,
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    title: formatNumber(quoStore.widget?.data?.total_price_cancelled),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_cancelled)} Quotations`,
    color: 'bg-red-600 dark:bg-red-500',
  }]
})
</script>
