<script lang="ts" setup>
import { useMaterialRequestStore } from "~/stores/inventory/material-request.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { CardWidget } from "~/types/ui/card-widget.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const toast = useToast();
const materialRequestStore = useMaterialRequestStore();
const { params, materialRequestAll, materialRequestDetail, widget } =
  storeToRefs(materialRequestStore);

const showFilterCard = ref(true);
const selectedReqMaterialIds = ref<Array<number>>([]);

const cardWidgetData = ref<CardWidget[]>([]);
const activeTabName = ref<ActiveTab>("All");
const headers = ref([
  { title: "Status", key: "req_material_status", sortable: false },
  { title: "Req. Material No.", key: "req_material_no", sortable: false },
  { title: "Req. Date", key: "req_material_date", sortable: false },
  { title: "Workplace", key: "req_material_work_place", sortable: false },
  { title: "Request Staff", key: "req_material_staff", sortable: false },
  { title: "Request To", key: "req_material_to", sortable: false },
  { title: "Approval", key: "req_approval", sortable: false },
  // { title: "Action", key: "customer", sortable: false },
]);

const detailHeaders = ref([
  { title: "Status", key: "req_material_status", sortable: false },
  { title: "Req. Material No.", key: "req_material_no", sortable: false },
  { title: "Request Date", key: "req_material_date", sortable: false },
  { title: "Request Due Date", key: "req_material_due_date", sortable: false },
  { title: "Workplace", key: "req_material_work_place", sortable: false },
  { title: "Request Staff", key: "req_material_staff", sortable: false },
  { title: "Request To", key: "req_material_to", sortable: false },
  { title: "Reference", key: "rm_detail_doc_reff_number", sortable: false },
  {
    title: "Customer PO No.",
    key: "rm_detail_customer_po_no",
    sortable: false,
  },
  { title: "Customer Name", key: "rm_detail_customer_name", sortable: false },
  {
    title: "Product Information",
    align: "center",
    children: [
      { title: "Product Code", key: "rm_detail_product_code", sortable: false },
      { title: "Product Name", key: "rm_detail_product_name", sortable: false },
      { title: "Unit", key: "rm_detail_product_unit", sortable: false },
    ],
  },
  {
    title: "Material Information",
    align: "center",
    children: [
      { title: "Item Code", key: "rm_detail_item_code", sortable: false },
      { title: "Item Name", key: "rm_detail_item_name", sortable: false },
      {
        title: "Item Description",
        key: "rm_detail_item_desc",
        sortable: false,
      },
      { title: "Item Unit", key: "rm_detail_item_unit", sortable: false },
    ],
  },
  {
    title: "Request Consumption Quantity",
    key: "rm_detail_con_qty",
    sortable: false,
  },
  { title: "Request Quantity", key: "rm_detail_qty", sortable: false },
  {
    title: "Request Balance",
    key: "rm_detail_balance",
    sortable: false,
  },
]);

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

const handleBulkApproval = async () => {
  await materialRequestStore.bulkApproval(selectedReqMaterialIds.value);
  selectedReqMaterialIds.value = [];

  await nextTick();

  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Request Material",
      title: formatNumber(widget.value?.total_req_material),
      subtitle: "",
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "Total Waiting",
      title: formatNumber(widget.value?.total_waiting),
      subtitle: "",
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Total Approved",
      title: formatNumber(widget.value?.total_approved),
      subtitle: "",
      color: "bg-green-500 dark:bg-green-400",
    },
  ];
};

const handleBtnSearchClick = async () => {
  params.value.page = 1;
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

  await Promise.all([
    materialRequestStore.getAll(),
    materialRequestStore.getAllDetails(),
    materialRequestStore.getWidget(),
  ]);

  await nextTick();

  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Request Material",
      title: formatNumber(widget.value?.total_req_material),
      subtitle: "",
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "Total Waiting",
      title: formatNumber(widget.value?.total_waiting),
      subtitle: "",
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Total Approved",
      title: formatNumber(widget.value?.total_approved),
      subtitle: "",
      color: "bg-green-500 dark:bg-green-400",
    },
  ];
};

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.req_material_id) {
    navigateTo(
      `/inventories/material-requests/${row.item.req_material_id}/edit`
    );
  }
};

watch(activeTabName, (tab) => {
  params.value.page = 1;
  params.value.limit = 10;
  if (tab === "All") {
    materialRequestStore.getAll();
  } else if (tab === "Detail") {
    materialRequestStore.getAllDetails();
  }
});

onMounted(async () => {
  await Promise.all([
    materialRequestStore.getAll(),
    materialRequestStore.getAllDetails(),
    materialRequestStore.clear(),
    materialRequestStore.getWidget(),
  ]);

  await nextTick();

  cardWidgetData.value = [
    {
      icon: "mdi-note-text",
      header: "Total Request Material",
      title: formatNumber(widget.value?.total_req_material),
      subtitle: "",
      color: "bg-blue-500 dark:bg-blue-400",
    },
    {
      icon: "mdi-timer-sand",
      header: "Total Waiting",
      title: formatNumber(widget.value?.total_waiting),
      subtitle: "",
      color: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      icon: "mdi-check",
      header: "Total Approved",
      title: formatNumber(widget.value?.total_approved),
      subtitle: "",
      color: "bg-green-500 dark:bg-green-400",
    },
  ];
});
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
            materialRequestStore.exportExcel(
              activeTabName == 'All' ? 'all' : 'detail'
            ),
        },
        {
          label: 'Create',
          color: 'primary',
          icon: 'mdi-plus',
          to: '/inventories/material-requests/create',
        },
      ]"
    />

    <v-row>
      <v-col cols="12" class="mt-1">
        <card-widget :cols="6" :data="cardWidgetData" />
      </v-col>
      <v-col cols="12" class="mt-[-10px]">
        <y-card
          title="Filter Search"
          :default-show-content="showFilterCard"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-2 pb-0">
                <infinite-autocomplete
                  v-model="params.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'req_material_date', name: 'Request Date' },
                    { id: 'req_material_due_date', name: 'Request Due Date' },
                  ]"
                  :hide-details="true"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-date-picker v-model="params.date_from" label="Start Date" />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-date-picker v-model="params.date_to" label="End Date" />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <infinite-autocomplete
                  v-model="params.staff_id"
                  endpoint="/api/v1/master/users"
                  label="Request Staff"
                  item-title="user_name"
                  item-value="user_id"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input v-model="params.req_material_to" label="Request To" />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="3" class="pr-2 pb-0">
                <div class="flex justify-start gap-2">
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

      <v-col cols="12" class="mt-[-10px]">
        <y-tab
          :tabs="[
            { name: 'All', onClick: () => (activeTabName = 'All') },
            { name: 'Detail', onClick: () => (activeTabName = 'Detail') },
          ]"
          :active-name="activeTabName"
        />
      </v-col>
      <v-col v-if="activeTabName === 'All'" cols="12" class="mt-[-15px]">
        <y-card title="List material request" :show-eye-icon="true">
          <template #content>
            <v-data-table-server
              show-select
              item-value="req_material_id"
              v-model="selectedReqMaterialIds"
              :item-selectable="(item) => !item.req_approval"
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
              :items="materialRequestAll.data"
              :items-length="materialRequestAll.meta.total"
              class="mb-2 rounded"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  materialRequestStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  materialRequestStore.getAll();
                }
              "
            >
              <template #[`item.req_material_status`]="{ item }">
                <status-text :status="item?.req_material_status || ''" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-15px]">
        <y-card title="List material request" :show-eye-icon="false">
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
              :items="materialRequestDetail.data"
              :items-length="materialRequestDetail.meta.total"
              class="mb-2 rounded"
              @dblclick:row="dbClick"
              v-model:page="params.page"
              v-model:items-per-page="params.limit"
              @update:page="
                (page) => {
                  params.page = page;
                  materialRequestStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  materialRequestStore.getAllDetails();
                }
              "
            >
              <template #[`item.req_material_status`]="{ item }">
                <status-text :status="item?.req_material_status || ''" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-8"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-8"
    >
      <div
        v-if="selectedReqMaterialIds.length > 0"
        class="fixed bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white border border-gray-300 shadow-lg rounded-xl px-6 py-3"
      >
        <span class="text-gray-700 font-medium">
          {{ selectedReqMaterialIds.length }} Selected Request
        </span>
        <v-btn
          color="blue"
          variant="flat"
          size="small"
          @click="handleBulkApproval"
          >Approval</v-btn
        >
      </div>
    </transition>
  </main>
</template>
