<template>
  <main>
    <page-header
      title="PACKING / DELIVERY ORDER LIST"
      subtitle="List of packing / delivery orders"
      :actions="[
        {
          label: 'Export',
          icon: 'mdi-download',
          color: 'info',
          click: exportExcel,
        },
        {
          label: 'Create',
          icon: 'mdi-plus',
          color: 'primary',
          to: '/delivery/create',
        },
      ]"
    />
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4"
    >
      <stat-card
        icon="mdi-file-document-outline"
        title="TOTAL PACKING"
        value="434,475,850"
        subtext="10 PACKING"
        color="bg-blue-500"
      />
      <stat-card
        icon="mdi-file-document-multiple-outline"
        title="INVOICED"
        value="132,500,000"
        subtext="7 PACKING"
        color="bg-blue-700"
      />
      <stat-card
        icon="mdi-timer-sand"
        title="IN PROGRESS"
        value="98,750,000"
        subtext="6 PACKING"
        color="bg-yellow-400"
      />
      <stat-card
        icon="mdi-truck-delivery-outline"
        title="DELIVERED"
        value="78,000,000"
        subtext="4 PACKING"
        color="bg-purple-600"
      />
      <stat-card
        icon="mdi-check-circle-outline"
        title="COMPLETED"
        value="102,225,850"
        subtext="6 PACKING"
        color="bg-green-500"
      />
      <stat-card
        icon="mdi-close-circle-outline"
        title="CANCELLED"
        value="23,000,000"
        subtext="2 PACKING"
        color="bg-red-500"
      />
    </div>
    <y-tab
      class="mt-2"
      :tabs="[
        { name: 'All', onClick: () => setActive('All') },
        { name: 'Detail', onClick: () => setActive('Detail') },
      ]"
      :active-name="activeTabName"
    />
    <y-card title="Filter">
      <template #content>
        <v-row dense>
          <!-- Packing No -->
          <v-col cols="12" md="2">
            <y-input
              v-model="packingParams.packing_number"
              label="Packing No."
            />
          </v-col>

          <!-- Customer -->
          <v-col cols="12" md="2">
            <y-input
              v-model="packingParams.so_customer_po_number"
              label="Customer Po No."
            />
          </v-col>
          <v-col cols="12" md="2">
            <infinite-autocomplete
              endpoint="/api/v1/master/customers?customer_type=Customer"
              v-model="packingParams.so_customer_id"
              :return-object="false"
              label="Customer"
              item-title="customer_name"
              item-value="customer_id"
            />
          </v-col>
          <!-- Brand -->
          <v-col cols="12" md="2">
            <infinite-autocomplete
              endpoint="/api/v1/master/customers?customer_type=Brand"
              :return-object="false"
              v-model="packingParams.so_brand_id"
              label="Brand"
              item-title="customer_name"
              item-value="customer_id"
            />
          </v-col>

          <!-- Start Date -->
          <v-col cols="12" md="2">
            <y-date-picker
              v-model="packingParams.delivery_date_from"
              label="Start Date"
            />
          </v-col>

          <!-- End Date -->
          <v-col cols="12" md="2">
            <y-date-picker
              v-model="packingParams.delivery_date_to"
              label="End Date"
            />
          </v-col>

          <!-- Workplace -->
          <v-col cols="12" md="2">
            <dropdown-common-code
              v-model="packingParams.so_work_place_id"
              category-code="WORKPLACE"
              label="Workplace"
              :return-object="false"
              dense
            />
          </v-col>

          <!-- Warehouse -->
          <v-col cols="12" md="2">
            <infinite-autocomplete
              v-model="packingParams.warehouse_id"
              endpoint="/api/v1/master/warehouses"
              label="Warehouse"
              item-title="warehouse_name"
              item-value="warehouse_id"
            />
          </v-col>
          <v-col cols="12" md="2">
            <y-input
              v-model="packingParams.so_product_code"
              label="Product Code"
              clearable
            />
          </v-col>
          <v-col cols="12" md="2">
            <y-input
              v-model="packingParams.so_product_name"
              label="Product Name"
              clearable
            />
          </v-col>
          <!-- Global Search -->
          <v-col cols="12" md="4">
            <y-input
              v-model="packingParams.search"
              label="Global Search"
              clearable
            />
          </v-col>
          <y-col cols="3">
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
        </v-row>
      </template>
    </y-card>
    <transition name="fade" mode="out-in">
      <div :key="activeTabName" class="mt-4">
        <table-packing-all v-if="activeTabName === 'All'" />
        <table-packing-detail v-else-if="activeTabName === 'Detail'" />
      </div>
    </transition>
  </main>
</template>

<script setup lang="ts">
import { usePackingStore } from "~/stores/delivery/packing.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";

const toast = useToast();
const activeTabName = ref<ActiveTab>("All");
const packingStore = usePackingStore();
const { packingParams } = storeToRefs(packingStore);

const setActive = (name: ActiveTab) => {
  activeTabName.value = name;
};

const handleBtnSearchClick = async () => {
  packingParams.value.page = 1;
  const { delivery_date_from, delivery_date_to } = packingParams.value;
  if (delivery_date_from && !delivery_date_to) {
    return toast.error(
      "Error",
      "Jika Start Date diisi, maka End Date juga wajib diisi!"
    );
  }

  if (delivery_date_to && !delivery_date_from) {
    return toast.error(
      "Error",
      "Jika End Date diisi, maka Start Date juga wajib diisi!"
    );
  }

  await Promise.all([
    packingStore.getAllPacking(),
    packingStore.getAllPackingDetails(),
  ]);
};

const exportExcel = async () => {
  await packingStore.exportExcel(
    activeTabName.value == "All" ? "all" : "detail"
  );
};

watch(activeTabName, (tab) => {
  packingParams.value.page = 1;
  packingParams.value.limit = 10;
  if (tab === "All") {
    packingStore.getAllPacking();
  } else if (tab === "Detail") {
    packingStore.getAllPackingDetails();
  }
});

onMounted(async () => {
  await packingStore.getAllPacking();
  await packingStore.getAllPackingDetails();
});
</script>

<style></style>
