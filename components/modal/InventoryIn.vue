<template>
  <main>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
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
              <y-col cols="3" class="pb-0">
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

                  <v-btn
                    color="green-darken-2"
                    prepend-icon="mdi-plus"
                    elevation="0"
                    :loading="loading"
                    :disabled="selected.length === 0"
                    @click="addSelected"
                  >
                    Add Select
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card title="List material request" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              show-select
              item-value="inv_in_id"
              v-model="selected"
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
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

const props = defineProps({
  selectedInventoryIn: {
    type: Array as PropType<Array<number>>,
    default: () => [],
  },
});
const emits = defineEmits(["addSelected"]);
const showFilterCard = ref(false);
const invInStore = useInventoryInStore();
const { params, loading, allInventoryIns } = storeToRefs(invInStore);
const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);
const selected = ref<Array<number>>([]);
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
const addSelected = () => {
  console.log("selectedNeeds", selected.value);

  emits("addSelected", selected.value);
};
// Sinkronkan setiap kali props berubah
watch(
  () => props.selectedInventoryIn,
  (newVal) => {
    selected.value = [...newVal];
  },
  { immediate: true }
);

const handleBtnSearchClick = async () => {
  params.value.page = 1;

  await Promise.all([invInStore.getAll()]);

  await nextTick();
};

onMounted(async () => {
  selected.value = props.selectedInventoryIn;

  await Promise.all([invInStore.getAll(), invInStore.clear()]);
});
</script>
