<template>
  <main>
    <page-header
      title="INVOICE LIST"
      subtitle="Report Of Invoices"
      :actions="[
        {
          label: 'Export',
          icon: 'mdi-download',
          color: 'info',
          click: exportExcel,
        },
        {
          label: 'Register',
          icon: 'mdi-plus',
          color: 'primary',
          to: '/sales/invoice/create',
        },
      ]"
    />
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4"
    >
      <stat-card
        icon="mdi-file-document-outline"
        title="TOTAL INVOICE"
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
          <!-- Invoice No -->
          <v-col cols="12" md="2">
            <y-input
              v-model="salesInvoiceParams.sales_invoice_number"
              label="Invoice No."
            />
          </v-col>

          <!-- Customer -->
          <!-- <v-col cols="12" md="2">
            <y-input
              v-model="salesInvoiceParams.so_customer_id"
              label="Customer Po No."
            />
          </v-col> -->
          <v-col cols="12" md="2">
            <infinite-autocomplete
              endpoint="/api/v1/master/customers?customer_type=Customer"
              v-model="salesInvoiceParams.so_customer_id"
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
              v-model="salesInvoiceParams.so_brand_id"
              label="Brand"
              item-title="customer_name"
              item-value="customer_id"
            />
          </v-col>

          <!-- Start Date -->
          <v-col cols="12" md="2">
            <y-date-picker
              v-model="salesInvoiceParams.date_from"
              label="Start Date"
            />
          </v-col>

          <v-col cols="12" md="2">
            <y-autocomplete
              v-model="salesInvoiceParams.date_type"
              label="Date Type"
              :items="[
                { id: 'sales_order_date', name: 'Sales Date' },
                { id: 'sales_order_delivery_date', name: 'Delivery Date' },
                { id: 'sales_invoice_date', name: 'Invoice Date' },
              ]"
              :hide-details="true"
              item-title="name"
              item-value="id"
            />
          </v-col>
          <!-- End Date -->
          <v-col cols="12" md="2">
            <y-date-picker
              v-model="salesInvoiceParams.date_to"
              label="End Date"
            />
          </v-col>

          <!-- Workplace -->
          <v-col cols="12" md="2">
            <dropdown-common-code
              v-model="salesInvoiceParams.so_work_place_id"
              category-code="WORKPLACE"
              label="Workplace"
              :return-object="false"
              dense
            />
          </v-col>

          <!-- Warehouse -->
          <v-col cols="12" md="2">
            <dropdown-common-code
              category-code="INVOICESTATUS"
              label="Status"
              :return-object="false"
              v-model="salesInvoiceParams.status_id"
            />
          </v-col>

          <v-col cols="12" md="2">
            <dropdown-common-code
              category-code="CURRENCY"
              label="Currency"
              :return-object="false"
              v-model="salesInvoiceParams.currency_id"
            />
          </v-col>
          <v-col cols="12" md="2">
            <y-currency
              v-model="salesInvoiceParams.sales_invoice_exchange_rate"
              label="Exchange Rate"
              :hide-details="true"
              :clearable="false"
              :precision="3"
            />
          </v-col>
          <v-col cols="12" md="2">
            <y-input
              v-model="salesInvoiceParams.sales_invoice_number"
              label="Salex Invoice No."
              clearable
            />
          </v-col>
          <!-- Global Search -->
          <v-col cols="12" md="2">
            <y-input
              v-model="salesInvoiceParams.search"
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
                @click="salesInvoiceStore.clear()"
              >
                Clear
              </v-btn>
            </div>
          </y-col>
        </v-row>
      </template>
    </y-card>

    <transition name="fade" mode="out-in" class="mt-4">
      <div :key="activeTabName">
        <table-invoice-all v-if="activeTabName === 'All'" />
        <table-invoice-detail v-else-if="activeTabName === 'Detail'" />
      </div>
    </transition>
  </main>
</template>

<script setup lang="ts">
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";

const toast = useToast();
const activeTabName = ref<ActiveTab>("All");
const salesInvoiceStore = useSalesInvoiceStore();
const { salesInvoiceParams } = storeToRefs(salesInvoiceStore);

const setActive = (name: ActiveTab) => {
  activeTabName.value = name;
};

const handleBtnSearchClick = async () => {
  salesInvoiceParams.value.page = 1;
  const { date_from, date_to } = salesInvoiceParams.value;
  if (date_from && !date_to) {
    return toast.error(
      "Error",
      "Jika Start Date diisi, maka End Date juga wajib diisi!"
    );
  }

  if (date_to && !date_from) {
    return toast.error(
      "Error",
      "Jika End Date diisi, maka Start Date juga wajib diisi!"
    );
  }

  await Promise.all([
    salesInvoiceStore.getAllSalesInvoice(),
    salesInvoiceStore.getAllSalesInvoiceDetails(),
  ]);
};

const exportExcel = async () => {
  await salesInvoiceStore.exportExcel(
    activeTabName.value == "All" ? "all" : "detail"
  );
};

watch(activeTabName, (tab) => {
  salesInvoiceParams.value.page = 1;
  salesInvoiceParams.value.limit = 10;
  if (tab === "All") {
    salesInvoiceStore.getAllSalesInvoice();
  } else if (tab === "Detail") {
    salesInvoiceStore.getAllSalesInvoiceDetails();
  }
});

onMounted(async () => {
  await salesInvoiceStore.getAllSalesInvoice();
  await salesInvoiceStore.getAllSalesInvoiceDetails();
});
</script>

<style></style>
