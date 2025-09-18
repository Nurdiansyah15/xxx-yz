<script setup lang="ts">
import { useWorkInProgressStore } from "~/stores/production/work-in-progress.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const activeTabName = ref<ActiveTab>("All");
const showFilterCard = ref(true);
const workInProgressStore = useWorkInProgressStore();
const {
  allWips,
  loading,
  payloadWipProcess,
  wip,
  wipDetail,
  wipProcesses,
  wipParams,
} = storeToRefs(workInProgressStore);

const headers = ref([
  { title: "#", key: "no", align: "center" },
  { title: "Status", key: "wip_status" },
  { title: "Worksheet Number", key: "ws_number" },
  { title: "Schedule Start Date", key: "ws_schedule_date_from" },
  { title: "Schedule End Date", key: "ws_schedule_date_to" },
  { title: "Order Date", key: "so_order_date" },
  { title: "Delivery Date", key: "so_delivery_date" },
  { title: "Customer PO No.", key: "so_customer_po_number" },
  { title: "Customer Name", key: "so_customer_name" },
  // { title: "Product Code", key: "so_detail_product_code" },
  // { title: "Product Name", key: "so_detail_product_name" },
  // { title: "Unit", key: "so_detail_unit" },
  { title: "Qty Order", key: "so_total_qty" },
  { title: "Action", key: "action", sortable: false, align: "center" },
]);

const headerDetails = ref([
  { title: "#", key: "no", align: "center" },
  { title: "Worksheet Number", key: "ws_number" },
  { title: "Order Date", key: "so_order_date" },
  { title: "Customer PO No.", key: "so_customer_po_number" },
  { title: "Customer Name", key: "so_customer_name" },
  { title: "Product Code", key: "so_detail_product_code" },
  { title: "Product Name", key: "so_detail_product_name" },
  { title: "Unit", key: "so_detail_unit" },
  { title: "Qty Order", key: "so_detail_qty" },
  {
    title: "Film",
    align: "center",
    sortable: false,
    children: [
      { title: "Production", key: "wip_process_film_production_qty" },
      { title: "Balance", key: "wip_process_film_balance_qty" },
    ],
  },
  {
    title: "Print",
    align: "center",
    sortable: false,
    children: [
      { title: "Production", key: "wip_process_print_production_qty" },
      { title: "Balance", key: "wip_process_print_balance_qty" },
    ],
  },
  {
    title: "Sealing",
    align: "center",
    sortable: false,
    children: [
      { title: "Production", key: "wip_process_sealing_production_qty" },
      { title: "Balance", key: "wip_process_sealing_balance_qty" },
    ],
  },
  {
    title: "Delivery",
    align: "center",
    sortable: false,
    children: [
      { title: "Out", key: "" },
      { title: "Balance", key: "" },
    ],
  },
  { title: "Action", key: "action", sortable: false, align: "center" },
]);

const handleBtnSearchClick = async () => {
  wipParams.value.page = 1;

  await Promise.all([
    workInProgressStore.getAllWip(),
    workInProgressStore.getAllDetails(),
  ]);
};

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.wip_id) {
    navigateTo(`/production/work-in-progress/${row.item.wip_id}`);
  }
};
const handleFilterShowContentChange = (value: boolean) => {
  // console.log("handleFilterShowContentChange", value);
  showFilterCard.value = value;
};

onMounted(async () => {
  await Promise.all([
    workInProgressStore.getAllWip(),
    workInProgressStore.getAllDetails(),
  ]);
});
</script>

<template>
  <main>
    <page-header
      title="Work In Progress"
      subtitle="Manage your work in progress"
      :actions="[
        {
          label: 'Export Excel',
          icon: 'mdi-file-export',
          color: 'secondary',
        },
      ]"
    />
    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="showFilterCard"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  v-model="wipParams.date_type"
                  label="Date Type"
                  item-title="name"
                  item-value="id"
                  :items="[
                    { id: 'sales_order_date', name: 'Order Date' },
                    { id: 'sales_order_delivery_date', name: 'Delivery Date' },
                    {
                      id: 'worksheet_schedule',
                      name: 'Schedule Date',
                    },
                  ]"
                  class="col-span-2"
                />
              </y-col>

              <y-col cols="2">
                <y-date-picker
                  label="Start Date"
                  v-model="wipParams.date_from"
                  class="col-span-2"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  label="End Date"
                  v-model="wipParams.date_to"
                  class="col-span-2"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Customer PO No."
                  v-model="wipParams.worksheet_so_customer_po_no"
                  class="col-span-3"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Customer Name"
                  v-model="wipParams.worksheet_so_customer_name"
                  class="col-span-3"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Product Name"
                  v-model="wipParams.worksheet_so_product_name"
                  class="col-span-2"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="wipParams.so_detail_unit_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=UNIT"
                  label="Unit"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  class="col-span-2"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="wipParams.status_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WIPSTATUS"
                  label="Status"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  class="col-span-2"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="wipParams.search"
                  label="Global Search"
                  class="col-span-4"
                />
              </y-col>

              <!-- Baris 2 -->
            </y-row>

            <!-- Tombol -->
            <div class="col-span-12 flex justify-end gap-2">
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
                @click="workInProgressStore.clear()"
              >
                Clear
              </v-btn>
            </div>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => (activeTabName = 'All') },
            { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
          ]"
          :active-name="activeTabName"
        />
      </v-col>
    </v-row>

    <v-col v-if="activeTabName === 'All'" cols="12" style="padding: 0px">
      <y-card title="List Work In Progress">
        <template #content>
          <v-data-table-server
            class="mb-2 border-none"
            density="compact"
            :header-props="{
              class:
                'bg-primary text-white whitespace-nowrap border border-zinc-300',
            }"
            :row-props="{
              class: 'whitespace-nowrap border-b border-zinc-200',
            }"
            :cell-props="{
              class: 'border-x border-zinc-200 px-2 py-2',
            }"
            sticky
            hover
            :height="!showFilterCard ? '53vh' : '34vh'"
            :headers="headers"
            :items="allWips.data"
            :items-length="allWips.data.length"
            :loading="false"
            :item-value="'wip_id'"
            :items-per-page-options="[10, 20, 50, 100]"
            loading-text="Loading... Please wait"
            @dblclick:row="dbClick"
            @update:page="
              (page) => {
                wipParams.page = page;
                workInProgressStore.getAllWip();
              }
            "
            @update:items-per-page="
              (perPage) => {
                wipParams.limit = perPage;
                wipParams.page = 1;
                workInProgressStore.getAllWip();
              }
            "
          >
            <template #[`item.no`]="{ item, index }">
              <div>
                {{ index + 1 }}
              </div>
            </template>
            <template #[`item.wip_status`]="{ item }">
              <div
                class="px-1 rounded bg-orange-400 text-white text-xs font-mono text-center"
              >
                {{ item?.wip_status }}
              </div>
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
    <v-col v-if="activeTabName === 'Detail'" cols="12" style="padding: 0px">
      <y-card title="List Work In Progress Detail">
        <template #content>
          <v-data-table-server
            class="mb-2 border-none"
            density="compact"
            :header-props="{
              class:
                'bg-primary text-white whitespace-nowrap border border-zinc-300',
            }"
            :row-props="{
              class: 'whitespace-nowrap border-b border-zinc-200',
            }"
            :cell-props="{
              class: 'border-x border-zinc-200 px-2 py-2',
            }"
            sticky
            hover
            :height="!showFilterCard ? '53vh' : '34vh'"
            :headers="headerDetails"
            :items="wipDetail.data"
            :items-length="wipDetail.data.length"
            :loading="false"
            :item-value="'wip_id'"
            :items-per-page-options="[10, 20, 50, 100]"
            loading-text="Loading... Please wait"
            @dblclick:row="dbClick"
            @update:page="
              (page) => {
                wipParams.page = page;
                workInProgressStore.getAllDetails();
              }
            "
            @update:items-per-page="
              (perPage) => {
                wipParams.limit = perPage;
                wipParams.page = 1;
                workInProgressStore.getAllDetails();
              }
            "
          >
            <template #[`item.no`]="{ item, index }">
              <div>
                {{ index + 1 }}
              </div>
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
  </main>
</template>
