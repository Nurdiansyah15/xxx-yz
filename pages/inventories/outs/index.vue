<template>
  <main>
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
          color: 'teal',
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
              <!-- Customer -->
              <y-col cols="2">
                <!-- :items="customers" -->
                <infinite-autocomplete
                  v-model="params.customer_id"
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>

              <!-- Outgoing Type -->
              <y-col cols="2">
                <!-- :items="ioTypes" -->
                <infinite-autocomplete
                  v-model="params.io_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=IOTYPE&common_code_name=Out"
                  label="Outgoing Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>

              <!-- Date Type -->
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { label: 'Outgoing Date', value: 'inv_out_date' },
                    { label: 'DO Date', value: 'inv_out_do_date' },
                    { label: 'Invoice Date', value: 'inv_out_invoice_date' },
                    { label: 'Doc. Date', value: 'inv_out_doc_date' },
                  ]"
                  item-title="label"
                  item-value="value"
                />
              </y-col>

              <!-- Date From -->
              <y-col cols="2">
                <y-date-picker v-model="params.date_from" label="Start Date" />
              </y-col>

              <!-- Date To -->
              <y-col cols="2">
                <y-date-picker v-model="params.date_to" label="End Date" />
              </y-col>

              <!-- Document Type -->
              <!-- :items="docTypes" -->
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.document_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCTYPE"
                  label="Doc. Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>

              <!-- Destination -->
              <!-- :items="destinations" -->
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.destination_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCDEST"
                  label="Doc. Destination"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>

              <!-- Warehouse -->
              <!-- :items="warehouses" -->
              <y-col cols="2">
                <infinite-autocomplete
                  endpoint="/api/v1/master/warehouses"
                  v-model="params.warehouse_id"
                  label="Warehouse"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>

              <!-- Workplace -->
              <!-- :items="workPlaces" -->
              <y-col cols="2">
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                  v-model="params.work_place_id"
                />
              </y-col>

              <!-- Currency -->
              <y-col cols="2">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :return-object="false"
                  v-model="params.currency_id"
                />
              </y-col>

              <!-- Inventory No -->
              <y-col cols="2">
                <y-input v-model="params.inv_out_no" label="Inventory No." />
              </y-col>

              <!-- DO No -->
              <y-col cols="2">
                <y-input v-model="params.inv_out_do_no" label="DO No." />
              </y-col>

              <!-- Invoice No -->
              <y-col cols="2">
                <y-input
                  v-model="params.inv_out_invoice_no"
                  label="Invoice No."
                />
              </y-col>

              <!-- Doc. No -->
              <y-col cols="2">
                <y-input v-model="params.inv_out_doc_no" label="Doc. No." />
              </y-col>

              <!-- VAT -->

              <!-- AJU No -->
              <y-col cols="2">
                <y-input v-model="params.inv_out_aju_no" label="AJU No." />
              </y-col>

              <!-- Exchange Rate -->
              <y-col cols="2">
                <y-currency
                  v-model="params.inv_out_exchange_rate"
                  label="Exchange Rate"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </y-col>
              <!-- Search -->
              <y-col cols="2">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300 mt-[-15px]">
                  TAX Information
                </p>
                <y-radio v-model="params.is_inv_out_use_vat" label="Use VAT" />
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
                    @click="invOutStore.clear()"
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
        <y-card title="List quotation" :show-eye-icon="false">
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
              :height="!showFilterCard ? '54vh' : '26vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="allInventoryOuts.data"
              :items-length="allInventoryOuts.meta.total"
              @dblclick:row="dbClick"
              v-model:page="params.page"
              v-model:items-per-page="params.limit"
              class="rounded"
              @update:page="
                (page) => {
                  params.page = page;
                  invOutStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  invOutStore.getAll();
                }
              "
            >
              <template #[`item.is_inv_out_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_inv_out_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_inv_out_use_vat ? "Yes" : "No" }}
                </v-chip>
              </template>
              <template #[`item.inv_out_total_idr`]="{ item }">
                {{
                  formatNumber(item.inv_out_total * item.inv_out_exchange_rate)
                }}
              </template></v-data-table-server
            >
          </template>
        </y-card>
      </v-col>

      <v-col v-if="activeTabName === 'Detail'" cols="12" class="mt-[-20px]">
        <y-card title="List quotation" :show-eye-icon="false">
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
              :height="!showFilterCard ? '54vh' : '26vh'"
              :headers="detailHeaders"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="inventoryOutDetails.data"
              :items-length="inventoryOutDetails.meta.total"
              @dblclick:row="dbClick"
              v-model:page="params.page"
              v-model:items-per-page="params.limit"
              class="rounded"
              @update:page="
                (page) => {
                  params.page = page;
                  invOutStore.getAllDetails();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  invOutStore.getAllDetails();
                }
              "
            >
              <template #[`item.is_inv_out_use_vat`]="{ item }">
                <v-chip
                  density="compact"
                  :color="item.is_inv_out_use_vat ? 'green' : 'red'"
                  dark
                  small
                >
                  {{ item.is_inv_out_use_vat ? "Yes" : "No" }}
                </v-chip>
              </template>
              <template #[`item.inv_out_detail_total_idr`]="{ item }">
                {{
                  formatNumber(
                    item.inv_out_detail_total * item.inv_out_exchange_rate
                  )
                }}
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useInventoryOutStore } from "~/stores/inventory/inventory-out.store";
import type { ActiveTab } from "~/types/ui/active-tab.types";
import type { DbClick } from "~/types/ui/dbclick.types";

const toast = useToast();
const showFilterCard = ref(true);
const invOutStore = useInventoryOutStore();
const { allInventoryOuts, inventoryOutDetails, params } =
  storeToRefs(invOutStore);

const headers = ref([
  {
    title: "Inventory Out No",
    key: "inv_out_no",
    sortable: false,
    align: "center",
  },
  {
    title: "Refference No.",
    key: "inv_out_reff_no",
    sortable: false,
    align: "center",
  },
  {
    title: "Customer",
    key: "inv_out_customer_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Outgoing Date",
    key: "inv_out_date",
    sortable: false,
    align: "center",
  },
  {
    title: "Outgoing Type",
    key: "inv_out_io_type_name",
    sortable: false,
    align: "center",
  },
  {
    title: "VAT",
    key: "is_inv_out_use_vat",
    sortable: false,
    align: "center",
  },
  {
    title: "DO Information",
    align: "center",
    children: [
      {
        title: "DO No.",
        key: "inv_out_do_no",
        sortable: false,
        align: "center",
      },
      {
        title: "DO Date",
        key: "inv_out_do_date",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Invoice Information",
    align: "center",
    children: [
      {
        title: "Invoice No.",
        key: "inv_out_invoice_no",
        sortable: false,
        align: "center",
      },
      {
        title: "Invoice Date",
        key: "inv_out_invoice_date",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Pabean Information",
    align: "center",
    children: [
      {
        title: "AJU No.",
        key: "inv_out_aju_no",
        sortable: false,
        align: "center",
      },
      {
        title: "Doc. No.",
        key: "inv_out_doc_no",
        sortable: false,
        align: "center",
      },
      {
        title: "Doc. Type",
        key: "inv_out_doc_type_name",
        sortable: false,
        align: "center",
      },
      {
        title: "Doc. Date",
        key: "inv_out_doc_date",
        sortable: false,
        align: "center",
      },
    ],
  },

  {
    title: "Warehouse",
    key: "inv_out_warehouse_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Work Place",
    key: "inv_out_work_place_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Sub Total",
    key: "inv_out_sub_total",
    sortable: false,
    align: "center",
  },
  {
    title: "VAT Amount",
    key: "inv_out_vat_total",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (Currency)",
    key: "inv_out_total",
    sortable: false,
    align: "center",
  },
  {
    title: "Grand Total (IDR)",
    key: "inv_out_total_idr",
    sortable: false,
    align: "center",
  },
]);

const detailHeaders = ref([
  {
    title: "Inventory Out No",
    key: "inv_out_no",
    sortable: false,
    align: "center",
  },
  {
    title: "Customer",
    key: "inv_out_customer_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Warehouse",
    key: "inv_out_warehouse_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Work Place",
    key: "inv_out_work_place_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Outgoing Date",
    key: "inv_out_date",
    sortable: false,
    align: "center",
  },
  {
    title: "Outgoing Type",
    key: "inv_out_io_type_name",
    sortable: false,
    align: "center",
  },

  {
    title: "Currency",
    key: "inv_out_currency_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Exchange Rate",
    key: "inv_out_exchange_rate",
    sortable: false,
    align: "center",
  },
  {
    title: "Use VAT",
    key: "is_inv_out_use_vat",
    sortable: false,
    align: "center",
  },
  {
    title: "Pabean Information",
    align: "center",
    children: [
      {
        title: "AJU No.",
        key: "inv_out_aju_no",
        sortable: false,
        align: "center",
      },
      {
        title: "DO Date",
        key: "inv_out_do_date",
        sortable: false,
        align: "center",
      },
      {
        title: "DO Type",
        key: "inv_out_do_type_name",
        sortable: false,
        align: "center",
      },
      {
        title: "DO No.",
        key: "inv_out_do_no",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Material Information",
    align: "center",
    children: [
      {
        title: "Code",
        key: "inv_out_detail_item_code",
        sortable: false,
        align: "center",
      },
      {
        title: "Name",
        key: "inv_out_detail_item_name",
        sortable: false,
        align: "center",
      },
      {
        title: "Description",
        key: "inv_out_detail_item_desc",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Maker",
    key: "inv_out_detail_item_maker",
    sortable: false,
    align: "center",
  },
  {
    title: "Unit",
    key: "inv_out_detail_unit_name",
    sortable: false,
    align: "center",
  },
  {
    title: "Outgoing Qty",
    key: "inv_out_detail_qty",
    sortable: false,
    align: "center",
  },
  {
    title: "DO Information",
    align: "center",
    children: [
      {
        title: "Doc. No.",
        key: "inv_out_doc_no",
        sortable: false,
        align: "center",
      },
      {
        title: "Doc. Date",
        key: "inv_out_doc_date",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    title: "Invoice Information",
    align: "center",
    children: [
      {
        title: "Invoice No.",
        key: "inv_out_invoice_no",
        sortable: false,
        align: "center",
      },
      {
        title: "Invoice Date",
        key: "inv_out_invoice_date",
        sortable: false,
        align: "center",
      },
    ],
  },
  {
    align: "center",
    title: "Sub Total",
    key: "inv_out_detail_sub_total",
    sortable: false,
  },
  {
    align: "center",
    title: "VAT Amount",
    key: "inv_out_detail_vat_total",
    sortable: false,
  },
  {
    align: "center",
    title: "Grand Total (Currency)",
    key: "inv_out_detail_total",
    sortable: false,
  },
  {
    align: "center",
    title: "Grand Total (IDR)",
    key: "inv_out_detail_total_idr",
    sortable: false,
  },
]);

const activeTabName = ref<ActiveTab>("All");

const handleFilterShowContentChange = (value: boolean) => {
  // console.log("handleFilterShowContentChange", value);
  showFilterCard.value = value;
};

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.inv_out_id) {
    navigateTo(`/inventories/outs/${row.item.inv_out_id}/edit`);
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

  await Promise.all([invOutStore.getAll(), invOutStore.getAllDetails()]);
  await nextTick();
};

watch(activeTabName, (tab) => {
  params.value.page = 1;
  params.value.limit = 10;
  if (tab === "All") {
    invOutStore.getAll();
  } else if (tab === "Detail") {
    invOutStore.getAllDetails();
  }
});

onMounted(async () => {
  await Promise.all([invOutStore.getAll(), invOutStore.getAllDetails()]);
});
</script>
