<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useCustomerStore } from "~/stores/master/customer.store";
import { useSalesStore } from "~/stores/order/sales.store";
import type { CommonCodeAutocomplete } from "~/types/master/common-code.types";
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { CardWidget } from "~/types/ui/card-widget.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const toast = useToast();
const showFilterCard = ref(true);
const salesStore = useSalesStore();
const { salesOrders, loading, params, widget, allSalesOrderDetail } =
  storeToRefs(salesStore);
const summaryData = ref<Array<CardWidget>>([]);
const selectedSalesOrderIds = ref<Array<number>>([]);
const activeTabName = ref<ActiveTab>("Summary");
const headers = ref([
  { title: "Status", key: "so_status", sortable: false, align: "center" },
  { title: "SO No.", key: "so_number", sortable: false, align: "center" },
  {
    title: "Customer",
    key: "so_customer_name",
    sortable: false,
    align: "center",
  },
  { title: "Brand", key: "so_brand_name", sortable: false, align: "center" },
  {
    title: "Customer PO No.",
    key: "so_customer_po_number",
    sortable: false,
    align: "center",
  },
  {
    title: "Workplace",
    key: "so_work_place",
    sortable: false,
    align: "center",
  },
  {
    title: "Order Type",
    key: "so_order_type",
    sortable: false,
    align: "center",
  },
  {
    title: "Order. Date",
    key: "so_order_date",
    sortable: false,
    align: "center",
  },
  {
    title: "Delivery Date",
    key: "so_delivery_date",
    sortable: false,
    align: "center",
  },
  { title: "Total Qty", key: "so_total_qty", sortable: false, align: "center" },
  { title: "Currency", key: "so_currency", sortable: false, align: "center" },
  {
    title: "Exc. Rate",
    key: "so_exchange_rate",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (Currency)",
    key: "so_total_price",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (IDR)",
    key: "so_total_idr",
    sortable: false,
    align: "center",
  },
  {
    title: "Reference",
    key: "so_reff_number",
    sortable: false,
    align: "center",
  },
]);

const detailHeaders = ref([
  { title: "Status", key: "so_status", sortable: false, align: "center" },
  { title: "SO No.", key: "so_number", sortable: false, align: "center" },
  {
    title: "Customer",
    key: "so_customer_name",
    sortable: false,
    align: "center",
  },
  { title: "Brand", key: "so_brand_name", sortable: false, align: "center" },
  {
    title: "Customer PO No.",
    key: "so_customer_po_number",
    sortable: false,
    align: "center",
  },
  {
    title: "Workplace",
    key: "so_work_place",
    sortable: false,
    align: "center",
  },
  {
    title: "Order Type",
    key: "so_order_type",
    sortable: false,
    align: "center",
  },
  {
    title: "Quo. Date",
    key: "so_order_date",
    sortable: false,
    align: "center",
  },
  {
    title: "Delivery Date",
    key: "so_delivery_date",
    sortable: false,
    align: "center",
  },
  { title: "Ship To", key: "so_ship_to", sortable: false, align: "center" },
  { title: "Currency", key: "so_currency", sortable: false, align: "center" },
  {
    title: "Exc. Rate",
    key: "so_exchange_rate",
    sortable: false,
    align: "center",
  },
  {
    title: "Buyer Style",
    key: "so_detail_buyer_style",
    sortable: false,
    align: "center",
  },
  {
    title: "Product Information",
    align: "center",
    children: [
      {
        title: "Type",
        key: "so_detail_unit",
        sortable: false,
        align: "center",
      },
      {
        title: "Product Code",
        key: "so_detail_product_code",
        sortable: false,
        align: "center",
      },
      {
        title: "Product Name",
        key: "so_detail_product_name",
        sortable: false,
        align: "center",
      },
      {
        title: "Unit",
        key: "so_detail_unit",
        sortable: false,
        align: "center",
      },
      {
        title: "Print Info",
        key: "so_detail_print_info",
        sortable: false,
        align: "center",
      },
      {
        title: "Plastic",
        key: "so_detail_plastic",
        sortable: false,
        align: "center",
      },
      {
        title: "Thick",
        key: "so_detail_thick",
        sortable: false,
        align: "center",
      },
      {
        title: "Width",
        key: "so_detail_width",
        sortable: false,
        align: "center",
      },
      {
        title: "Gusset",
        key: "so_detail_gusset",
        sortable: false,
        align: "center",
      },
      {
        title: "Length",
        key: "so_detail_length",
        sortable: false,
        align: "center",
      },
      {
        title: "Flap",
        key: "so_detail_flap",
        sortable: false,
        align: "center",
      },
      {
        title: "Under Gusset",
        key: "so_detail_under_gusset",
        sortable: false,
        align: "center",
      },
      {
        title: "Tape",
        key: "so_detail_tape",
        sortable: false,
        align: "center",
      },
      {
        title: "Print",
        key: "so_detail_print",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Con/Kg",
    key: "so_detail_con_kg",
    sortable: false,
    align: "center",
  },
  {
    title: "Price Sales",
    key: "so_detail_price_sales",
    sortable: false,
    align: "center",
  },
  {
    title: "Qty",
    key: "so_detail_total_qty",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (Currency)",
    key: "so_detail_total_price",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (IDR)",
    key: "so_detail_total_idr",
    sortable: false,
    align: "center",
  },
  {
    title: "Reference",
    key: "so_detail_reff_number",
    sortable: false,
    align: "center",
  },
  {
    title: "Delivery Qty",
    key: "so_detail_sub_total",
    sortable: false,
    align: "center",
  },
  {
    title: "Balance Qty",
    key: "so_detail_sub_total",
    sortable: false,
    align: "center",
  },
]);

const handleProcess = () => {
  console.log("handleProcess", selectedSalesOrderIds.value);
};

const exportExcel = async () => {
  await salesStore.exportExcel(
    activeTabName.value == "Summary" ? "all" : "detail"
  );
};

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.so_id) {
    navigateTo(`/order/sales-orders/${row.item.so_id}/edit`);
  }
};

const handleFilterShowContentChange = (value: boolean) => {
  // console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value;
};

const handleBulkApproval = async () => {
  await salesStore.bulkApproval(selectedSalesOrderIds.value);
  selectedSalesOrderIds.value = [];

  await nextTick();

  summaryData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Sales Order",
      title: formatNumber(widget.value.total_price_sales_order),
      subtitle: `${formatNumber(widget.value.total_sales_order)} Sales`,
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "In Progress",
      title: formatNumber(widget.value.total_price_in_progress),
      subtitle: `${formatNumber(widget.value.total_in_progress)} Sales`,
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Approved",
      title: formatNumber(widget.value.total_price_approved),
      subtitle: `${formatNumber(widget.value.total_approved)} Sales`,
      color: "bg-green-500 dark:bg-green-400",
    },
    {
      icon: "mdi-stop",
      header: "Hold",
      title: formatNumber(widget.value.total_price_on_hold),
      subtitle: `${formatNumber(widget.value.total_on_hold)} Sales`,
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      title: formatNumber(widget.value.total_price_cancelled),
      subtitle: `${formatNumber(widget.value.total_cancelled)} Sales`,
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
};

const handleSearch = async () => {
  const { date_type, quo_date_from, quo_date_to } = params.value;

  if (date_type && (!quo_date_from || !quo_date_to)) {
    return toast.error(
      "Error",
      "Start Date dan End Date wajib diisi kalau memilih Date Type!"
    );
  }

  if (quo_date_from && (!date_type || !quo_date_to)) {
    return toast.error(
      "Error",
      "Jika Start Date diisi, maka Date Type dan End Date juga wajib diisi!"
    );
  }

  if (quo_date_to && (!date_type || !quo_date_from)) {
    return toast.error(
      "Error",
      "Jika End Date diisi, maka Date Type dan Start Date juga wajib diisi!"
    );
  }

  await salesStore.getAll();
  await salesStore.getAllDetail();
  await salesStore.getWidgets();
  await nextTick();

  summaryData.value = buildSummaryData();
};

const handleClear = async () => {
  await salesStore.clear();
  await Promise.all([salesStore.getWidgets()]);

  await nextTick();

  summaryData.value = buildSummaryData();
};

const buildSummaryData = () => {
  return [
    {
      icon: "mdi-note-text",
      header: "Total Sales Order",
      title: formatNumber(widget.value.total_price_sales_order),
      subtitle: `${formatNumber(widget.value.total_sales_order)} Sales`,
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "In Progress",
      title: formatNumber(widget.value.total_price_in_progress),
      subtitle: `${formatNumber(widget.value.total_in_progress)} Sales`,
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Approved",
      title: formatNumber(widget.value.total_price_approved),
      subtitle: `${formatNumber(widget.value.total_approved)} Sales`,
      color: "bg-green-500 dark:bg-green-400",
    },
    {
      icon: "mdi-stop",
      header: "Hold",
      title: formatNumber(widget.value.total_price_on_hold),
      subtitle: `${formatNumber(widget.value.total_on_hold)} Sales`,
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      title: formatNumber(widget.value.total_price_cancelled),
      subtitle: `${formatNumber(widget.value.total_cancelled)} Sales`,
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
};

onMounted(async () => {
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  await salesStore.clearParams();
  params.value.date_type = "sales_order_date";
  params.value.quo_date_from = formatDate(firstDay.toString());
  params.value.quo_date_to = formatDate(lastDay.toString());

  const res = await Promise.all([
    salesStore.getAll(),
    salesStore.getAllDetail(),
    salesStore.getWidgets(),
  ]);

  await nextTick();
  summaryData.value = buildSummaryData();
});
</script>
<template>
  <main>
    <page-header
      title="Sales Order List"
      subtitle="List of sales orders"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
          click: exportExcel,
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/order/sales-orders/create',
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
      <v-col cols="12" class="mt-2 mb-[-10px]">
        <card-widget :cols="5" :data="summaryData" />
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
                <infinite-autocomplete
                  v-model="params.buyer_id"
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  :return-object="false"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.brand_id"
                  endpoint="/api/v1/master/customers?customer_type=Brand"
                  :return-object="false"
                  label="Brand"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.order_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=ORDERTYPE"
                  :return-object="false"
                  label="Order Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'sales_order_date', name: 'Sales Date' },
                    { id: 'sales_order_delivery_date', name: 'Delivery Date' },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.quo_date_from"
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker v-model="params.quo_date_to" label="End Date" />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.currency_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=CURRENCY"
                  label="Currency Sales"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.status_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=ORDERSTATUS"
                  label="Status"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>

              <y-col cols="2">
                <y-input
                  v-model="params.sales_order_number"
                  label="Sales Order No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.sales_order_customer_po_number"
                  label="Customer PO No."
                />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="4" class="pr-2 pb-0">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="handleSearch"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="handleClear"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <v-row no-gutters>
          <v-col cols="12">
            <y-tab
              :tabs="[
                { name: 'Summary', onClick: () => (activeTabName = 'Summary') },
                { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
              ]"
              :active-name="activeTabName"
            />
          </v-col>
        </v-row>
      </v-col>

      <v-col v-if="activeTabName === 'Summary'" cols="12" class="mt-[-15px]">
        <y-card title="List sales order" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              v-model="selectedSalesOrderIds"
              :item-selectable="(item) => !item.so_status.includes('Approved')"
              item-value="so_id"
              density="compact"
              fixed-header
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :headers="headers"
              :height="!showFilterCard ? '42vh' : '23vh'"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="salesOrders.data"
              :items-length="salesOrders.meta.total"
              :loading="loading"
              class="rounded"
              show-select
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  salesStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  salesStore.getAll();
                }
              "
            >
              <template #[`item.so_status`]="{ item }">
                <div
                  :class="setStatusColor(item?.so_status)"
                  class="px-1 rounded text-zinc-900 text-xs font-mono font-semibold"
                >
                  {{ item?.so_status || "IN PROGRESS" }}
                </div>
              </template>
              <template #[`item.so_exchange_rate`]="{ item }">
                {{ formatNumberTwoDecimal(item?.so_exchange_rate) }}
              </template>
              <template #[`item.so_total_qty`]="{ item }">
                {{ formatNumberTwoDecimal(item?.so_total_qty) }}
              </template>
              <template #[`item.so_total_qty`]="{ item }">
                {{ formatNumberTwoDecimal(item?.so_total_qty) }}
              </template>
              <template #[`item.so_total_idr`]="{ item }">
                <span>
                  {{
                    formatNumberTwoDecimal(
                      item?.so_currency === "IDR"
                        ? item?.so_total_price
                        : item?.so_total_price * item?.so_exchange_rate
                    )
                  }}
                </span>
              </template>
              <template #[`item.so_reff_number`]="{ item }">
                {{ item?.so_reff_number || "-" }}
              </template>

              <template #[`item.so_total_price`]="{ item }">
                {{ formatNumberTwoDecimal(item?.so_total_price) }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-10px]">
        <y-card title="List sales order" :show-eye-icon="false">
          <template #content>
            <div
              class="overflow-y-auto"
              :style="{ maxHeight: !showFilterCard ? '49vh' : '38vh' }"
            >
              <v-data-table-server
                v-model="selectedSalesOrderIds"
                :item-selectable="(item: any) => !item.so_status.includes('Approved')"
                item-value="so_detail_id"
                density="compact"
                :header-props="{
                  class: 'bg-primary !whitespace-nowrap text-zinc-100',
                }"
                :row-props="{
                  class: 'whitespace-nowrap',
                }"
                hover
                fixed-header
                :height="!showFilterCard ? '40vh' : '21vh'"
                :headers="detailHeaders"
                :items-per-page-options="[10, 20, 50, 100]"
                :items="allSalesOrderDetail.data"
                :items-length="allSalesOrderDetail.meta.total"
                :loading="loading"
                class="rounded"
                show-select
                @dblclick:row="dbClick"
                @update:page="
                  (page) => {
                    params.page = page;
                    salesStore.getAllDetail();
                  }
                "
                @update:items-per-page="
                  (n) => {
                    params.limit = n;
                    params.page = 1;
                    salesStore.getAllDetail();
                  }
                "
              >
                <template #[`item.so_status`]="{ item }">
                  <div
                    :class="setStatusColor(item.so_status)"
                    class="px-1 rounded text-zinc-900 text-xs font-mono font-semibold"
                  >
                    {{ item.so_status || "IN PROGRESS" }}
                  </div>
                </template>
                <template #[`item.so_exchange_rate`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_exchange_rate) }}
                </template>
                <template #[`item.so_detail_plastic`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_plastic) }}
                </template>

                <template #[`item.so_detail_thick`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_thick) }}
                </template>

                <template #[`item.so_detail_width`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_width) }}
                </template>

                <template #[`item.so_detail_gusset`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_gusset) }}
                </template>

                <template #[`item.so_detail_length`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_length) }}
                </template>

                <template #[`item.so_detail_flap`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_flap) }}
                </template>

                <template #[`item.so_detail_under_gusset`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_under_gusset) }}
                </template>

                <template #[`item.so_detail_print`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_print) }}
                </template>

                <template #[`item.so_detail_con_kg`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_con_kg) }}
                </template>

                <template #[`item.so_detail_price_sales`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_price_sales) }}
                </template>
                <template #[`item.so_detail_total_qty`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_total_qty) }}
                </template>
                <template #[`item.so_detail_tape`]="{ item }">
                  <y-chip
                    :is-active="item.so_detail_tape"
                    :text="['Yes', 'No']"
                  />
                </template>
                <template #[`item.so_detail_total_price`]="{ item }">
                  {{ formatNumberTwoDecimal(item?.so_detail_total_price) }}
                </template>
                <template #[`item.so_detail_total_idr`]="{ item }">
                  <span>
                    {{
                      formatNumberTwoDecimal(
                        item?.so_currency === "IDR"
                          ? item?.so_detail_total_price
                          : item?.so_detail_total_price * item?.so_exchange_rate
                      )
                    }}
                  </span>
                </template>
                <template #[`item.so_detail_reff_number`]="{ item }">
                  {{ item?.so_detail_reff_number || "-" }}
                </template>
              </v-data-table-server>
            </div>
          </template>
        </y-card>
      </v-col>
    </v-row>
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-8"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-8"
    >
      <div
        v-if="selectedSalesOrderIds.length > 0"
        class="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white border border-gray-300 shadow-lg rounded-xl px-6 py-3"
      >
        <span class="text-gray-700 font-medium">
          {{ selectedSalesOrderIds.length }} Selected Request
        </span>
        <v-btn
          color="blue"
          variant="flat"
          size="small"
          @click="handleBulkApproval"
          >Approval</v-btn
        >
      </div>
    </transition>
  </main>
</template>
