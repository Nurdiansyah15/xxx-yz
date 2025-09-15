<template>
  <main>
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
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'inv_in_date', name: 'Ingoing Date' },
                    { id: 'inv_in_do_date', name: 'DO Date' },
                    { id: 'inv_in_invoice_date', name: 'Invoice Date' },
                    { id: 'inv_in_doc_date', name: 'Document Date' },
                  ]"
                  :hide-details="true"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" v-model="params.date_from" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" v-model="params.date_to" />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.supplier_id"
                  endpoint="/api/v1/master/customers?customer_type=Supplier"
                  label="Supplier"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.io_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=IOTYPE&common_code_name=In"
                  label="IO Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.document_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCTYPE"
                  label="Document Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.destination_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCDEST"
                  label="Doc. Destination"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  v-model="params.warehouse_id"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                  v-model="params.work_place_id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :return-object="false"
                  v-model="params.currency_id"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="params.inv_in_exchange_rate"
                  label="Exchange Rate"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.inv_in_no" label="Inventory No." />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.inv_in_do_no" label="DO No." />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.inv_in_invoice_no"
                  label="Invoice No."
                />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.inv_in_aju_no" label="AJU No." />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.inv_in_doc_no" label="Doc. No." />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="3">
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
                    @click="invInStore.clear()"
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
        <y-card title="List inventory in" :show-eye-icon="false">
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
              :items="allInventoryIns.data"
              :items-length="allInventoryIns.meta.total"
              @dblclick:row="dbClick"
              v-model:page="params.page"
              v-model:items-per-page="params.limit"
              class="mb-2 rounded"
              @update:page="
                (page) => {
                  params.page = page;
                  invInStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  invInStore.getAll();
                }
              "
            >
              <template #[`item.is_inv_in_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_inv_in_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_inv_in_use_vat ? "Yes" : "No" }}
                </v-chip>
              </template>
              <template #[`item.inv_in_total_idr`]="{ item }">
                {{
                  formatNumber(item.inv_in_total * item.inv_in_exchange_rate)
                }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-10px]">
        <y-card title="List inventory in" :show-eye-icon="false">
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
              :items="inventoryInDetails.data"
              :items-length="inventoryInDetails.meta.total"
              @dblclick:row="dbClick"
              v-model:page="params.page"
              v-model:items-per-page="params.limit"
              class="mb-2 rounded"
              @update:page="
                (page) => {
                  params.page = page;
                  invInStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  invInStore.getAllDetails();
                }
              "
            >
              <template #[`item.is_inv_in_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_inv_in_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_inv_in_use_vat ? "Yes" : "No" }}
                </v-chip>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { DbClick } from "~/types/ui/dbclick.types";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

const toast = useToast();
const showFilterCard = ref(false);
const invInStore = useInventoryInStore();
const { allInventoryIns, inventoryInDetails, params } = storeToRefs(invInStore);

const headers = ref([
  { align: "center", title: "Ingoing No.", key: "inv_in_no", sortable: false },
  {
    align: "center",
    title: "Supplier Name",
    key: "inv_in_supplier_name",
    sortable: false,
  },
  {
    align: "center",
    title: "Warehouse Name",
    key: "inv_in_warehouse_name",
    sortable: false,
  },
  {
    align: "center",
    title: "Workplace",
    key: "inv_in_work_place_name",
    sortable: false,
  },
  {
    align: "center",
    title: "Ingoing Date",
    key: "inv_in_date",
    sortable: false,
  },
  {
    align: "center",
    title: "Ingoing Type",
    key: "inv_in_io_type_name",
    sortable: false,
  },
  {
    align: "center",
    title: "Currency",
    key: "inv_in_currency_name",
    sortable: false,
  },
  {
    align: "center",
    title: "Exchange Rate",
    key: "inv_in_exchange_rate",
    sortable: false,
  },
  { align: "center", title: "VAT", key: "is_inv_in_use_vat", sortable: false },
  {
    title: "DO Information",
    align: "center",
    children: [
      { title: "DO Date", key: "inv_in_do_date", sortable: false },
      { title: "DO No.", key: "inv_in_do_no", sortable: false },
    ],
  },
  {
    title: "Invoice Information",
    align: "center",
    children: [
      { title: "Invoice Date", key: "inv_in_invoice_date", sortable: false },
      { title: "Invoice No.", key: "inv_in_invoice_no", sortable: false },
    ],
  },

  {
    title: "Pabean Information",
    align: "center",
    children: [
      { title: "AJU No.", key: "inv_in_aju_no", sortable: false },
      { title: "Doc. Date", key: "inv_in_doc_date", sortable: false },
      { title: "Doc. Type", key: "inv_in_doc_type_name", sortable: false },
      { title: "Doc. No.", key: "inv_in_doc_no", sortable: false },
    ],
  },

  {
    align: "center",
    title: "Sub Total",
    key: "inv_in_sub_total",
    sortable: false,
  },
  {
    align: "center",
    title: "VAT Amount",
    key: "inv_in_vat_total",
    sortable: false,
  },
  {
    align: "center",
    title: "Grand Total (Currency)",
    key: "inv_in_total",
    sortable: false,
  },
  {
    align: "center",
    title: "Grand Total (IDR)",
    key: "inv_in_total_idr",
    sortable: false,
  },
]);

const detailHeaders = ref([
  { align: "center", title: "Ingoing No.", key: "inv_in_no", sortable: false },
  { title: "Supplier", key: "inv_in_supplier_name", sortable: false },
  { title: "Warehouse", key: "inv_in_warehouse_name", sortable: false },
  { title: "Work Place", key: "inv_in_work_place_name", sortable: false },
  { title: "Ingoing Date", key: "inv_in_date", sortable: false },
  { title: "Ingoing Type", key: "inv_in_io_type_name", sortable: false },
  { title: "Currency", key: "inv_in_currency_name", sortable: false },
  { title: "Exchange Rate", key: "inv_in_exchange_rate", sortable: false },
  { title: "Use VAT", key: "is_inv_in_use_vat", sortable: false },
  {
    title: "Material Information",
    align: "center",
    children: [
      {
        title: "Product Code",
        key: "inv_in_detail_item_code",
        sortable: false,
      },
      {
        title: "Product Name",
        key: "inv_in_detail_item_name",
        sortable: false,
      },
      { title: "Description", key: "inv_in_detail_item_desc", sortable: false },
      { title: "Maker", key: "inv_in_detail_item_maker", sortable: false },
    ],
  },
  {
    title: "Invoice Information",
    align: "center",
    children: [
      { title: "Invoice No.", key: "inv_in_invoice_no", sortable: false },
      { title: "Invoice Date", key: "inv_in_invoice_date", sortable: false },
    ],
  },
  {
    title: "DO Information",
    align: "center",
    children: [
      { title: "DO No.", key: "inv_in_do_no", sortable: false },
      { title: "DO Date", key: "inv_in_do_date", sortable: false },
    ],
  },
  {
    title: "Pabean Information",
    align: "center",
    children: [
      { title: "AJU No.", key: "inv_in_aju_no", sortable: false },
      { title: "Doc. No.", key: "inv_in_doc_no", sortable: false },
      { title: "Doc. Type", key: "inv_in_doc_type_name", sortable: false },
      { title: "Doc. Date", key: "inv_in_doc_date", sortable: false },
    ],
  },
  { title: "Weight", key: "inv_in_detail_weight", sortable: false },
  { title: "Package", key: "inv_in_detail_package", sortable: false },
  { title: "Ref Qty", key: "inv_in_detail_reff_qty", sortable: false },
  { title: "IN Qty", key: "inv_in_detail_qty", sortable: false },
  { title: "Price", key: "inv_in_detail_price", sortable: false },
  { title: "Balance", key: "inv_in_detail_balance", sortable: false },
]);

const activeTabName = ref<ActiveTab>("All");

const handleFilterShowContentChange = (value: boolean) => {
  // console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value;
};

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.inv_in_id) {
    navigateTo(`/inventories/ins/${row.item.inv_in_id}/edit`);
  }
};

const handleBtnSearchClick = async () => {
  params.value.page = 1;

  const { date_type, date_from, date_to } = params.value;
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
  await Promise.all([invInStore.getAll(), invInStore.getAllDetails()]);
};

watch(activeTabName, (tab) => {
  params.value.page = 1;
  params.value.limit = 10;
  if (tab === "All") {
    invInStore.getAll();
  } else if (tab === "Detail") {
    invInStore.getAllDetails();
  }
});

onMounted(async () => {
  await Promise.all([invInStore.getAll(), invInStore.getAllDetails()]);
});
</script>
