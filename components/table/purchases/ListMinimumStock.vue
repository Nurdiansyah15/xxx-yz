<template>
  <y-card
    :title="`List Minimum Stock Date: ${new Date().toDateString()}`"
    :show-eye-icon="false"
  >
    <template #content>
      <div class="mb-3">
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
        :height="!showFilterCard ? '36vh' : '100vh'"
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
      >
        <template #[`item.qty_need`]="{ item }">
          {{ formatNumber(item?.qty_need) }}
        </template>
        <template #[`item.balance`]="{ item }">
          {{ formatNumber(item?.balance) }}
        </template>
        <template #[`item.wh_stock`]="{ item }">
          {{ formatNumber(item?.wh_stock) }}
        </template>
      </v-data-table-server>
    </template>
  </y-card>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-8"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-300 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-8"
  >
    <div
      v-if="selected.length > 0"
      class="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white border border-gray-300 shadow-lg rounded-xl px-6 py-3"
    >
      <span class="text-gray-700 font-medium">
        {{ selected.length }} Selected Request
      </span>
      <v-btn
        color="blue"
        variant="flat"
        size="small"
        @click="handleBulkSelectedItem"
        >Add</v-btn
      >
    </div>
  </transition>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useMyPurchaseItemNeedsStore } from "~/stores/purchase/purchase-item-needs";
import type { PurchaseItemNeedsMinimumStock } from "~/types/purchase/purchase-items-needs.types";

const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const commonCodeStore = useCommonCodeStore();
const { filter, codes } = storeToRefs(commonCodeStore);
const { payload, params, loading } = storeToRefs(purchaseItemNeedsStore);
const selected = ref<PurchaseItemNeedsMinimumStock[]>([]);

const props = defineProps({
  selectedStocks: {
    type: Array as PropType<PurchaseItemNeedsMinimumStock[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  filters: {
    type: Object,
    required: true,
  },
  trigger: {
    type: Number,
    required: true,
  },
  showFilterCard: {
    // ✅ tambah prop baru
    type: Boolean as PropType<boolean>,
    default: false,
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

// ✅ Fungsi fetch menggunakan props.filters
const fetchMinimumNeeds = async () => {
  if (!props.filters.warehouseID) {
    console.warn("Please select a warehouse first");
    return;
  }
  await purchaseItemNeedsStore.getMinimumNeeds(props.filters.warehouseID);
};

// ✅ Watch trigger → fetch ulang ketika tombol Search di parent ditekan

// ✅ Sort & pagination handler
const handleSortChange = (sortDesc: boolean[]) => {
  props.filters.sort_type =
    sortDesc.length > 0 ? (sortDesc[0] ? "desc" : "asc") : null;
  fetchMinimumNeeds();
};

const handlePageChange = (page: number) => {
  props.filters.page = page;
  fetchMinimumNeeds();
};

const handleItemsPerPageChange = (n: number) => {
  props.filters.limit = n;
  props.filters.page = 1;
  fetchMinimumNeeds();
};

const handleBulkSelectedItem = async () => {
  try {
    filter.value.common_code_name = "Minimum Stocks";
    filter.value.common_category_code = "SOURCETYPE";
    await commonCodeStore.getCommonCodes();
    if (!codes.value.length || codes.value[0].id === undefined) {
      throw new Error("ID not found in common codes");
    }
    const commonCodeId = codes.value[0].id;
    purchaseItemNeedsStore.setSelectedMinimumStocks(
      selected.value,
      commonCodeId,
      "Minimum Stocks"
    );
    navigateTo("/purchases/requisitions/create");
  } catch (error) {
    console.error("❌ Error di handleBulkSelectedItem:", error);
  }
};

watch(
  () => props.trigger,
  () => {
    fetchMinimumNeeds();
  }
);
watch(
  () => props.filters.page,
  () => fetchMinimumNeeds()
);
watch(
  () => props.filters.limit,
  () => fetchMinimumNeeds()
);

onMounted(async () => {
  fetchMinimumNeeds();
  if (params.value.warehouseID) {
    await purchaseItemNeedsStore.getMinimumNeeds(params.value.warehouseID);
  }
});
</script>
