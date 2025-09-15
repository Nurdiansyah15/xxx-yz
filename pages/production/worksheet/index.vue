<script setup lang="ts">
import { useWorksheetStore } from "~/stores/production/worksheet.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { DbClick } from "~/types/ui/dbclick.types";
const activeTabName = ref<ActiveTab>("All");
const worksheetStore = useWorksheetStore();
const showFilterCard = ref(true);
const { params, allWorksheets } = storeToRefs(worksheetStore);

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.worksheet_id) {
    navigateTo(`/production/worksheet/${row.item.worksheet_id}/edit`);
  }
};

const handleBtnSearchClick = async () => {
  params.value.page = 1;

  await worksheetStore.getAll();

  await nextTick();
};

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

const headers = ref([
  {
    title: "Order Date",
    key: "worksheet_so_date",
    sortable: false,
  },
  {
    title: "Delivery Date",
    key: "worksheet_so_delivery_date",
    sortable: false,
  },
  {
    title: "Customer PO No.",
    key: "worksheet_so_customer_po_no",
    sortable: false,
  },
  {
    title: "Customer Name",
    key: "worksheet_so_customer_name",
    sortable: false,
  },
  {
    title: "QTY Orders",
    key: "worksheet_so_quantity",
    sortable: false,
  },
  {
    title: "Schedule Start Date",
    key: "worksheet_schedule_from",
    sortable: false,
  },
  {
    title: "Schedule End Date",
    key: "worksheet_schedule_to",
    sortable: false,
  },
  {
    title: "Status",
    key: "worksheet_status",
    sortable: false,
  },
]);

onMounted(async () => {
  await worksheetStore.getAll();
});
const onDelete = (id: number) => {
  //   commonCodeStore.deleteCommonCode(id);
  console.log(id);
};
</script>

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
          click: () =>
            worksheetStore.exportExcel(
              activeTabName == 'All' ? 'all' : 'detail'
            ),
        },
      ]"
    />
    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="showFilterCard"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <div class="flex flex-row flex-wrap gap-2">
              <y-autocomplete
                label="Date Type"
                clear
                item-title="title"
                item-value="value"
                v-model="params.date_type"
                :items="[
                  {
                    title: 'Order Date',
                    value: 'sales_order_date',
                  },
                  {
                    title: 'Delivery Date',
                    value: 'sales_order_delivery_date',
                  },
                  {
                    title: 'Schedule Start Date',
                    value: 'worksheet_schedule_from',
                  },
                  {
                    title: 'Schedule End Date',
                    value: 'worksheet_schedule_to',
                  },
                ]"
              />
              <y-date-picker label="Start Date" v-model="params.date_from" />
              <y-date-picker label="End Date" v-model="params.date_to" />
              <y-input
                label="Customer PO No"
                v-model="params.worksheet_so_customer_po_no"
              />
              <y-input
                label="Customer Name"
                v-model="params.worksheet_so_customer_name"
              />
              <y-input label="Global Search" v-model="params.search" />
              <div class="flex justify-end gap-2">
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
                  @click="worksheetStore.clear()"
                >
                  Clear
                </v-btn>
              </div>
            </div>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-15px]">
        <y-card title="List Worksheet" :show-eye-icon="true">
          <template #content>
            <v-data-table-server
              item-value="worksheet_id"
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
              :items="allWorksheets.data"
              :items-length="allWorksheets.meta.total"
              class="mb-2 rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  worksheetStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  worksheetStore.getAll();
                }
              "
            >
              <template #[`item.worksheet_status`]="{ item }">
                <status-text :status="item?.worksheet_status || ''" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>
