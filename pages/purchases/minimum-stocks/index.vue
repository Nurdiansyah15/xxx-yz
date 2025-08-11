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
      <v-col
        cols="12"
      >
        <card-widget
          :cols="1"
          :data="cardWidgetData"
        />
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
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
        class="my-[-10px]"
      >
        <y-tab
          :tabs="[
            {
              name: 'Minimum Stock',
              onClick: () => (activeTabName = 'Minimum Stock'),
            },
            { name: 'Global Need', onClick: () => (activeTabName = 'Global Need') },
          ]"
          :active-name="activeTabName"
        />
      </v-col>

      <v-col
        v-if="activeTabName === 'Minimum Stock'"
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          :title="`Stock Date: ${new Date().toDateString()}`"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              v-model="selectedStock"
              show-select
              density="compact"
              :header-props="{
                class:
                  'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap ',
              }"
              hover
              :height="showFilterCard ? '50vh' : '56vh'"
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
        v-else
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          :title="`Stock Date: ${new Date().toDateString()}`"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              density="compact"
              :header-props="{
                class:
                  ' bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap ',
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
import type { CardWidget } from '~/types/ui/card-widget.types'

const showFilterCard = ref(false)
const selectedStock = ref([])
const activeTabName = ref<'Minimum Stock' | 'Global Need'>('Minimum Stock')
const cardWidgetData = ref<CardWidget[]>([])

const headers = ref([
  {
    title: 'Material',
    align: 'center',
    children: [
      { title: 'Item Code', key: 'customer', sortable: false },
      { title: 'Item Name', key: 'customer', sortable: false },
      { title: 'Unit', key: 'customer', sortable: false },
    ],
  },
  { title: 'Minimum Stock', key: 'customer', sortable: false },
  { title: 'WH Stock Qty', key: 'customer', sortable: false },
  { title: 'Balance Qty', key: 'customer', sortable: false },
])

const detailHeaders = ref([
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
  { title: 'Item', key: 'customer', sortable: false },
])

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value
}

onMounted(() => {
  cardWidgetData.value = [{
    icon: 'mdi-note-text',
    header: 'Total Purchases',
    // title: formatNumber(widget.value?.total_purchase),
    // subtitle: `${widget.value?.total_price_purchase} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
    color: 'bg-blue-500 dark:bg-blue-400',
  }]
})
</script>
