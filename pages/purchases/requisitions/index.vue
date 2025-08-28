<template>
  <main>
    <page-header
      title="Purchase Requisition List"
      subtitle="List of purchase requisitions"
      :actions="[
        {
          icon: 'mdi-file-export',
          color: 'teal',
          label: 'Export',
          click: () =>
            requestStore.exportExcel(activeTabName == 'All' ? 'all' : 'detail'),
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/purchases/requisitions/create',
        },
      ]"
    />

    <!-- <y-breadcrumb
      title="Purchase Requisition List"
      subtitle="List of purchase requisitions"
      type="list"
      create-page="/purchases/requisitions/create"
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
      <v-col cols="12" class="mb-[-10px]">
        <card-widget :cols="5" :data="summaryData" />
      </v-col>
      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :loading="loading"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.staff_id"
                  label="Staff"
                  :items="users"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.req_date_to"
                  label="Start Date"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="params.req_date_from"
                  label="End Date"
                />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.req_no" label="Request No." />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="3" class="pr-3 pb-0">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="requestStore.getAll"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="requestStore.clear"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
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

      <v-col v-if="activeTabName === 'All'" cols="12" class="mt-[-20px]">
        <y-card title="List purchase requisition" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              fixed-header
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '34vh' : '43vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseRequestAll.data"
              :items-length="purchaseRequestAll?.meta?.total || 0"
              class="rounded"
              item-value="req_id"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.current_page = page;
                  requestStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.per_page = n;
                  params.current_page = 1;
                  requestStore.getAll();
                }
              "
            >
              <template #[`item.req_date`]="{ item }">
                {{ formatDate(item?.req_date) }}
              </template>
              <template #[`item.req_due_date`]="{ item }">
                {{ formatDate(item?.req_due_date) }}
              </template>
              <template #[`item.req_status`]="{ item }">
                <status-text :status="item?.req_status || 'IN PROGRESS'" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-10px]">
        <y-card title="List purchase requisition detail" :show-eye-icon="false">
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
              :items="purchaseRequestAllDetail.data"
              :items-length="purchaseRequestAllDetail?.meta?.total || 0"
              class="mb-2 rounded"
              item-value="req_id"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.current_page = page;
                  requestStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.per_page = n;
                  params.current_page = 1;
                  requestStore.getAllDetails();
                }
              "
            >
              <template #["item.no"]="{ index }">
                 {{ (params.current_page - 1) * params.per_page + index + 1 }}
               </template>
              <template #[`item.req_date`]="{ item }">
                {{ formatDate(item?.req_date) }}
              </template>
              <template #[`item.req_due_date`]="{ item }">
                {{ formatDate(item?.req_due_date) }}
              </template>
              <template #[`item.req_status`]="{ item }">
                <status-text :status="item?.req_status || 'IN PROGRESS'" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useUserStore } from "~/stores/master/user.store";
import { usePurchaseRequestStore } from "~/stores/purchase/purchase-request.store";
import type { CardWidget } from "~/types/ui/card-widget.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const showFilterCard = ref(false);
const summaryData = ref<Array<CardWidget>>([]);
const requestStore = usePurchaseRequestStore();
const userStore = useUserStore();
const {
  loading,
  params,
  purchaseRequestAll,
  purchaseRequestAllDetail,
  widget,
} = storeToRefs(requestStore);
const { users } = storeToRefs(userStore);

const headers = ref([
  { title: "Status", key: "req_status", sortable: false },
  { title: "Req. No.", key: "req_no", sortable: false },
  { title: "Date", key: "req_date", sortable: false },
  { title: "Due Date", key: "req_due_date", sortable: false },
  { title: "Workplace", key: "req_work_place", sortable: false },
  { title: "Req. To", key: "req_to", sortable: false },
  { title: "Staff", key: "req_staff", sortable: false },
  { title: "Approval", key: "req_approval", sortable: false },
]);

const detailHeaders = ref([
  { title: "No", key: "no", sortable: false },
  { title: "Status", key: "req_status", sortable: false },
  { title: "Req. No.", key: "req_no", sortable: false },
  { title: "Date", key: "req_date", sortable: false },
  { title: "Due Date", key: "req_due_date", sortable: false },
  { title: "Workplace", key: "req_work_place", sortable: false },
  { title: "Customer PO. No.", key: "req_detail_customer_po_number", sortable: false },
  {
    title: "Product Information",
    sortable: false,
    align: "center",
    children: [
      { title: "Product Code", key: "req_detail_product_code", sortable: false },
      { title: "Product Name", key: "req_detail_product_name", sortable: false },
      { title: "Unit", key: "req_detail_unit", sortable: false },
    ],
  },
    {
    title: "Material Information",
    sortable: false,
    align: "center",
    children: [
      { title: "Item Code", key: "req_detail_item_code", sortable: false },
      { title: "Item Name", key: "req_detail_item_name", sortable: false },
      { title: "Description", key: "req_detail_item_desc", sortable: false },
      { title: "Unit", key: "req_detail_unit", sortable: false },
    ],
  },
  { title: "Maker", key: "req_detail_item_maker", sortable: false },
  { title: "Req. Qty", key: "req_detail_qty", sortable: false },
  { title: "Request Approval", key: "req_detail_approval", sortable: false },
    { title: "Balance Qty", key: "req_detail_balance_qty", sortable: false },
]);

const activeTabName = ref<"All" | "Detail">("All");

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.req_id) {
    navigateTo(`/purchases/requisitions/${row.item.req_id}/edit`);
  }
};
const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

onMounted(async () => {
  await Promise.all([
    requestStore.getAll(),
    requestStore.getWidget(),
    userStore.getUsers(),
    requestStore.getAllDetails(),
  ]);

  await nextTick();

  summaryData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Requests",
      title: formatNumber(widget.value?.total_request),
      subtitle: `${widget.value?.total_price_request || 0} Requests`,
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "In Progress",
      title: formatNumber(widget.value?.total_in_progress),
      subtitle: `${widget.value?.total_price_in_progress || 0} Requests`,
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Approved",
      title: formatNumber(widget.value?.total_approved),
      subtitle: `${widget.value?.total_price_approved || 0} Requests`,
      color: "bg-green-500 dark:bg-green-400",
    },
    {
      icon: "mdi-stop",
      header: "Hold",
      title: formatNumber(widget.value?.total_on_hold),
      subtitle: `${widget.value?.total_price_on_hold || 0} Requests`,
    },
    {
      icon: "mdi-close",
      header: "Cancelled",
      title: formatNumber(widget.value?.total_cancelled),
      subtitle: `${widget.value?.total_price_cancelled || 0} Requests`,
      color: "bg-red-600 dark:bg-red-500",
    },
  ];
});
</script>
