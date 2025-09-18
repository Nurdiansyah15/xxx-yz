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
    <v-col cols="12" class="mt-[-10px]">
      <card-widget :cols="6" :data="cardWidgetData" />
    </v-col>

    <v-row>
      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="showFilterCard"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.supplier_id"
                  endpoint="/api/v1/master/customers?customer_type=Supplier"
                  label="Supplier"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Date Type"
                  :items="[
                    { id: 'purchase_order_date', name: 'PO Date' },
                    {
                      id: 'purchase_order_delivery_date',
                      name: 'Delivery Date',
                    },
                  ]"
                  v-model="params.date_type"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" v-model="params.date_from" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" v-model="params.date_to" />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  v-model="params.currency_id"
                  item-title="name"
                  item-value="id"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="TERMOFPAYMENT"
                  label="Payment Term"
                  v-model="params.payment_term_id"
                  item-title="name"
                  item-value="id"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="PPH"
                  label="PPH"
                  v-model="params.pph_id"
                  item-title="name"
                  item-value="id"
                  :return-object="false"
                />
              </y-col>

              <y-col cols="2">
                <y-input
                  label="Purchase Order No."
                  v-model="params.purchase_order_number"
                />
              </y-col>
              <y-col cols="3">
                <y-input label="Search" />
              </y-col>
              <y-col cols="3" class="pb-0 pl-3">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="handleBtnSearchClick"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="purchaseStore.clear()"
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
              :height="!showFilterCard ? '44vh' : '30vh'"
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
                  params.page = page;
                  purchaseStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  purchaseStore.getAll();
                }
              "
            >
              <template #[`item.is_po_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_po_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_po_use_vat ? "Yes" : "No" }}
                </v-chip>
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
              <template #[`item.po_sub_total_idr`]="{ item }">
                {{
                  formatNumber(item.po_sub_total_price * item.po_exchange_rate)
                }}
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
              :height="!showFilterCard ? '44vh' : '30vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseOrderAllDetail.data"
              :items-length="purchaseOrderAllDetail.meta?.total || 0"
              class="rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  purchaseStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  purchaseStore.getAllDetails();
                }
              "
            >
              <!-- <template #["item.no"]="{ index }">
                 {{ (params.current_page - 1) * params.per_page + index + 1 }}
               </template>
                            <template #["item.no"]="{ index }">
                 {{ (params.current_page - 1) * params.per_page + index + 1 }}
              </template> -->
              <!-- <template #[`item.po_exchange_rate`]="{ item }">
                {{ formatNumber(item.po_exchange_rate) }}
              </template> -->
              <template #[`item.po_detail_total_price`]="{ item }">
                {{ formatNumber(item.po_detail_total_price) }}
              </template>
              <template #[`item.is_po_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_po_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_po_use_vat ? "Yes" : "No" }}
                </v-chip>
              </template>
              <template #[`item.po_status`]="{ item }">
                <status-text :status="item?.po_status || 'Delivered'" />
              </template>
            </v-data-table-server>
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

const showFilterCard = ref(true);
const excRateStore = useExchangeRateStore();
const { pagination } = storeToRefs(excRateStore);
const cardWidgetData = ref<CardWidget[]>([]);
const purchaseStore = usePurchaseOrderStore();
const activeTabName = ref<"Summary" | "Detail">("Summary");
const { loading, purchaseOrderAll, params, purchaseOrderAllDetail, widget } =
  storeToRefs(purchaseStore);
const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);

const headers = ref([
  { title: "Status", key: "po_status", sortable: false, align: "center" },
  { title: "PO. No.", key: "po_no", sortable: false, align: "center" },
  { title: "Supplier", key: "po_supplier", sortable: false, align: "center" },
  {
    title: "Delivery To",
    key: "po_delivery_date",
    sortable: false,
    align: "center",
  },
  {
    title: "Workplace",
    key: "po_work_place",
    sortable: false,
    align: "center",
  },
  { title: "PO. Date", key: "po_date", sortable: false, align: "center" },
  {
    title: "Delivery Date",
    key: "po_delivery_date",
    sortable: false,
    align: "center",
  },
  { title: "PO Type", key: "po_type", sortable: false, align: "center" },
  { title: "PO Qty", key: "po_qty", sortable: false, align: "center" },
  { title: "Currency", key: "po_currency", sortable: false, align: "center" },
  {
    title: "Exc. Rate",
    key: "po_exchange_rate",
    sortable: false,
    align: "center",
  },
  {
    title: "Payment Terms",
    key: "po_payment_term",
    sortable: false,
    align: "center",
  },
  { title: "VAT Type", key: "is_po_use_vat", sortable: false, align: "center" },
  {
    title: "Subtotal",
    key: "po_sub_total_price",
    sortable: false,
    align: "center",
  },
  { title: "VAT", key: "po_vat_total", sortable: false, align: "center" },
  {
    title: "Total (Currency)",
    key: "po_total_price",
    sortable: false,
    align: "center",
  },
  {
    title: "Total (IDR)",
    key: "po_sub_total_idr",
    sortable: false,
    align: "center",
  },
]);

const detailHeaders = ref([
  { title: "Status", key: "po_status", sortable: false, align: "center" },
  { title: "PO. No.", key: "po_no", sortable: false, align: "center" },
  { title: "Supplier", key: "po_supplier", sortable: false, align: "center" },
  {
    title: "Workplace",
    key: "po_work_place",
    sortable: false,
    align: "center",
  },
  { title: "PO. Date", key: "po_date", sortable: false, align: "center" },
  {
    title: "Delivery Date",
    key: "po_delivery_date",
    sortable: false,
    align: "center",
  },
  { title: "PO. Type", key: "po_type", sortable: false, align: "center" },
  { title: "Currency", key: "po_currency", sortable: false, align: "center" },
  {
    title: "Exc. Rate",
    key: "po_exchange_rate",
    sortable: false,
    align: "center",
  },
  { title: "VAT Type", key: "is_po_use_vat", sortable: false, align: "center" },
  { title: "Maker", key: "po_detail_maker", sortable: false, align: "center" },
  { title: "Unit", key: "po_detail_unit", sortable: false, align: "center" },
  { title: "PO Qty", key: "po_detail_qty", sortable: false, align: "center" },
  {
    title: "Unit Price",
    key: "po_detail_price",
    sortable: false,
    align: "center",
  },
  {
    title: "Subtotal",
    key: "po_detail_total_price",
    sortable: false,
    align: "center",
  },
  { title: "VAT", key: "po_vat_total", sortable: false, align: "center" },
  {
    title: "Grand Total. (USD)",
    key: "po_grand_total",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total. (IDR)",
    key: "po_grand_total",
    sortable: false,
    align: "center",
  },
  {
    title: "Reference No.",
    key: "po_reff_no",
    sortable: false,
    align: "center",
  },
  {
    title: "Ingoing Qty",
    key: "po_ingoing_qty",
    sortable: false,
    align: "center",
  },
  {
    title: "Balance Qty",
    key: "po_balance_qty",
    sortable: false,
    align: "center",
  },
]);

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.po_id) {
    navigateTo(`/purchases/orders/${row.item.po_id}/edit`);
  }
};

const handleBtnSearchClick = async () => {
  params.value.page = 1;
  await Promise.all([purchaseStore.getAll(), purchaseStore.getAllDetails()]);
};

watch(activeTabName, (tab) => {
  params.value.page = 1;
  params.value.limit = 10;
  if (tab === "Summary") {
    purchaseStore.getAll();
  } else if (tab === "Detail") {
    purchaseStore.getAllDetails();
  }
});

onMounted(async () => {
  pagination.value.page = 1;
  pagination.value.perPage = 100;

  await Promise.all([
    excRateStore.fetchExchangeRates(),
    purchaseStore.clear(),
    purchaseStore.getWidget(),
  ]);

  await nextTick();

  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Purchases",
      title: formatNumber(widget.value?.total_purchase_order),
      subtitle: `${widget.value?.total_price_purchase_order} Purchases`,
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "Process",
      title: formatNumber(widget.value?.total_process),
      subtitle: `${widget.value?.total_price_process} Purchases`,
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Finished",
      title: formatNumber(widget.value?.total_finished),
      subtitle: `${widget.value?.total_price_finished} Purchases`,
      color: "bg-green-500 dark:bg-green-400",
    },
    {
      icon: "mdi-stop",
      header: "Partial",
      title: formatNumber(widget.value?.total_partial),
      subtitle: `${widget.value?.total_price_partial} Purchases`,
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      title: formatNumber(widget.value?.total_canceled),
      subtitle: `${widget.value?.total_price_canceled} Purchases`,
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
});
</script>
