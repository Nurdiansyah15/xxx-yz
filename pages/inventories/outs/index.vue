<template>
  <main>
    <y-tab
      :tabs="[
        { name: 'All', onClick: () => activeTabName = 'All' },
        { name: 'Detail', onClick: () => activeTabName = 'Detail' },
      ]"
      :active-name="activeTabName"
    />
    <page-header
     title="Inventory Out List"
      subtitle="List of inventory Out"
      :actions="[
      
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/inventories/outs/create',
        },
        {
          label: 'Export',
          icon: 'mdi-file-export',
          color: 'green-lighten-2',
        }
      ]"
    />

    <!-- <y-breadcrumb
      title="Inventory Out List"
      subtitle="List of inventory out"
      type="list"
      create-page="/inventories/outs/create"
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
                  label="Customer"
                  :items="[]"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Outgoing Type"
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
                class: 'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100',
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
          title="List quotation"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class: 'bg-blue-700 dark:bg-blue-600 !whitespace-nowrap text-zinc-100',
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
  { title: 'Customer', key: 'customer', sortable: false },
  { title: 'Outgoing Date', key: 'customer', sortable: false },
  { title: 'Outgoing Type', key: 'customer', sortable: false },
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
  { title: 'Customer', key: 'customer', sortable: false },
  { title: 'Outgoing Date', key: 'customer', sortable: false },
  { title: 'Outgoing Type', key: 'customer', sortable: false },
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

const cardWidgetData = ref<CardWidget[]>([{ icon: 'mdi-cube', header: 'Total Inventory Out', title: '56.009', subtitle: '10 Request' }])

const activeTabName = ref<ActiveTab>('All')

const handleFilterShowContentChange = (value: boolean) => {
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}
</script>
