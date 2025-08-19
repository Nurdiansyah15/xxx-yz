<template>
  <main>
    <page-header
      title="Material Request List"
      subtitle="List of material requests"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
          click: () => materialRequestStore.exportExcel(activeTabName == 'All' ? 'all' : 'detail'),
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
      <v-col
        cols="12"
        class="mt-1"
      >
        <card-widget
          :cols="6"
          :data="cardWidgetData"
        />
      </v-col>
      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="Filter Search"
          :default-show-content="showFilterCard"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <!-- <y-autocomplete
                  label="Workplace"
                  :items="[]"
                  v-model="params.work_place_id"
                /> -->
                <infinite-autocomplete
                  v-model="params.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-date-picker
                  v-model="params.date_form"
                  label="Start Date"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-date-picker
                  v-model="params.date_to"
                  label="End Date"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="params.req_material_staff"
                  label="Request Staff"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="params.req_material_to"
                  label="Request To"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="params.search"
                  label="Search"
                />
              </y-col>
              <y-col
                cols="3"
                class="pr-2 pb-0"
              >
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="materialRequestStore.getAll()"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="materialRequestStore.clear()"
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
            { name: 'All', onClick: () => (activeTabName = 'All') },
            { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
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
          title="List material request"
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
        class="mt-[-15px]"
      >
        <y-card
          title="List material request"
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
import { useMaterialRequestStore } from '~/stores/inventory/material-request.store'
import type { ActiveTab } from '~/types/ui/active-tab.types'
import type { CardWidget } from '~/types/ui/card-widget.types'

const materialRequestStore = useMaterialRequestStore()
const showFilterCard = ref(true)
const { params } = storeToRefs(materialRequestStore)
const cardWidgetData = ref<CardWidget[]>([])
const activeTabName = ref<ActiveTab>('All')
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

const handleFilterShowContentChange = (value: boolean) => {
  // console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}

onMounted(async () => {
  await Promise.all([
    materialRequestStore.clear(),
    materialRequestStore.getWidget(),
  ])

  await nextTick()

  cardWidgetData.value = [{
    icon: 'mdi-note-text',
    header: 'Total Purchases',
    // title: formatNumber(widget.value?.total_purchase),
    // subtitle: `${widget.value?.total_price_purchase} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
    color: 'bg-blue-500 dark:bg-blue-400',
  },
  {
    icon: 'mdi-timer-sand',
    header: 'In Progress',
    // title: formatNumber(widget.value?.total_in_progress),
    // subtitle: `${widget.value?.total_price_in_progress} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
    color: 'bg-yellow-500 dark:bg-yellow-400',
  },
  { icon: 'mdi-check',
    header: 'Approved',
    // title: formatNumber(widget.value?.total_approved),
    // subtitle: `${widget.value?.total_price_approved} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
    color: 'bg-green-500 dark:bg-green-400',
  },
  {
    icon: 'mdi-stop',
    header: 'Hold',
    // title: formatNumber(widget.value?.total_on_hold),
    // subtitle: `${widget.value?.total_price_on_hold} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
  },
  {
    icon: 'mdi-close',
    header: 'Cancelled',
    // title: formatNumber(widget.value?.total_cancelled),
    // subtitle: `${widget.value?.total_price_cancelled} Purchases`,
    title: '56.009',
    subtitle: '56.009 Purchases',
    color: 'bg-red-600 dark:bg-red-500',
  }]
})
</script>
