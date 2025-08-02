<template>
  <main>
    <y-tab
      :tabs="[
        { name: 'All', onClick: () => (activeTabName = 'All') },
        { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
      ]"
      :active-name="activeTabName"
    />

    <page-header
      title="Material Request List"
      subtitle="List of material requests"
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
          to: '/inventories/material-requests/create',
        },
      ]"
    />

    <!-- <y-breadcrumb
      title="Material Requests List"
      subtitle="List of material requests"
      type="list"
      create-page="/inventories/material-requests/create"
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
          :default-show-content="false"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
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
                <y-input label="Request Staff" />
              </y-col>
              <y-col cols="2">
                <y-input label="Request To" />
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
        <div
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4"
        >
          <div
            v-for="(card, i) in cardWidgetData"
            :key="i"
          >
            <stat-card
              :icon="card.icon"
              :title="card.header"
              :value="card.title"
              :subtext="card.subtitle"
              :color="card.color"
            />
          </div>
        </div>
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
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="!showFilterCard ? '49vh' : '38vh'"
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
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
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

const headers = ref([
  { title: 'Req. Material No.', key: 'customer', sortable: false },
  { title: 'Req. Date', key: 'customer', sortable: false },
  { title: 'Workplace', key: 'customer', sortable: false },
  { title: 'Request Staff', key: 'customer', sortable: false },
  { title: 'Request To', key: 'customer', sortable: false },
  { title: 'Action', key: 'customer', sortable: false },
])

const detailHeaders = ref([
  { title: 'Req. Material No.', key: 'Brand', sortable: false },
  { title: 'Request Date', key: 'Brand', sortable: false },
  { title: 'Workplace', key: 'Brand', sortable: false },
  { title: 'Request Staff', key: 'Brand', sortable: false },
  { title: 'Request To', key: 'Brand', sortable: false },
  { title: 'Reference', key: 'Brand', sortable: false },
  { title: 'Customer PO No.', key: 'Brand', sortable: false },
  { title: 'Customer Name', key: 'Brand', sortable: false },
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

const cardWidgetData = ref<CardWidget[]>([
  {
    icon: 'mdi-note-text',
    header: 'Total Material Request',
    color: 'bg-blue-500',
    title: '56.009',
  },
  {
    icon: 'mdi-text-box-outline',
    header: 'IN PROGRESS',
    color: 'bg-yellow-400',
    title: '56.009',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'APPROVED',
    color: 'bg-green-500',
    title: '56',
  },
  {
    icon: 'mdi-truck-outline',
    header: 'HOLD',
    color: 'bg-gray-500',
    title: '56.009',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    color: 'bg-red-500',
    title: '56.009',
    subtitle: '10 Purchase Orders',
  },
])

const activeTabName = ref<ActiveTab>('All')

const handleFilterShowContentChange = (value: boolean) => {
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}
</script>
