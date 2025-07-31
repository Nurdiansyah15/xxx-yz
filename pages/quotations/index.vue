<template>
  <main>
    <page-header
      title="Quotation List"
      subtitle="List of quotations"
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
          to: '/quotations/create',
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
          :cols="5"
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
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.buyer_id"
                  label="Buyer"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.brand_id"
                  label="Brand"
                  :items="customers"
                  item-title="name"
                  item-value="id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col cols="2">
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
                />
              </y-col>
              <!-- <y-col cols="2">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                />
              </y-col> -->
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="['ORDER DATA', 'EXPIRED DATE']"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.start_date"
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.end_date"
                  label="End Date"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.quo_no"
                  label="Quotation No."
                  :min="3"
                  minlength="3"
                />
              </y-col>
              <y-col cols="4">
                <y-input
                  v-model="params.search"
                  label="Search"
                />
              </y-col>
              <y-col cols="4">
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
            { name: 'Summary', onClick: () => activeTabName = 'Summary' },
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
                class: 'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100 border',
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
                (n) => {
                  params.limit = n
                  params.page = 1
                  quoStore.getAll()
                }
              "
            >
              <template #[`item.quo_status`]="{ item }">
                <div class="bg-yellow-400 px-1 rounded text-zinc-700 text-xs font-mono dark:bg-yellow-500">
                  {{ item?.quo_status || 'IN PROGRESS' }}
                </div>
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
              <!-- <template #[`item.quo_vat`]="{ item }">
                {{ formatNumber(item?.quo_vat) }}
              </template> -->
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
                class: 'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100 border',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '49vh' : '36vh'"
              :headers="detailHeaders"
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
                (n) => {
                  params.limit = n
                  params.page = 1
                  quoStore.getAll()
                }
              "
            >
              <template #[`item.quo_status`]="{ item }">
                <div class="bg-yellow-400 px-1 rounded text-zinc-700 text-xs font-mono dark:bg-yellow-500">
                  {{ item?.quo_status || 'IN PROGRESS' }}
                </div>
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
              <!-- <template #[`item.quo_vat`]="{ item }">
                {{ formatNumber(item?.quo_vat) }}
              </template> -->
              <template #[`item.quo_discount`]="{ item }">
                {{ formatNumber(item?.quo_discount) }}
              </template>
              <template #[`item.quo_grand_total`]="{ item }">
                {{ formatNumber(item?.quo_total_price) }}
              </template>
              <template #[`item.product_code`]="{ item }">
                <ul>
                  <li
                    v-for="(d, i) in item.quotation_details"
                    :key="i"
                  >
                    {{ d.quo_detail_buyer_style }}
                  </li>
                </ul>
              </template>
              <template #[`item.print_info`]="{ item }">
                <ul>
                  <li
                    v-for="(d, i) in item.quotation_details"
                    :key="i"
                  >
                    {{ d.quo_detail_print }}
                  </li>
                </ul>
              </template>
              <template #[`item.detail_thick`]="{ item }">
                <ul>
                  <li
                    v-for="(d, i) in item.quotation_details"
                    :key="i"
                  >
                    {{ formatNumber(d.quo_detail_thick) }}
                  </li>
                </ul>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import CardSummary from '~/components/CardSummary.vue'
import { useCustomerStore } from '~/stores/master/customer.store'
import { useQuotationStore } from '~/stores/sales/quotation.store'
import type { CardWidget } from '~/types/ui/card-widget.types'
import type { DbClick } from '~/types/ui/dbclick.types'

const quoStore = useQuotationStore()
const customerStore = useCustomerStore()
const { quotations, params, loading } = storeToRefs(quoStore)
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
  { title: 'Subtotal', key: 'quo_total', sortable: false, align: 'end' },
  { title: 'Disc.', key: 'quo_discount', sortable: false, align: 'end' },
  // { title: 'VAT', key: 'quo_vat', sortable: false, align: 'end' },
  { title: 'Grand Total', key: 'quo_grand_total', sortable: false, align: 'end' },
])

const detailHeaders = ref([
  { title: 'Status', key: 'quo_status', sortable: false },
  { title: 'Quo. No.', key: 'quo_no', sortable: false },
  { title: 'Buyer', key: 'buyer.customer_name', sortable: false },
  { title: 'Brand', key: 'brand.customer_name', sortable: false },
  { title: 'Quo. Date', key: 'quo_date', sortable: false },
  { title: 'Exp. Date', key: 'quo_expired', sortable: false },
  { title: 'Currency', key: 'currency_id', sortable: false },
  { title: 'Exc. Rate', key: 'quo_rate', sortable: false, align: 'end' },
  { title: 'Subtotal', key: 'quo_total', sortable: false, align: 'end' },
  { title: 'Disc.', key: 'quo_discount', sortable: false, align: 'end' },
  { title: 'VAT', key: 'quo_vat', sortable: false, align: 'end' },
  { title: 'Total', key: 'quo_grand_total', sortable: false, align: 'end' },
  { title: 'Buyer Style', key: 'asd', sortable: false },
  { title: 'Product Information', sortable: false, align: 'center', children:
    [
      { title: 'Product Code', key: 'product_code', sortable: false },
      { title: 'Product Name', key: 'product_name', sortable: false },
      { title: 'Unit', key: 'product_unit', sortable: false },
    ],
  },
  { title: 'Print Info', key: 'print_info', sortable: false },
  { title: 'Mass Plastic', key: 'plastic_type', sortable: false },
  { title: 'Spec.', sortable: false, align: 'center', children:
    [
      { title: 'Thick', key: 'detail_thick', sortable: false, align: 'end' },
      { title: 'Width', key: 'detail_width', sortable: false, align: 'end' },
      { title: 'Gusset', key: 'detail_gusset', sortable: false, align: 'end' },
      { title: 'Length', key: 'detail_length', sortable: false, align: 'end' },
      { title: 'Flap', key: 'detail_flap', sortable: false, align: 'end' },
      { title: 'Under Gusset', key: 'detail_under_gusset', sortable: false, align: 'end' },
      { title: 'Tape', key: 'detail_tape', sortable: false, align: 'end' },
      { title: 'Print', key: 'detail_print', sortable: false, align: 'end' },
    ],
  },
  { title: 'Con/KG', key: 'con_kg', sortable: false, align: 'end' },
  { title: 'Consumption/Modal', sortable: false, align: 'center', children:
    [
      { title: 'Basic Price/KG', key: 'basic_price', sortable: false },
      { title: 'Tape Price', key: 'tape_price', sortable: false },
      { title: 'Print Price', key: 'print_price', sortable: false },
      { title: 'Add. Price', key: 'add_price', sortable: false },
    ],
  },
  { title: 'Price Modal', key: 'price_modal', sortable: false, align: 'end' },
  { title: 'Margin %', key: 'margin', sortable: false, align: 'end' },
  { title: 'Unit Price', key: 'price_unit', sortable: false, align: 'end' },
  { title: 'Disc.', key: 'discount', sortable: false, align: 'end' },
  { title: 'Price Sales', key: 'price_sales', sortable: false, align: 'end' },
  { title: 'Qty', key: 'qty', sortable: false, align: 'end' },
  { title: 'Remark', key: 'remark', sortable: false },
  { title: 'Grand Total (USD)', key: 'quo_grand_total', sortable: false, align: 'end' },
  { title: 'Grand Total (IDR)', key: 'quo_grand_total', sortable: false, align: 'end' },

])

const activeTabName = ref<'All' | 'Detail' | 'Summary'>('All')

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.quo_id) {
    navigateTo(`/quotations/${row.item.quo_id}/edit`)
  }
}

onMounted(async () => {
  customerStore.filter.page = 1
  customerStore.filter.limit = 1000

  await Promise.all([
    quoStore.clear(),
    quoStore.getWidget(),
    customerStore.getCustomers(),
  ])

  await nextTick()

  summaryData.value = [{
    icon: 'mdi-note-text',
    header: 'Total Quotation',
    title: formatNumber(quoStore.widget?.data?.total_price_quotation),
    subtitle: `${formatNumber(quoStore.widget?.data?.total_quotation)} Quotations`,
    color: 'bg-blue-400 dark:bg-blue-500',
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
