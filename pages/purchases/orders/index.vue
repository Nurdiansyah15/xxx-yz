<template>
  <main>
    <y-tab
      :tabs="[
        { name: 'All', onClick: () => setActive('All') },
        { name: 'Detail', onClick: () => setActive('Detail') },
      ]"
      :active-name="activeTabName"
    />
    <page-header
      title="Purchase Order List"
      subtitle="List of purchase orders"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'green-lighten-2',
          label: 'Export',
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/purchases/orders/create',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Purchase Order List"
      subtitle="List of purchase orders"
      type="list"
      create-page="/purchases/orders/create"
    >
      <template #prepend-button>
        <v-btn
          prepend-icon="mdi-file-export"
          color="green-darken-2"
          elevation="0"
          variant="tonal"
        >
          Export
        </v-btn>
      </template>
    </y-breadcrumb> -->

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Supplier"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Date Type"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Currency"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Exchange Rate"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Payment Terms"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="PPH"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="VAT"
                  :items="[]"
                />
              </y-col>

              <y-col cols="2">
                <y-date-picker label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" />
              </y-col>
              <y-col cols="2">
                <y-input label="Order No." />
              </y-col>
              <y-col cols="4">
                <y-input label="Search" />
              </y-col>
              <y-col cols="3">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <card-widget
          :cols="6"
          :data="cardWidgetData"
        />
      </v-col>

      <v-col
        v-if="activeTabName === 'All'"
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List quotation"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class:
                  'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '32vh' : '49vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="[]"
              :items-length="100"
              class="mb-2 rounded"
            />
          </template>
        </y-card>
      </v-col>

      <v-col
        v-if="activeTabName === 'Detail'"
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List quotation"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class:
                  'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="!showFilterCard ? '49vh' : '38vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="[]"
              :items-length="100"
              class="mb-2 rounded"
            />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import type { ActiveTab } from '~/types/active-tab.types'
import type { CardWidget } from '~/types/card-widget.types'

const showFilterCard = ref(false)

const cardWidgetData = ref<CardWidget[]>([
  {
    icon: 'mdi-note-text',
    header: 'Total Sales',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
  {
    icon: 'mdi-text-box-outline',
    header: 'Invoiced',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
  {
    icon: 'mdi-truck-outline',
    header: 'Delivered',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
  {
    icon: 'mdi-check',
    header: 'Completed',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
])

const headers = ref([
  { title: 'Supplier', key: 'customer', sortable: false },
  { title: 'Delivery To', key: 'Brand', sortable: false },
  { title: 'Workplace', key: 'Brand', sortable: false },
  { title: 'PO. No.', key: 'Brand', sortable: false },
  { title: 'PO. Date', key: 'Brand', sortable: false },
  { title: 'Delivery Date', key: 'Brand', sortable: false },
  { title: 'Currency', key: 'Brand', sortable: false },
  { title: 'Payment Terms', key: 'Brand', sortable: false },
  { title: 'Exc. Rate', key: 'Brand', sortable: false },
  { title: 'Subtotal', key: 'Brand', sortable: false },
  { title: 'Disc.', key: 'Brand', sortable: false },
  { title: 'VAT', key: 'Brand', sortable: false },
  { title: 'PPH', key: 'Brand', sortable: false },
  { title: 'Total', key: 'Brand', sortable: false },
  { title: 'Status', key: 'Brand', sortable: false },
])

const detailHeaders = ref([
  { title: 'Supplier', key: 'customer', sortable: false },
  { title: 'Delivery To', key: 'Brand', sortable: false },
  { title: 'Workplace', key: 'Brand', sortable: false },
  { title: 'PO. No.', key: 'Brand', sortable: false },
  { title: 'PO. Date', key: 'Brand', sortable: false },
  { title: 'Delivery Date', key: 'Brand', sortable: false },
  { title: 'Currency', key: 'Brand', sortable: false },
  { title: 'Payment Terms', key: 'Brand', sortable: false },
  { title: 'Exc. Rate', key: 'Brand', sortable: false },
  { title: 'Subtotal', key: 'Brand', sortable: false },
  { title: 'Disc.', key: 'Brand', sortable: false },
  { title: 'VAT', key: 'Brand', sortable: false },
  { title: 'PPH', key: 'Brand', sortable: false },
  { title: 'Total', key: 'Brand', sortable: false },
  { title: 'Status', key: 'Brand', sortable: false },
  { title: 'Currency', key: 'Brand', sortable: false },
  { title: 'Exc. Rate', key: 'Brand', sortable: false },
  { title: 'Subtotal', key: 'Brand', sortable: false },
  { title: 'Disc.', key: 'Brand', sortable: false },
  { title: 'VAT', key: 'Brand', sortable: false },
  { title: 'Total', key: 'Brand', sortable: false },
])

const activeTabName = ref<ActiveTab>('All')

const setActive = (name: ActiveTab) => {
  activeTabName.value = name
}

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value
}
</script>
