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
      title="Sales Order List"
      subtitle="List of sales orders"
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
          to: '/sales-orders/create',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Sales Order List"
      subtitle="List of sales orders"
      type="list"
      create-page="/sales-orders/create"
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
      <v-col
        cols="12"
        class="mt-2 mb-[-10px]"
      >
        <card-widget
          :cols="5"
          :data="summaryData"
        />
      </v-col>

      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Customer"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Brand"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Order Type"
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
                  label="Workplace"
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
              <y-col cols="2">
                <y-input label="Customer PO No." />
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
          :cols="5"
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
import type { ActiveTab } from '~/types/ui/active-tab.types'
import type { CardWidget } from '~/types/ui/card-widget.types'

const showFilterCard = ref(false)

const summaryData = ref<Array<CardWidget>>([
  {
    icon: 'mdi-note-text',
    header: 'Total Quotation',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-blue-500 dark:bg-blue-400',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-yellow-500 dark:bg-yellow-400',
  },
  { icon: 'mdi-check',
    header: 'Approved',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-green-500 dark:bg-green-500',
  },
  {
    icon: 'mdi-stop',
    header: 'Hold',
    title: '56.009',
    subtitle: '10 Sales',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    title: '56.009',
    subtitle: '10 Sales',
    color: 'bg-red-600 dark:bg-red-500',
  },
])

const headers = ref([
  { title: 'Customer', key: 'customer', sortable: false },
  { title: 'Brand', key: 'Brand', sortable: false },
  { title: 'Customer PO No.', key: 'Brand', sortable: false },
  { title: 'Order. No.', key: 'Brand', sortable: false },
  { title: 'Order. Date', key: 'Brand', sortable: false },
  { title: 'Delivery Date', key: 'Brand', sortable: false },
  { title: 'Order Type', key: 'Brand', sortable: false },
  { title: 'Workplace', key: 'Brand', sortable: false },
  { title: 'Ship To', key: 'Brand', sortable: false },
  { title: 'Currency', key: 'Brand', sortable: false },
  { title: 'Exc. Rate', key: 'Brand', sortable: false },
  { title: 'Subtotal', key: 'Brand', sortable: false },
  { title: 'Disc.', key: 'Brand', sortable: false },
  { title: 'VAT', key: 'Brand', sortable: false },
  { title: 'Total', key: 'Brand', sortable: false },
  { title: 'Status', key: 'Brand', sortable: false },
])

const detailHeaders = ref([
  { title: 'Customer', key: 'customer', sortable: false },
  { title: 'Brand', key: 'Brand', sortable: false },
  { title: 'Quo. No.', key: 'Brand', sortable: false },
  { title: 'Quo. Date', key: 'Brand', sortable: false },
  { title: 'Buyer Style', key: 'Brand', sortable: false },
  { title: 'Product Code', key: 'Brand', sortable: false },
  { title: 'Product Name', key: 'Brand', sortable: false },
  { title: 'Unit', key: 'Brand', sortable: false },
  { title: 'Print Info', key: 'Brand', sortable: false },
  { title: 'Plastic Type', key: 'Brand', sortable: false },
  { title: 'Spec.', key: 'Brand', sortable: false },
  { title: 'Exp. Date', key: 'Brand', sortable: false },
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
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}
</script>
