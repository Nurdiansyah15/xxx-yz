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

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="showFilterCard"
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
              <y-col
                cols="2"
                v-if="
                  ['Global Need Per Order', 'Global Need'].includes(
                    activeTabName
                  )
                "
              >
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

              <y-col
                cols="2"
                v-if="
                  ['Global Need Per Order', 'Global Need'].includes(
                    activeTabName
                  )
                "
              >
                <y-date-picker label="Start Date" v-model="params.start_date" />
              </y-col>

              <y-col
                cols="2"
                v-if="
                  ['Global Need Per Order', 'Global Need'].includes(
                    activeTabName
                  )
                "
              >
                <y-date-picker label="End Date" v-model="params.end_date" />
              </y-col>
              <y-col cols="2" v-if="activeTabName === 'Global Need Per Order'">
                <y-input label="SO Number" v-model="params.so_number" />
              </y-col>
              <y-col cols="2" v-if="activeTabName === 'Global Need Per Order'">
                <y-input label="Product Code" v-model="params.product_code" />
              </y-col>
              <y-col cols="2" v-if="activeTabName === 'Global Need Per Order'">
                <y-input label="Product Name" v-model="params.product_name" />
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
              <y-col cols="2">
                <y-input label="Search" v-model="params.search" />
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
              onClick: () => {
                activeTabName = 'Minimum Stock';
              },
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
          :show-filter-card="showFilterCard"
        />
        <ListGlobalNeed
          v-if="activeTabName === 'Global Need'"
          :filters="params"
          :trigger="searchTrigger"
          :show-filter-card="showFilterCard"
        />
        <ListGlobalNeedsPerOrder
          v-if="activeTabName === 'Global Need Per Order'"
          :filters="params"
          :trigger="searchTrigger"
          :show-filter-card="showFilterCard"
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
import type { CardWidget } from "~/types/ui/card-widget.types";

const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const { params, payload } = storeToRefs(purchaseItemNeedsStore);
const showFilterCard = ref(true);
const activeTabName = ref<
  "Minimum Stock" | "Global Need" | "Global Need Per Order"
>("Minimum Stock");
const cardWidgetData = ref<CardWidget[]>([]);
const searchTrigger = ref(0);
const toast = useToast();

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

const handleSearch = () => {
  if (!params.value.warehouseID) {
    return toast.info(
      "Needed Field",
      "Harus memilih warehouse terlebih dahulu!"
    );
  }
  const { date_type, start_date, end_date } = params.value;
  if (date_type && (!start_date || !end_date)) {
    return toast.error(
      "Error",
      "Start Date dan End Date wajib diisi kalau memilih Date Type!"
    );
  }

  if (start_date && (!date_type || !end_date)) {
    return toast.error(
      "Error",
      "Jika Start Date diisi, maka Date Type dan End Date juga wajib diisi!"
    );
  }

  if (end_date && (!date_type || !start_date)) {
    return toast.error(
      "Error",
      "Jika End Date diisi, maka Date Type dan Start Date juga wajib diisi!"
    );
  }
  searchTrigger.value++; // trigger semua table
};

const handleClear = () => {
  params.value = {
    warehouseID: null,
  };
  purchaseItemNeedsStore.clear();
  searchTrigger.value++;
};

watch(activeTabName, () => {
  params.value.page = 1; // selalu reset ke halaman pertama
  params.value.limit = 10;
});

onMounted(() => {
  payload.value.data = [];
  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Purchases",
      title: "56.009",
      subtitle: "56.009 Purchases",
      color: "bg-blue-500 dark:bg-blue-400",
    },
  ];
});
</script>
