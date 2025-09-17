<template>
  <v-row>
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
                  @click="salesStore.getAll()"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                  :loading="loading"
                  @click="salesStore.clear()"
                >
                  Clear
                </v-btn>
              </div>
            </y-col>
          </y-row>
        </template>
      </y-card>
    </v-col>

    <v-col cols="12" class="mt-[-15px]">
      <y-card title="List sales order" :show-eye-icon="false">
        <template #content>
          <v-data-table-server
            v-model="selected"
            item-value="so_id"
            density="compact"
            :header-props="{
              class: 'bg-primary !whitespace-nowrap text-zinc-100',
            }"
            :row-props="({ item }) => {
    const row = item as SalesOrders['data'][number]
    return {
      class: row.so_status.includes('In Progress')
        ? 'whitespace-nowrap bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'whitespace-nowrap cursor-pointer hover:bg-gray-100',
    }
  }"
            hover
            :height="showFilterCard ? '32vh' : '49vh'"
            :headers="headers"
            :items-per-page-options="[10, 20, 50, 100]"
            :items="salesOrders.data"
            :items-length="salesOrders.meta.total"
            :loading="loading"
            class="mb-2 rounded"
            @dblclick:row="handleRowDblClick"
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
            <!-- <template #[`item.sales_order_date`]="{ item }">
                {{ formatDate(item?.sales_order_date) }}
              </template>
              <template #[`item.sales_order_delivery_date`]="{ item }">
                {{ formatDate(item?.sales_order_delivery_date) }}
              </template>
              <template #[`item.sales_order_sub_total_price`]="{ item }">
                {{ formatNumber(item?.sales_order_sub_total_price) }}
              </template> -->
            <template #[`item.so_exchange_rate`]="{ item }">
              {{ formatNumber(item?.so_exchange_rate) }}
            </template>
            <!-- <template #[`item.sales_order_discount`]="{ item }">
                {{ formatNumber(item?.sales_order_discount) }}
              </template> -->
            <template #[`item.so_total_price`]="{ item }">
              {{ formatNumber(item?.so_total_price) }}
            </template>
            <!-- <template #[`item.is_sales_order_use_vat`]="{ item }">
                <v-icon>{{ item?.is_sales_order_use_vat ? 'mdi-check' : 'mdi-close' }}</v-icon>
              </template> -->
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useCustomerStore } from "~/stores/master/customer.store";
import { useSalesStore } from "~/stores/order/sales.store";
import type { CommonCodeAutocomplete } from "~/types/master/common-code.types";
import type { SalesOrder, SalesOrders } from "~/types/order/sales.types";

const emits = defineEmits(["addSelected", "dbClick"]);
const props = defineProps({
  selectedSales: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
});

const showFilterCard = ref(false);
const salesStore = useSalesStore();
const { salesOrders, loading, params } = storeToRefs(salesStore);
const currencies = ref<Array<CommonCodeAutocomplete>>([]);
const workplaces = ref<Array<CommonCodeAutocomplete>>([]);
const orderTypes = ref<Array<CommonCodeAutocomplete>>([]);
const orderStatus = ref<Array<CommonCodeAutocomplete>>([]);
const commonCodeStore = useCommonCodeStore();
const customerStore = useCustomerStore();
const { customers } = storeToRefs(customerStore);
const selected = ref<Array<number>>([]);
const headers = ref([
  { title: "Status", key: "so_status", sortable: false },
  { title: "Customer", key: "so_customer_name", sortable: false },
  { title: "Brand", key: "so_brand_name", sortable: false },
  { title: "Customer PO No.", key: "so_customer_po_number", sortable: false },
  { title: "Order. No.", key: "so_number", sortable: false },
  { title: "Order. Date", key: "so_order_date", sortable: false },
  { title: "Delivery Date", key: "so_delivery_date", sortable: false },
  { title: "Order Type", key: "so_order_type", sortable: false },
  { title: "Workplace", key: "so_work_place", sortable: false },
  { title: "Ship To", key: "so_ship_to", sortable: false },
  { title: "Currency", key: "so_currency", sortable: false },
  { title: "Exc. Rate", key: "so_exchange_rate", sortable: false },
  { title: "Total", key: "so_total_price", sortable: false },
]);

const dbClick = (e: MouseEvent, sales: { item: SalesOrder }) => {
  if (!props.showSelect) {
    // console.log('emits dbClick', sales.item)
    emits("dbClick", e, sales.item);
  }
};

const addSelected = (row?: SalesOrders["data"][number]) => {
  if (row && row.so_status.includes("In Progress")) {
    return; // abaikan
  }
  emits("addSelected", row ? [row.so_id] : selected.value);
};

const handleRowDblClick = (
  _: MouseEvent,
  { item }: { item: SalesOrders["data"][number] }
) => {
  if (!item.so_status.includes("In Progress")) {
    addSelected(item);
  }
};

const handleFilterShowContentChange = (value: boolean) => {
  // console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value;
};

onMounted(async () => {
  const [_, _1, workplaceRes, currencyRes, orderTypeRes, orderStatusRes] =
    await Promise.all([
      salesStore.clear(),
      customerStore.getCustomers(),
      commonCodeStore.getCommonCodeByName("WORKPLACE"),
      commonCodeStore.getCommonCodeByName("CURRENCY"),
      commonCodeStore.getCommonCodeByName("ORDERTYPE"),
      commonCodeStore.getCommonCodeByName("ORDERSTATUS"),
    ]);

  await nextTick();

  workplaces.value = workplaceRes.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
  currencies.value = currencyRes.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
  orderTypes.value = orderTypeRes.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
  orderStatus.value = orderStatusRes.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));

  selected.value = props.selectedSales;
});
</script>
