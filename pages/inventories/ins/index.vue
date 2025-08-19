<template>
  <main>
    <!-- <y-breadcrumb
      title="Inventory In List"
      subtitle="List of inventory in"
      type="list"
      create-page="/inventories/ins/create"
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
    <page-header
      title="Inventory In List"
      subtitle="List of inventory in"
      :actions="[
        {
          label: 'Export',
          icon: 'mdi-file-export',
          color: 'teal',
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/inventories/ins/create',
        },
      ]"
    />

    <v-row>
      <v-col
        cols="12"
      >
        <card-widget
          :cols="5"
          :data="summaryData"
        />
      </v-col>

      <v-col
        cols="12"
        class="mt-[-15px]"
      >
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="false"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-date-picker
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  label="End Date"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Supplier"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Ingoing Type"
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
                  label="Doc. Type"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Doc. Destination"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Warehouse"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Workplace"
                  :items="['CURUG', 'KBN']"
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
                <y-date-picker
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Inventory No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="DO No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Invoice No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="AJU No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Doc. No."
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Search"
                />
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
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => activeTabName = 'All' },
            { name: 'Detail', onClick: () => activeTabName = 'Detail' },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col
        v-if="activeTabName === 'All'"
        cols="12"
        class="mt-[-15px]"
      >
        <y-card
          title="List inventory in"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="!showFilterCard ? '49vh' : '27vh'"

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
          title="List inventory in"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              :headers="detailHeaders"
              hover
              :height="!showFilterCard ? '49vh' : '38vh'"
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

const headers = ref([
  { title: 'Supplier', key: 'customer', sortable: false },
  { title: 'Ingoing Date', key: 'customer', sortable: false },
  { title: 'Ingoing Type', key: 'customer', sortable: false },
  { title: 'DO No.', key: 'customer', sortable: false },
  { title: 'DO Date', key: 'customer', sortable: false },
  { title: 'Invoice No.', key: 'customer', sortable: false },
  { title: 'Invoice Date', key: 'customer', sortable: false },
  { title: 'AJU No.', key: 'customer', sortable: false },
  { title: 'Doc. No.', key: 'customer', sortable: false },
  { title: 'Doc. Type', key: 'customer', sortable: false },
  { title: 'Doc. Date', key: 'customer', sortable: false },
  { title: 'Doc. Destination', key: 'customer', sortable: false },
])

const detailHeaders = ref([
  { title: 'Supplier', key: 'customer', sortable: false },
  { title: 'Ingoing Date', key: 'customer', sortable: false },
  { title: 'Ingoing Type', key: 'customer', sortable: false },
  { title: 'DO No.', key: 'customer', sortable: false },
  { title: 'DO Date', key: 'customer', sortable: false },
  { title: 'Invoice No.', key: 'customer', sortable: false },
  { title: 'Invoice Date', key: 'customer', sortable: false },
  { title: 'AJU No.', key: 'customer', sortable: false },
  { title: 'Doc. No.', key: 'customer', sortable: false },
  { title: 'Doc. Type', key: 'customer', sortable: false },
  { title: 'Doc. Date', key: 'customer', sortable: false },
  { title: 'Doc. Destination', key: 'customer', sortable: false },
  {
    title: 'Product',
    align: 'center',
    children: [
      { title: 'Product Code', key: 'customer', sortable: false },
      { title: 'Product Name', key: 'customer', sortable: false },
      { title: 'Unit', key: 'customer', sortable: false },
    ],
  },
])

const summaryData = ref<CardWidget[]>([])

const activeTabName = ref<ActiveTab>('All')

const handleFilterShowContentChange = (value: boolean) => {
  // console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}

onMounted(() => {
  summaryData.value = [{
    icon: 'mdi-note-text',
    header: 'Total Sales Order',
    // title: formatNumber(widget.value.total_price_sales_order),
    // subtitle: `${formatNumber(widget.value.total_sales_order)} Sales`,
    title: '56.009',
    subtitle: '56.009 Inventory In',
    color: 'bg-blue-500 dark:bg-blue-400',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    // title: formatNumber(widget.value.total_price_in_progress),
    // subtitle: `${formatNumber(widget.value.total_in_progress)} Sales`,
    title: '56.009',
    subtitle: '56.009 Inventory In',
    color: 'bg-yellow-500 dark:bg-yellow-400',
  },
  { icon: 'mdi-check',
    header: 'Approved',
    // title: formatNumber(widget.value.total_price_approved),
    // subtitle: `${formatNumber(widget.value.total_approved)} Sales`,
    title: '56.009',
    subtitle: '56.009 Inventory In',
    color: 'bg-green-500 dark:bg-green-400',
  },
  {
    icon: 'mdi-stop',
    header: 'Hold',
    // title: formatNumber(widget.value.total_price_on_hold),
    // subtitle: `${formatNumber(widget.value.total_on_hold)} Sales`,
    title: '56.009',
    subtitle: '56.009 Inventory In',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    // title: formatNumber(widget.value.total_price_cancelled),
    // subtitle: `${formatNumber(widget.value.total_cancelled)} Sales`,
    title: '56.009',
    subtitle: '56.009 Inventory In',
    color: 'bg-red-600 dark:bg-red-500',
  }]
})
</script>
