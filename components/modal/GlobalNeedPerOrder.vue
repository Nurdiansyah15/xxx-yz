<template>
  <main>
    <v-row>
      <v-col cols="12">
        <y-card title="Filter Search" :default-show-content="true">
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-warehouse
                  v-model="params.warehouseID"
                  :return-object="false"
                  label="Warehouse"
                  :hide-details="true"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col cols="3">
                <dropdown-common-code
                  v-model="selectedSourceType"
                  category-code="SOURCETYPE"
                  :item-value="'id'"
                  :item-title="'name'"
                  :return-object="false"
                  @update-id="selectedSourceTypeId = $event"
                  label="Minimum Stock"
                  :disabled="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'sales_order_date', name: 'Sales Order Date' },
                    {
                      id: 'sales_order_delivery_date',
                      name: 'Sales Order Delivery Date',
                    },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" v-model="params.start_date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" v-model="params.end_date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Date Stock" v-model="params.date_stock" />
              </y-col>
              <y-col cols="2">
                <y-input label="Item Code" v-model="params.item_code" />
              </y-col>
              <y-col cols="2">
                <y-input label="Item Name" v-model="params.item_name" />
              </y-col>
              <y-col cols="3">
                <y-input label="Search" v-model="params.search" />
              </y-col>
              <y-col cols="4" class="mb-0">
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
                    @click="handleClear"
                  >
                    Clear
                  </v-btn>
                  <v-btn
                    color="green-darken-2"
                    prepend-icon="mdi-plus"
                    elevation="0"
                    :loading="loading"
                    :disabled="selected.length === 0"
                    @click="addSelected"
                  >
                    Add Select
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card title="List Global Need Per Order" :show-eye-icon="false">
          <template #content>
            <template
              v-if="params.start_date || params.end_date || params.date_type"
            >
              <div class="mb-3 d-flex align-center gap-2">
                <div>
                  Date Stock:
                  <v-chip color="primary" class="ma-1" variant="outlined">
                    <v-icon start>mdi-calendar-range</v-icon>
                    {{
                      params.date_stock
                        ? formatDate(params.date_stock)
                        : formatDate(new Date().toDateString())
                    }}
                  </v-chip>
                </div>

                <div>
                  {{
                    params.date_type === "sales_order_delivery_date"
                      ? "Periode Delivery Order"
                      : "Periode Order"
                  }}:
                  <v-chip color="primary" class="ma-1" variant="outlined">
                    <v-icon start>mdi-calendar-range</v-icon>
                    {{ formatDate(params.start_date) }} -
                    {{ formatDate(params.end_date) }}
                  </v-chip>
                </div>
              </div>
            </template>

            <template v-else class="mb-2">
              <div class="mb-3">
                <div>
                  Sales Order Date Stock:
                  <v-chip color="primary" class="ma-1" variant="outlined">
                    <v-icon start>mdi-calendar-range</v-icon>
                    {{
                      params.date_stock
                        ? formatDate(params.date_stock)
                        : formatDate(new Date().toDateString())
                    }}
                  </v-chip>
                </div>
              </div>
            </template>
            <v-data-table-server
              v-model="selected"
              return-object
              class="rounded"
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              fixed-header
              hover
              :loading="loading"
              :height="showFilterCard ? '37vh' : '54vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="payload.data ?? []"
              :items-length="payload.meta.total ?? 0"
              :show-select="showSelect"
              :item-value="
                (item) =>
                  `${item.so_id}-${item.so_detail_id}-${item.product_id}-${item.item_id}`
              "
              @dblclick:row="dbClick"
              @update:page="handlePageChange"
              @update:items-per-page="handleItemsPerPageChange"
              @update:sort-desc="handleSortChange"
            >
              <template #item.order_date="{ item }">
                {{ formatDate(item.order_date) }}
              </template>
              <template #item.delivery_date="{ item }">
                {{ formatDate(item.delivery_date) }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useMyPurchaseItemNeedsStore } from "~/stores/purchase/purchase-item-needs";
import type { PurchaseItemNeedsGlobalNeedPerOrders } from "~/types/purchase/purchase-items-needs.types";
import type { PurchaseRequestDetailPayload } from "~/types/purchase/purchase-request.types";
const selectedSourceType = ref("Global Needs Per Order");
const selectedSourceTypeId = ref<number | null>(null);
const showFilterCard = ref(true);
const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const { payload, params, loading } = storeToRefs(purchaseItemNeedsStore);
const { clear } = purchaseItemNeedsStore;
const selected = ref<PurchaseItemNeedsGlobalNeedPerOrders[]>([]);

const props = defineProps({
  selectedStocks: {
    type: Array as PropType<PurchaseItemNeedsGlobalNeedPerOrders[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  alreadySelected: {
    type: Array as PropType<PurchaseRequestDetailPayload[]>,
    default: () => [],
  },
});

const emits = defineEmits<{
  (e: "close"): void;
  (e: "add-selected", items: PurchaseItemNeedsGlobalNeedPerOrders[]): void;
  (
    e: "dbClick",
    e2: MouseEvent,
    item: PurchaseItemNeedsGlobalNeedPerOrders
  ): void;
}>();

const headers = ref([
  { title: "SO Number", key: "so_number", sortable: true },
  { title: "Order Date", key: "order_date", sortable: true },
  { title: "Delivery Date", key: "delivery_date", sortable: true },
  { title: "Customer PO Number", key: "customer_po_number", sortable: false },
  { title: "Product Code", key: "product_code", sortable: true },
  { title: "Product Name", key: "product_name", sortable: true },
  { title: "Qty Order", key: "qty_order", sortable: true },
  { title: "Item Code", key: "item_code", sortable: true },
  { title: "Item Name", key: "item_name", sortable: true },
  { title: "Item Unit", key: "item_unit", sortable: false },
  { title: "Qty Need", key: "qty_need", sortable: true },
  { title: "WH Stock", key: "wh_stock", sortable: true },
  { title: "Balance", key: "balance", sortable: true },
]);

const dbClick = (
  e: MouseEvent,
  minimumStock: { item: PurchaseItemNeedsGlobalNeedPerOrders }
) => {
  if (!props.showSelect) {
    console.log("emits dbClick", minimumStock.item);
    emits("dbClick", e, minimumStock.item);
  }
};

const addSelected = () => {
  purchaseItemNeedsStore.setSelectedGlobalNeedsPerOrder(
    selected.value,
    selectedSourceTypeId.value ?? 0,
    selectedSourceType.value
  );
  emits("add-selected", selected.value);
  emits("close");
};

const fetchData = () => {
  if (!params.value.warehouseID) {
    alert("Please select a warehouse first");
    return;
  }

  purchaseItemNeedsStore.getGlobalNeedPerOrders(params.value.warehouseID);
};

const handleSortChange = (sortDesc: boolean[]) => {
  if (sortDesc.length > 0) {
    params.value.sort_type = sortDesc[0] ? "desc" : "asc";
  } else {
    params.value.sort_type = null;
  }
  fetchData();
};

const handlePageChange = (page: number) => {
  params.value.page = page;
  fetchData();
};

const handleItemsPerPageChange = (n: number) => {
  params.value.limit = n;
  params.value.page = 1;
  fetchData();
};

const handleClear = () => {
  params.value = {
    warehouseID: null,
  };
  purchaseItemNeedsStore.clear();
};

watch(
  () => payload.value.data,
  (newItems) => {
    if (!newItems) return;

    const preselected = newItems.filter((item) =>
      props.alreadySelected.some((d) => {
        return (
          d.so_id === item.so_id &&
          d.so_detail_id === item.so_detail_id &&
          d.product_id === item.product_id &&
          d.item_id === item.item_id
        );
      })
    );

    // pakai "as" supaya TypeScript berhenti protes
    selected.value =
      preselected as unknown as PurchaseItemNeedsGlobalNeedPerOrders[];
  },
  { immediate: true }
);

onMounted(async () => {
  params.value.limit = 10;
  params.value.page = 1;
  selected.value = [
    ...props.selectedStocks, // kalau ada yang dari parent
    ...props.alreadySelected.map((d) => {
      return {
        ...d,
        // pastikan shape sesuai `PurchaseItemNeedsMinimumStock`
        so_id: d.so_id,
      } as PurchaseItemNeedsGlobalNeedPerOrders;
    }),
  ];
  if (params.value.warehouseID) {
    await purchaseItemNeedsStore.getGlobalNeedPerOrders(
      params.value.warehouseID
    );
  }
});
</script>
