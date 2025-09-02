<template>
  <main>
    <page-header
      title="Stock List"
      subtitle="List of stocks"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
        },
      ]"
    />

    <!-- <y-breadcrumb
      title="Stock List"
      subtitle="List of stocks"
      type="list"
      create-page="/purchases/minimum-stocks/create">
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
      <v-col cols="12">
        <card-widget :cols="1" :data="cardWidgetData" />
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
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
              <y-col cols="2">
                <y-autocomplete label="Search Type" />
              </y-col>
              <y-col cols="2">
                <y-autocomplete label="Date Type" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" />
              </y-col>
              <y-col cols="2">
                <y-input label="Search" />
              </y-col>
              <y-col cols="3">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="handleSearch"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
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

      <v-col cols="12" class="my-[-10px]">
        <y-tab
          :tabs="[
            {
              name: 'Minimum Stock',
              onClick: () => (activeTabName = 'Minimum Stock'),
            },
            {
              name: 'Global Need',
              onClick: () => (activeTabName = 'Global Need'),
            },
            {
              name: 'Global Need Per Order',
              onClick: () => (activeTabName = 'Global Need Per Order'),
            },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <ListMinimumStock
          v-if="activeTabName === 'Minimum Stock'"
          :filters="params"
          :trigger="searchTrigger"
        />
        <ListGlobalNeed
          v-if="activeTabName === 'Global Need'"
          :filters="params"
          :trigger="searchTrigger"
        />
        <ListGlobalNeedsPerOrder
          v-if="activeTabName === 'Global Need Per Order'"
          :filters="params"
          :trigger="searchTrigger"
        />
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import ListGlobalNeed from "~/components/table/purchases/ListGlobalNeed.vue";
import ListGlobalNeedsPerOrder from "~/components/table/purchases/ListGlobalNeedsPerOrder.vue";
import ListMinimumStock from "~/components/table/purchases/ListMinimumStock.vue";
import { useMyPurchaseItemNeedsStore } from "~/stores/purchase/purchase-item-needs";
import type {
  PurchaseItemNeedsGlobalNeeds,
  PurchaseItemNeedsMinimumStock,
} from "~/types/purchase/purchase-items-needs.types";
import type { CardWidget } from "~/types/ui/card-widget.types";

const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const { params, selectedMinimumStocks } = storeToRefs(purchaseItemNeedsStore);
const showFilterCard = ref(false);
const activeTabName = ref<
  "Minimum Stock" | "Global Need" | "Global Need Per Order"
>("Minimum Stock");
const cardWidgetData = ref<CardWidget[]>([]);
const searchTrigger = ref(0);

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

const handleSearch = () => {
  searchTrigger.value++; // trigger semua table
};

const handleClear = () => {
  params.value = {
    warehouseID: null,
    // searchType: '',
    // dateType: '',
    // startDate: '',
    // endDate: '',
    // search: '',
    // page: 1,
    // limit: 10,
    // sort_type: null
  };
  searchTrigger.value++; // refresh semua table setelah clear
};

const processSelectedStocks = () => {
  if (selectedMinimumStocks.value.length === 0) {
    console.warn("No items selected");
    return;
  }
  console.log("selectedMinimumStocks.value: ", selectedMinimumStocks.value);

  // Lakukan proses misalnya tambahkan ke form request_details
  // addSelectedMinimumStock(selectedMinimumStocks.value, selectedSourceTypeId.value || 0);

  // Bersihkan store setelah proses
  // purchaseItemNeedsStore.clearSelectedMinimumStocks();
};

onMounted(() => {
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
  ];
});
</script>
