<template>
  <main>
    <page-header
      title="Purchase Order List"
      subtitle="List of purchase orders"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
          click: () =>
            purchaseStore.exportExcel(
              activeTabName == 'Summary' ? 'all' : 'detail'
            ),
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/purchases/orders/create',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Purchase Order List"
      subtitle="List of purchase orders"
      type="list"
      create-page="/purchases/orders/create"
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
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete label="Supplier" :items="[]" />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Date Type"
                  :items="[
                    { id: 'po_date', name: 'PO Date' },
                    { id: 'po_delivery_date', name: 'Delivery Date' },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="exchangeRates"
                  item-title="rate"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="TERMOFPAYMENT"
                  label="Term of Payment"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code category-code="PPH" label="PPH" />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code category-code="VAT" label="VAT" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" />
              </y-col>
              <y-col cols="2">
                <y-input label="Purchase Order No." />
              </y-col>
              <y-col cols="4">
                <y-input label="Search" />
              </y-col>
              <y-col cols="3" class="pb-0">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="my-[-10px]">
        <y-tab
          :tabs="[
            { name: 'Summary', onClick: () => (activeTabName = 'Summary') },
            { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
            // { name: 'Book', onClick: () => (activeTabName = 'Book') },
            // {
            //   name: 'History Price',
            //   onClick: () => (activeTabName = 'History Price'),
            // },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <card-widget :cols="6" :data="cardWidgetData" />
      </v-col>

      <v-col v-if="activeTabName === 'Summary'" cols="12" class="mt-[-10px]">
        <y-card title="List purchase order" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '32vh' : '49vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseOrderAll.data"
              item-value="po_id"
              :items-length="purchaseOrderAll.meta?.total || 0"
              class="rounded"
              :loading="loading"
              @dblclick:row="dbClick"
                         @update:page="
                (page) => {
                  params.current_page = page;
                  purchaseStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.per_page = n;
                  params.current_page = 1;
                  purchaseStore.getAll();
                }
              "
            >
              <template #["item.no"]="{ index }">
                 {{ (params.current_page - 1) * params.per_page + index + 1 }}
              </template>
              <template #[`item.po_total_price`]="{ item }">
                {{ formatNumber(item.po_total_price) }}
              </template>
              <template #[`item.po_vat_total`]="{ item }">
                {{ formatNumber(item.po_vat_total) }}
              </template>
              <template #[`item.po_exchange_rate`]="{ item }">
                {{ formatNumber(item.po_exchange_rate) }}
              </template>
              <template #[`item.po_sub_total_price`]="{ item }">
                {{ formatNumber(item.po_sub_total_price) }}
              </template>
              <template #[`item.po_status`]="{ item }">
                <status-text :status="item?.po_status || 'Delivered'" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-10px]">
        <y-card title="List purchase order detail" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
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
               @dblclick:row="dbClick"
                  @update:page="
                (page) => {
                  params.current_page = page;
                  purchaseStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.per_page = n;
                  params.current_page = 1;
                  purchaseStore.getAllDetails();
                }
              "
            >
          <template #["item.no"]="{ index }">
                 {{ (params.current_page - 1) * params.per_page + index + 1 }}
               </template></v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from "~/stores/master/exchange-rate.store";
import { usePurchaseOrderStore } from "~/stores/purchase/purchase-order.store";
import type { CardWidget } from "~/types/ui/card-widget.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const showFilterCard = ref(false);
const excRateStore = useExchangeRateStore();
const { exchangeRates, pagination } = storeToRefs(excRateStore);
const cardWidgetData = ref<CardWidget[]>([]);
const purchaseStore = usePurchaseOrderStore();
const activeTabName = ref<"Summary" | "Detail">("Summary");
const { loading, purchaseOrderAll, params } = storeToRefs(purchaseStore);
const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);

const headers = ref([
  { title: "No", key: "no", sortable: false },
  { title: "Status", key: "po_status", sortable: false },
  { title: "Supplier", key: "po_supplier", sortable: false },
  { title: "Delivery To", key: "po_delivery_date", sortable: false },
  { title: "Workplace", key: "po_work_place", sortable: false },
  { title: "PO. No.", key: "po_no", sortable: false },
  { title: "PO. Date", key: "po_date", sortable: false },
  { title: "Delivery Date", key: "po_delivery_date", sortable: false },
  { title: "PO Type", key: "po_type", sortable: false },
  { title: "PO Qty", key: "po_qty", sortable: false },
  { title: "Currency", key: "po_currency", sortable: false },
  { title: "Payment Terms", key: "po_payment_term", sortable: false },
  { title: "Exc. Rate", key: "po_exchange_rate", sortable: false },
  { title: "Subtotal", key: "po_sub_total_price", sortable: false },
  // { title: 'Disc.', key: 'Brand', sortable: false },
  { title: "VAT", key: "po_vat_total", sortable: false },
  // { title: 'PPH', key: 'Brand', sortable: false },
  { title: "Total", key: "po_total_price", sortable: false },
  // { title: 'Status', key: 'Brand', sortable: false },
]);

const detailHeaders = ref([
  { title: "Supplier", key: "customer", sortable: false },
  { title: "Delivery To", key: "Brand", sortable: false },
  { title: "Workplace", key: "Brand", sortable: false },
  { title: "PO. No.", key: "Brand", sortable: false },
  { title: "PO. Date", key: "Brand", sortable: false },
  { title: "Delivery Date", key: "Brand", sortable: false },
  { title: "Currency", key: "Brand", sortable: false },
  { title: "Payment Terms", key: "Brand", sortable: false },
  { title: "Exc. Rate", key: "Brand", sortable: false },
  { title: "Subtotal", key: "Brand", sortable: false },
  { title: "Disc.", key: "Brand", sortable: false },
  { title: "VAT", key: "Brand", sortable: false },
  { title: "PPH", key: "Brand", sortable: false },
  { title: "Total", key: "Brand", sortable: false },
  { title: "Status", key: "Brand", sortable: false },
  { title: "Currency", key: "Brand", sortable: false },
  { title: "Exc. Rate", key: "Brand", sortable: false },
  { title: "Subtotal", key: "Brand", sortable: false },
  { title: "Disc.", key: "Brand", sortable: false },
  { title: "VAT", key: "Brand", sortable: false },
  { title: "Total", key: "Brand", sortable: false },
]);

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.po_id) {
    navigateTo(`/purchases/orders/${row.item.po_id}/edit`);
  }
};

onMounted(async () => {
  pagination.value.page = 1;
  pagination.value.perPage = 100;

  await Promise.all([
    excRateStore.fetchExchangeRates(),
    purchaseStore.clear(),
    // purchaseStore.getWidget(),
  ]);

  await nextTick();

  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Purchases",
      // title: formatNumber(widget.value?.total_purchase),
      // subtitle: `${widget.value?.total_price_purchase} Purchases`,
      title: "56.009",
      subtitle: "56.009 Purchases",
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "In Progress",
      // title: formatNumber(widget.value?.total_in_progress),
      // subtitle: `${widget.value?.total_price_in_progress} Purchases`,
      title: "56.009",
      subtitle: "56.009 Purchases",
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Approved",
      // title: formatNumber(widget.value?.total_approved),
      // subtitle: `${widget.value?.total_price_approved} Purchases`,
      title: "56.009",
      subtitle: "56.009 Purchases",
      color: "bg-green-500 dark:bg-green-400",
    },
    {
      icon: "mdi-stop",
      header: "Hold",
      // title: formatNumber(widget.value?.total_on_hold),
      // subtitle: `${widget.value?.total_price_on_hold} Purchases`,
      title: "56.009",
      subtitle: "56.009 Purchases",
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      // title: formatNumber(widget.value?.total_cancelled),
      // subtitle: `${widget.value?.total_price_cancelled} Purchases`,
      title: "56.009",
      subtitle: "56.009 Purchases",
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
});
</script>
