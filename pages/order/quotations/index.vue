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
          click: () =>
            quoStore.exportExcel(activeTabName == 'All' ? 'all' : 'detail'),
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/order/quotations/create',
        },
      ]"
    />

    <v-row>
      <v-col cols="12" class="mt-2 mb-0">
        <card-widget :cols="summaryData.length" :data="summaryData" />
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="showFilterCard = !showFilterCard"
        >
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-2 pb-3">
                <infinite-autocomplete
                  v-model="params.buyer_id"
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  :return-object="false"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-3">
                <infinite-autocomplete
                  v-model="params.brand_id"
                  endpoint="/api/v1/master/customers?customer_type=Brand"
                  :return-object="false"
                  label="Brand"
                  item-title="customer_name"
                  item-value="customer_id"
                  :loading="loadingCustomer"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-3">
                <dropdown-common-code
                  category-code="ORDERSTATUS"
                  label="Status"
                  :return-object="false"
                  v-model="params.status_id"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-3">
                <dropdown-common-code
                  v-model="params.currency_id"
                  :return-object="false"
                  category-code="CURRENCY"
                  label="Currency"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'quo_date', name: 'Quotation Date' },
                    { id: 'quo_expired', name: 'Quotation Expired' },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-3">
                <y-date-picker
                  v-model="params.quo_date_from"
                  label="Start Date"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-3">
                <y-date-picker
                  v-model="params.quo_date_to"
                  label="End Date"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input
                  v-model="params.quo_no"
                  label="Quotation No."
                  :min="3"
                  minlength="3"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input
                  v-model="params.quo_detail_product_name"
                  label="Product Name"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input
                  v-model="params.quo_detail_product_code"
                  label="Product Code"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input
                  v-model="params.quo_detail_buyer_style"
                  label="Customer Style"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input v-model="params.search" label="Global Search" />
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

      <v-col cols="12" class="mt-[-12px] mb-0">
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => (activeTabName = 'All') },
            { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col v-if="activeTabName === 'All'" cols="12" class="mt-[-20px]">
        <y-card title="List quotation" :show-eye-icon="false">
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
              fixed-header
              :height="showFilterCard ? '42vh' : '24vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="quotations.data"
              :items-length="quotations.meta.total"
              class="rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  quoStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  quoStore.getAll();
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
                {{ formatNumberTwoDecimal(item?.quo_sub_total_price) }}
              </template>
              <template #[`item.quo_rate`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_exchange_rate) }}
              </template>
              <template #[`item.quo_discount`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_discount) }}
              </template>
              <template #[`item.quo_grand_total`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_total_price) }}
              </template>
              <template #[`item.quo_grand_total_idr`]="{ item }">
                {{
                  formatNumberTwoDecimal(
                    item?.quo_currency === "IDR"
                      ? item?.quo_total_price
                      : (item?.quo_total_price ?? 0) *
                          (item?.quo_exchange_rate ?? 1)
                  )
                }}
              </template>
              <template #[`item.actions`]="{ item }">
                <v-btn
                  prepend-icon="mdi-file-document-outline"
                  size="small"
                  color="primary"
                  variant="outlined"
                  @click="quoStore.exportPdfById(item.quo_id)"
                  >PDF</v-btn
                >
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-20px]">
        <y-card title="List quotation detail" :show-eye-icon="false">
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
              fixed-header
              :height="showFilterCard ? '40vh' : '22vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="allQuotationDetail.data"
              :items-length="allQuotationDetail!.meta!.total"
              class="rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  quoStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  quoStore.getAllDetails();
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
                {{ formatNumberTwoDecimal(item?.quo_detail_total_price) }}
              </template>
              <template #[`item.quo_detail_qty`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_qty) }}
              </template>
              <template #[`item.quo_detail_discount_amount`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_discount_amount) }}
              </template>
              <template #[`item.quo_detail_unit_price`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_unit_price) }}
              </template>
              <template #[`item.quo_detail_additional_price`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_additional_price) }}
              </template>
              <template #[`item.quo_detail_price_basic`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_price_basic) }}
              </template>
              <template #[`item.quo_detail_plastic`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_plastic) }}
              </template>

              <template #[`item.quo_detail_thick`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_thick) }}
              </template>

              <template #[`item.quo_detail_width`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_width) }}
              </template>

              <template #[`item.quo_detail_gusset`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_gusset) }}
              </template>

              <template #[`item.quo_detail_length`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_length) }}
              </template>

              <template #[`item.quo_detail_flap`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_flap) }}
              </template>

              <template #[`item.quo_detail_under_gusset`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_under_gusset) }}
              </template>
              <template #[`item.quo_detail_con_kg`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_con_kg) }}
              </template>
              <template #[`item.quo_detail_price_basic`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_price_basic) }}
              </template>
              <template #[`item.quo_detail_price_print`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_price_print) }}
              </template>
              <template #[`item.quo_detail_margin_percent`]="{ item }">
                {{ formatNumberTwoDecimal(item?.quo_detail_margin_percent) }}
              </template>

              <template #[`item.quo_detail_seal_tape`]="{ item }">
                <y-chip
                  :is-active="item.quo_detail_seal_tape"
                  :text="['Yes', 'No']"
                />
              </template>
              <template #[`item.quo_detail_grand_total_idr`]="{ item }">
                {{
                  formatNumberTwoDecimal(
                    item?.quo_currency_name === "IDR"
                      ? item?.quo_detail_total_price
                      : (item?.quo_detail_total_price ?? 0) *
                          (item?.quo_exchange_rate ?? 1)
                  )
                }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCustomerStore } from "~/stores/master/customer.store";
import { useQuotationStore } from "~/stores/order/quotation.store";
import type { CardWidget } from "~/types/ui/card-widget.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const quoStore = useQuotationStore();
const customerStore = useCustomerStore();
const { quotations, params, loading, allQuotationDetail } =
  storeToRefs(quoStore);
const { loading: loadingCustomer } = storeToRefs(customerStore);
const showFilterCard = ref(false);
const toast = useToast();

const summaryData = ref<Array<CardWidget>>([]);

const headers = ref([
  { title: "Status", key: "quo_status", sortable: false },
  { title: "Quo. No.", key: "quo_no", sortable: false },
  { title: "Customer", key: "quo_customer_name", sortable: false },
  { title: "Brand", key: "quo_customer_brand", sortable: false },
  { title: "Quo. Date", key: "quo_date", sortable: false },
  { title: "Exp. Date", key: "quo_expired", sortable: false },
  { title: "Total Qty", key: "quo_total_qty", sortable: false },
  { title: "Currency", key: "quo_currency", sortable: false },
  { title: "Exc. Rate", key: "quo_rate", sortable: false, align: "end" },
  // { title: 'Subtotal', key: 'quo_total', sortable: false, align: 'end' },
  {
    title: "Grand Total (Currency)",
    key: "quo_grand_total",
    sortable: false,
    align: "end",
  },
  // { title: 'VAT', key: 'quo_vat', sortable: false, align: 'end' },
  {
    title: "Grand Total (IDR)",
    key: "quo_grand_total_idr",
    sortable: false,
    align: "end",
  },
  {
    title: "Actions",
    key: "actions",
    sortable: false,
    align: "center",
  },
]);

const detailHeaders = ref([
  { title: "Status", key: "quo_status", sortable: false },
  { title: "Quo. No.", key: "quo_no", sortable: false },
  { title: "Date", key: "quo_date", sortable: false },
  { title: "Exp. Date", key: "quo_expired", sortable: false },
  { title: "Customer Style", key: "quo_detail_buyer_style", sortable: false },
  {
    title: "Product Information",
    align: "center",
    children: [
      {
        title: "Product Code",
        key: "quo_detail_product_code",
        sortable: false,
      },
      {
        title: "Product Name",
        key: "quo_detail_product_name",
        sortable: false,
      },
      { title: "Unit", key: "quo_detail_unit", sortable: false },
    ],
  },
  { title: "Print Info", key: "quo_detail_print_info", sortable: false },
  { title: "Con/KG", key: "quo_detail_con_kg", sortable: false, align: "end" },
  {
    title: "Spesification",
    align: "center",
    children: [
      { title: "Plastic Masa", key: "quo_detail_plastic", sortable: false },
      {
        title: "Thick",
        key: "quo_detail_thick",
        sortable: false,
        align: "end",
      },
      {
        title: "Width",
        key: "quo_detail_width",
        sortable: false,
        align: "end",
      },
      {
        title: "Gusset",
        key: "quo_detail_gusset",
        sortable: false,
        align: "end",
      },
      {
        title: "Length",
        key: "quo_detail_length",
        sortable: false,
        align: "end",
      },
      { title: "Flap", key: "quo_detail_flap", sortable: false, align: "end" },
      {
        title: "Under Gusset",
        key: "quo_detail_under_gusset",
        sortable: false,
        align: "end",
      },
      {
        title: "Seal Tape",
        key: "quo_detail_seal_tape",
        sortable: false,
        align: "end",
      },
    ],
  },
  { title: "Currency", key: "quo_currency_name", sortable: false },
  {
    title: "Exc. Rate",
    key: "quo_exchange_rate",
    sortable: false,
    align: "end",
  },
  {
    title: "Price Basic",
    key: "quo_detail_price_basic",
    sortable: false,
    align: "end",
  },
  {
    title: "Price Print",
    key: "quo_detail_price_print",
    sortable: false,
    align: "end",
  },
  {
    title: "Add. Price",
    key: "quo_detail_additional_price",
    sortable: false,
    align: "end",
  },
  {
    title: "Price Modal",
    key: "quo_detail_price_con_modal",
    sortable: false,
    align: "end",
  },
  {
    title: "Margin",
    key: "quo_detail_margin_percent",
    sortable: false,
    align: "end",
  },
  {
    title: "Unit Price",
    key: "quo_detail_unit_price",
    sortable: false,
    align: "end",
  },
  {
    title: "Discount",
    key: "quo_detail_discount_amount",
    sortable: false,
    align: "end",
  },
  { title: "Qty", key: "quo_detail_qty", sortable: false, align: "end" },
  {
    title: "Total Price",
    key: "quo_detail_total_price",
    sortable: false,
    align: "end",
  },
  {
    title: "Grand Total (IDR)",
    key: "quo_detail_grand_total_idr",
    sortable: false,
    align: "end",
  },
]);

const activeTabName = ref<"All" | "Detail">("All");

watch(activeTabName, () => {
  switch (activeTabName.value) {
    case "All":
      params.value.page = 1;
      quoStore.getAll();
      break;
    case "Detail":
      params.value.page = 1;
      quoStore.getAllDetails();
      break;
  }
});

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.quo_id) {
    navigateTo(`/order/quotations/${row.item.quo_id}/edit`);
  }
};

const handleClear = async () => {
  await quoStore.clear();
  await Promise.all([quoStore.getWidget()]);

  await nextTick();

  summaryData.value = buildSummaryData();
};

const handleSearch = async () => {
  const { date_type, quo_date_from, quo_date_to } = params.value;

  // validasi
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
  await Promise.all([
    quoStore.getWidget(),
    quoStore.getAll(),
    quoStore.getAllDetails(),
  ]);

  await nextTick();
  summaryData.value = buildSummaryData();
};

const buildSummaryData = () => {
  return [
    {
      icon: "mdi-note-text",
      header: "Total Quotation",
      title: formatNumber(quoStore.widget?.data?.total_price_quotation),
      subtitle: `${formatNumber(
        quoStore.widget?.data?.total_quotation
      )} Quotations`,
      color:
        "bg-blue-400 dark:bg-blue-500 hover:bg-blue-600 dark:hover:bg-blue-600",
    },
    {
      icon: "mdi-timer-sand",
      header: "In Progress",
      title: formatNumber(quoStore.widget?.data?.total_price_in_progress),
      subtitle: `${formatNumber(
        quoStore.widget?.data?.total_in_progress
      )} Quotations`,
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Approved",
      title: formatNumber(quoStore.widget?.data?.total_price_approved),
      subtitle: `${formatNumber(
        quoStore.widget?.data?.total_approved
      )} Quotations`,
      color: "bg-green-500 dark:bg-green-500",
    },
    {
      icon: "mdi-stop",
      header: "Hold",
      title: formatNumber(quoStore.widget?.data?.total_price_on_hold),
      subtitle: `${formatNumber(
        quoStore.widget?.data?.total_on_hold
      )} Quotations`,
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      title: formatNumber(quoStore.widget?.data?.total_price_cancelled),
      subtitle: `${formatNumber(
        quoStore.widget?.data?.total_cancelled
      )} Quotations`,
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
};

onMounted(async () => {
  customerStore.filter.page = 1;
  customerStore.filter.limit = 1000;

  // deklarasi dulu tanggal
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  await quoStore.clearParams(), (params.value.date_type = "quo_date");
  params.value.quo_date_from = formatDate(firstDay.toString());
  params.value.quo_date_to = formatDate(lastDay.toString());

  await Promise.all([
    quoStore.getWidget(),
    quoStore.getAll(),
    quoStore.getAllDetails(),
    customerStore.getCustomers(),
  ]);

  await nextTick();
  summaryData.value = buildSummaryData();
});
</script>
