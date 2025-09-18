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
    <v-row>
      <v-col cols="12" class="mb-[-10px]">
        <card-widget :cols="5" :data="summaryData" />
      </v-col>
      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="showFilterCard"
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
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'req_date', name: 'Request Date' },
                    { id: 'req_due_date', name: 'Request Due Date' },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker v-model="params.date_from" label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker v-model="params.date_to" label="End Date" />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.req_no" label="Request No." />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.req_to" label="Request To" />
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
                    @click="handleSearch"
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

      <v-col v-if="activeTabName === 'All'" cols="12" class="mt-[-24px]">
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
              :height="!showFilterCard ? '44vh' : '31vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseRequestAll.data"
              :items-length="purchaseRequestAll?.meta?.total || 0"
              class="rounded"
              item-value="req_id"
              :loading="loading"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  requestStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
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

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-24px]">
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
              :height="!showFilterCard ? '44vh' : '31vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseRequestAllDetail.data"
              :items-length="purchaseRequestAllDetail?.meta?.total || 0"
              :loading="loading"
              class="mb-2 rounded"
              item-value="req_detail_id"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  requestStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  requestStore.getAllDetails();
                }
              "
            >
              <!-- <template #["item.no"]="{ index }">
                 {{ (params.page - 1) * params.limit + index + 1 }}
               </template> -->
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

const showFilterCard = ref(true);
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
const toast = useToast();

const headers = ref([
  { title: "Status", key: "req_status", align: "center", sortable: false },
  { title: "Req. No.", key: "req_no", align: "center", sortable: false },
  { title: "Request Date", key: "req_date", align: "center", sortable: false },
  { title: "Due Date", key: "req_due_date", align: "center", sortable: false },
  {
    title: "Workplace",
    key: "req_work_place",
    align: "center",
    sortable: false,
  },
  { title: "Req. To", key: "req_to", align: "center", sortable: false },
  { title: "Staff", key: "req_staff", align: "center", sortable: false },
  { title: "Approval", key: "req_approval", align: "center", sortable: false },
]);

const detailHeaders = ref([
  // { title: "No", key: "no", sortable: false },
  { title: "Status", key: "req_status", sortable: false },
  { title: "Req. No.", key: "req_no", sortable: false },
  { title: "Request Date", key: "req_date", sortable: false },
  { title: "Due Date", key: "req_due_date", sortable: false },
  { title: "Workplace", key: "req_work_place", sortable: false },
  {
    title: "Customer PO. No.",
    key: "req_detail_customer_po_number",
    sortable: false,
  },
  {
    title: "Product Information",
    sortable: false,
    align: "center",
    children: [
      {
        title: "Product Code",
        key: "req_detail_product_code",
        sortable: false,
      },
      {
        title: "Product Name",
        key: "req_detail_product_name",
        sortable: false,
      },
      { title: "Unit", key: "req_detail_product_unit", sortable: false },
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
      { title: "Unit", key: "req_detail_item_unit", sortable: false },
    ],
  },
  { title: "Maker", key: "req_detail_item_maker", sortable: false },
  { title: "Req. Qty", key: "req_detail_qty", sortable: false },
  { title: "Request Approval", key: "req_approval", sortable: false },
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

const handleSearch = () => {
  const { date_type, date_from, date_to } = params.value;

  // validasi
  if (date_type && (!date_from || !date_to)) {
    return toast.error(
      "Error",
      "Start Date dan End Date wajib diisi kalau memilih Date Type!"
    );
  }

  if (date_from && (!date_type || !date_to)) {
    return toast.error(
      "Error",
      "Jika Start Date diisi, maka Date Type dan End Date juga wajib diisi!"
    );
  }

  if (date_to && (!date_type || !date_from)) {
    return toast.error(
      "Error",
      "Jika End Date diisi, maka Date Type dan Start Date juga wajib diisi!"
    );
  }
  requestStore.getAll();
  requestStore.getAllDetails();
};

watch(activeTabName, (tab) => {
  params.value.page = 1;
  params.value.limit = 10;
  if (tab === "All") {
    requestStore.getAll();
  } else if (tab === "Detail") {
    requestStore.getAllDetails();
  }
});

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
      header: "Waiting",
      title: formatNumber(widget.value?.total_waiting),
      subtitle: `${widget.value?.total_waiting || 0} Requests`,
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
      header: "Expired",
      title: formatNumber(widget.value?.total_expired),
      subtitle: `${widget.value?.total_expired || 0} Requests`,
    },
  ];
});
</script>
