<template>
  <main>
    <v-row>
      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-input
                  v-model="packingParams.packing_number"
                  label="Packing No."
                />
              </y-col>

              <!-- Customer -->
              <y-col cols="2">
                <y-input
                  v-model="packingParams.so_customer_po_number"
                  label="Customer Po No."
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  v-model="packingParams.so_customer_id"
                  :return-object="false"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <!-- Brand -->
              <y-col cols="2">
                <infinite-autocomplete
                  endpoint="/api/v1/master/customers?customer_type=Brand"
                  :return-object="false"
                  v-model="packingParams.so_brand_id"
                  label="Brand"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>

              <!-- Start Date -->
              <y-col cols="2">
                <y-date-picker
                  v-model="packingParams.delivery_date_from"
                  label="Start Date"
                />
              </y-col>

              <!-- End Date -->
              <y-col cols="2">
                <y-date-picker
                  v-model="packingParams.delivery_date_to"
                  label="End Date"
                />
              </y-col>

              <!-- Workplace -->
              <y-col cols="2">
                <dropdown-common-code
                  v-model="packingParams.so_work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                  dense
                />
              </y-col>

              <!-- Warehouse -->
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="packingParams.warehouse_id"
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="packingParams.so_product_code"
                  label="Product Code"
                  clearable
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="packingParams.so_product_name"
                  label="Product Name"
                  clearable
                />
              </y-col>
              <!-- Global Search -->
              <y-col cols="4">
                <y-input
                  v-model="packingParams.search"
                  label="Global Search"
                  clearable
                />
              </y-col>
              <y-col cols="3" class="pb-0">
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
                    @click="packingStore.clear()"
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
        <y-card title="List Packing" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              v-model="selected"
              class="mb-2 border-none"
              density="compact"
              :header-props="{
                class:
                  'bg-primary text-white whitespace-nowrap border border-zinc-300',
              }"
              :row-props="{
                class:
                  'whitespace-nowrap border-b border-zinc-200 cursor-pointer hover:bg-gray-100',
              }"
              :cell-props="{
                class: 'border-x border-zinc-200 px-2 py-2',
              }"
              sticky
              hover
              height="48vh"
              :headers="headers"
              :items="allPacking.data"
              :items-length="allPacking.meta.total || 0"
              :loading="false"
              :item-value="'packing_id'"
              :items-per-page-options="[10, 20, 50, 100]"
              loading-text="Loading... Please wait"
              @dblclick:row="addSelected"
              @update:page="
                (page) => {
                  packingParams.page = page;
                  packingStore.getAllPacking();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  packingParams.limit = perPage;
                  packingParams.page = 1;
                  packingStore.getAllPacking();
                }
              "
            >
              <template #[`item.status_name`]="{ item }">
                <div
                  :class="setStatusColor(item?.status_name)"
                  class="px-1 rounded text-zinc-900 text-xs font-mono font-semibold"
                >
                  {{ item?.status_name || "ON PROGRESS" }}
                </div>
              </template>
              <template #[`item.so_total_qty`]="{ item }">
                {{ formatNumber(item?.so_total_qty) }}
              </template>
              <template #[`item.packing_total_qty`]="{ item }">
                {{ formatNumber(item?.packing_total_qty) }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { usePackingStore } from "~/stores/delivery/packing.store";
import type { DbClick } from "~/types/ui/dbclick.types";

const emits = defineEmits(["addSelected"]);
const showFilterCard = ref(false);
const packingStore = usePackingStore();
const { allPacking, loading, packingParams } = storeToRefs(packingStore);
const selected = ref<Array<number>>([]);

const props = defineProps({
  selectedPacking: {
    type: Array as PropType<Array<number>>,
    default: () => [],
  },
});

const headers = [
  {
    title: "Status",
    key: "status_name",
    align: "center",
  },
  {
    title: "Packing No.",
    key: "packing_number",
    align: "center",
  },
  {
    title: "Customer",
    key: "so_customer_name",
    align: "center",
  },
  {
    title: "Brand",
    key: "so_brand_name",
    align: "center",
  },
  {
    title: "Packing Date",
    key: "packing_date",
    align: "center",
  },
  {
    title: "Workplace",
    key: "so_work_place_name",
    align: "center",
  },
  {
    title: "Warehouse",
    key: "warehouse_name",
    align: "center",
  },
  {
    title: "Shipping To",
    key: "so_ship_to",
    align: "center",
  },
  {
    title: "Qty Order",
    key: "so_total_qty",
    align: "center",
  },
  {
    title: "Packing Qty",
    key: "packing_total_qty",
    align: "center",
  },
];

const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);
const handleBtnSearchClick = async () => {
  packingParams.value.page = 1;

  await Promise.all([packingStore.getAllPacking()]);
};
const addSelected = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.packing_id) {
    emits("addSelected", [row.item.packing_id]);
    console.log(row.item.packing_id);
  }
};

// Sinkronkan setiap kali props berubah
watch(
  () => props.selectedPacking,
  (newVal) => {
    selected.value = [...newVal];
  },
  { immediate: true }
);

onMounted(async () => {
  await Promise.all([packingStore.getAllPacking()]);
});
</script>
