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
                <!-- v-model="payload.work_place_id"  -->
                <!-- :rules="[required('Workplace')]" -->
                <!-- class="mt-6" -->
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
                <y-input
                  v-model="params.item_code"
                  label="Item Code"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.item_name"
                  label="item Name"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.search"
                  label="Search"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="4" class="mb-0">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="fetchMinimumNeeds"
                  >
                    Search
                  </v-btn>
                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    >
                    <!-- @click="materialStore.clear" -->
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
        <y-card title="List Minimum Stock" :show-eye-icon="false">
          <template #content>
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
              item-value="item_id"
              @dblclick:row="dbClick"
              @update:page="handlePageChange"
              @update:items-per-page="handleItemsPerPageChange"
              @update:sort-desc="handleSortChange"
            />
            <!-- <v-alert
              type="info"
              v-if="
                !item_minimum_stocks.data ||
                item_minimum_stocks.data.length === 0
              "
              class="mt-3"
            >
              No data loaded yet.
            </v-alert> -->
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useMyPurchaseItemNeedsStore } from "~/stores/purchase/purchase-item-needs";
import { toRaw } from "vue";
import type { PurchaseItemNeedsMinimumStock } from "~/types/purchase/purchase-items-needs.types";
const selectedSourceType = ref("Minimum Stocks"); // default nama
const selectedSourceTypeId = ref<number | null>(null); // untuk ID hasil emit

const props = defineProps({
  selectedStocks: {
    type: Array as PropType<PurchaseItemNeedsMinimumStock[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
});

const emits = defineEmits<{
  (
    e: "addSelected",
    items: PurchaseItemNeedsMinimumStock[],
    sourceType: number
  ): void;
  (e: "dbClick", e2: MouseEvent, item: PurchaseItemNeedsMinimumStock): void;
}>();
const showFilterCard = ref(true);
const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const { payload, params, loading } = storeToRefs(purchaseItemNeedsStore);
const { clear } = purchaseItemNeedsStore;
const selected = ref<PurchaseItemNeedsMinimumStock[]>([]);

const dbClick = (
  e: MouseEvent,
  minimumStock: { item: PurchaseItemNeedsMinimumStock }
) => {
  if (!props.showSelect) {
    console.log("emits dbClick", minimumStock.item);
    emits("dbClick", e, minimumStock.item);
  }
};

const headers = ref([
  { title: "Item Name", key: "item_name", sortable: true },
  { title: "Item Code", key: "item_code", sortable: true },
  { title: "Item Desc", key: "item_description", sortable: false },
  { title: "Item Unit", key: "item_unit", sortable: false },
  { title: "Minimum Stock", key: "min_stock", sortable: true },
  { title: "WH Stock", key: "wh_stock", sortable: true },
  { title: "Balance", key: "balance", sortable: true },
]);

const addSelected = () => {
  // console.log("Selected Source Type ID:", selectedSourceTypeId.value);
  // if (selectedSourceTypeId.value == null) {
  //   alert("Source Type belum dipilih");
  //   return;
  // }
  emits("addSelected", selected.value, selectedSourceTypeId.value ?? 0);
  // console.log("addSelectedMinimumStock", JSON.stringify(toRaw(selected.value), null, 2));
};

const fetchMinimumNeeds = () => {
  if (!params.value.warehouseID) {
    alert("Please select a warehouse first");
    return;
  }
  // console.log("fetchMinimumNeeds", params.value.warehouseID);

  purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
};

const handleSortChange = (sortDesc: boolean[]) => {
  if (sortDesc.length > 0) {
    params.value.sort_type = sortDesc[0] ? "desc" : "asc";
  } else {
    params.value.sort_type = null;
  }
  fetchMinimumNeeds();
};

const handlePageChange = (page: number) => {
  params.value.page = page;
  if (params.value.warehouseID) {
    purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
  }
};

const handleItemsPerPageChange = (n: number) => {
  params.value.limit = n;
  params.value.page = 1;
  if (params.value.warehouseID) {
    purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
  }
};

const clearMinimumNeeds = (id: number | string) => {
  clear();
  if (params.value.warehouseID) {
    purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
  } else {
    console.warn("Warehouse ID is null, cannot fetch");
  }
};

onMounted(async () => {
  console.log("🔍 Modal opened - onMounted triggered");
  selected.value = props.selectedStocks;

  // Load data dengan warehouse ID yang tersedia
  if (params.value.warehouseID) {
    console.log(
      "🚀 Calling getMinimumNeeds with warehouseID:",
      params.value.warehouseID
    );
    await purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
    console.log("📊 Data loaded:", payload.value);

    console.log(toRaw(payload.value));
  } else {
    console.log("❌ No warehouseID available");
  }
});
</script>
