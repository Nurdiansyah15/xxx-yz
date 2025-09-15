<template>
  <main>
    <page-header
      title="INVOICE list"
      subtitle="List of packing / delivery orders"
      :actions="[
        {
          label: 'Search',
          icon: 'mdi-magnify',
          color: 'white',
          to: '/packing',
        },
        {
          label: 'clear',
          icon: 'mdi-refresh',
          color: 'gray',
          to: '/packing',
        },
        {
          label: 'Export',
          icon: 'mdi-download',
          color: 'info',
          to: '/packing',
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
          <!-- Packing No -->
          <v-col
            cols="12"
            md="2"
          >
            <y-input
              v-model="filters.invoiceNo"
              label="Invoice No."
            />
          </v-col>

          <!-- Customer -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-customer
              v-model="filters.customer"
              label="Customer"
            />
          </v-col>

          <!-- Brand -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="filters.brand"
              category-code="BRAND"
              label="Brand"
              dense
            />
          </v-col>

          <!-- Start Date -->
          <v-col
            cols="12"
            md="2"
          >
            <y-date-picker
              v-model="filters.startDate"
              label="Start Date"
            />
          </v-col>

          <!-- End Date -->
          <v-col
            cols="12"
            md="2"
          >
            <y-date-picker
              v-model="filters.endDate"
              label="End Date"
            />
          </v-col>

          <!-- Workplace -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="filters.workplace"
              category-code="WORKPLACE"
              label="Workplace"
              dense
            />
          </v-col>

          <!-- Warehouse -->
          <v-col
            cols="12"
            md="2"
          >
            <y-input
              v-model="filters.shippingAddress"
              label="Shipping Address"
              dense
            />
          </v-col>

          <!-- Currency -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="filters.currency"
              category-code="CURRENCY"
              label="Currency"
              dense
            />
          </v-col>

          <!-- Exchange Rate -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-exchange-rate
              v-model="filters.exchangeRate"
              label="Exchange Rate"
            />
          </v-col>

          <!-- Status -->
          <v-col
            cols="12"
            md="2"
          >
            <v-select
              v-model="filters.status"
              :items="[
                'Invoiced',
                'In Progress',
                'Delivered',
                'Completed',
                'Cancelled',
              ]"
              label="Status"
              density="compact"
              variant="outlined"
              dense
            />
          </v-col>

          <!-- Global Search -->
          <v-col
            cols="12"
            md="4"
          >
            <y-input
              v-model="filters.global"
              label="Global Search"
              clearable
            />
          </v-col>
        </v-row>
      </template>
    </y-card>

    <transition
      name="fade"
      mode="out-in"
      class="mt-4"
    >
      <div :key="activeTabName">
        <table-invoice-all v-if="activeTabName === 'All'" />
        <table-invoice-detail v-else-if="activeTabName === 'Detail'" />
      </div>
    </transition>
  </main>
</template>

<script setup lang="ts">
import type { ActiveTab } from '~/types/ui/active-tab.types'

const activeTabName = ref<ActiveTab>('All')

const setActive = (name: ActiveTab) => {
  activeTabName.value = name
}

const filters = ref({
  invoiceNo: '',
  customer: '',
  brand: '',
  startDate: '',
  endDate: '',
  workplace: '',
  shippingAddress: '',
  currency: '',
  exchangeRate: '',
  status: '',
  global: '',
})
</script>

<style></style>
