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
                <infinite-autocomplete
                  v-model="params.supplier_id"
                  endpoint="/api/v1/master/customers?customer_type=Supplier"
                  label="Supplier"
                  item-title="customer_name"
                  item-value="customer_id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Date Type"
                  :items="[
                    { id: 'purchase_order_date', name: 'PO Date' },
                    {
                      id: 'purchase_order_delivery_date',
                      name: 'Delivery Date',
                    },
                  ]"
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
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  v-model="params.currency_id"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="params.exchange_rate"
                  label="Exchange Rate"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="TERMOFPAYMENT"
                  label="Payment Term"
                  v-model="params.payment_term_id"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  category-code="PPH"
                  label="PPH"
                  v-model="params.pph_id"
                />
              </y-col>

              <y-col cols="2">
                <y-input
                  label="Purchase Order No."
                  v-model="params.purchase_order_no"
                />
              </y-col>
              <y-col cols="4">
                <y-input label="Search" />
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
                    @click="purchaseStore.clear()"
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
        <y-card title="List purchase order" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              v-model="selected"
              show-select
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '32vh' : '49vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="purchaseOrderAll.data"
              item-value="po_id"
              :items-length="purchaseOrderAll.meta?.total || 0"
              class="rounded"
              :loading="loading"
            >
              <template #[`item.po_total_price`]="{ item }">
                {{ formatNumber(item.po_total_price) }}
              </template>
              <template #[`item.po_vat_total`]="{ item }">
                {{ formatNumber(item.po_vat_total) }}
              </template>
              <template #[`item.po_exchange_rate`]="{ item }">
                {{ formatNumber(item.po_exchange_rate) }}
              </template>
              <template #[`item.po_sub_total_price`]="{ item }">
                {{ formatNumber(item.po_sub_total_price) }}
              </template>
              <template #[`item.po_status`]="{ item }">
                <status-text :status="item?.po_status || 'Delivered'" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from "~/stores/master/exchange-rate.store";
import { usePurchaseOrderStore } from "~/stores/purchase/purchase-order.store";

const props = defineProps({
  selectedPurchaseOrder: {
    type: Array as PropType<Array<number>>,
    default: () => [],
  },
});
const emits = defineEmits(["addSelected"]);
const showFilterCard = ref(false);
const excRateStore = useExchangeRateStore();
const { exchangeRates, pagination } = storeToRefs(excRateStore);
const purchaseStore = usePurchaseOrderStore();
const { loading, purchaseOrderAll, params } = storeToRefs(purchaseStore);
const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);
const selected = ref<Array<number>>([]);
const headers = ref([
  { title: "Status", key: "po_status", sortable: false },
  { title: "Supplier", key: "po_supplier", sortable: false },
  { title: "Delivery To", key: "Brand", sortable: false },
  { title: "Workplace", key: "po_work_place", sortable: false },
  { title: "PO. No.", key: "po_no", sortable: false },
  { title: "PO. Date", key: "po_date", sortable: false },
  { title: "Delivery Date", key: "po_delivery_date", sortable: false },
  { title: "Currency", key: "po_currency", sortable: false },
  { title: "Payment Terms", key: "po_payment_term", sortable: false },
  { title: "Exc. Rate", key: "po_exchange_rate", sortable: false },
  { title: "Subtotal", key: "po_sub_total_price", sortable: false },
  // { title: 'Disc.', key: 'Brand', sortable: false },
  { title: "VAT", key: "po_vat_total", sortable: false },
  // { title: 'PPH', key: 'Brand', sortable: false },
  { title: "Total", key: "po_total_price", sortable: false },
  // { title: 'Status', key: 'Brand', sortable: false },
]);

const handleBtnSearchClick = async () => {
  params.value.page = 1;
  await Promise.all([purchaseStore.getAll(), purchaseStore.getAllDetails()]);
};
const addSelected = () => {
  emits("addSelected", selected.value);
};
// Sinkronkan setiap kali props berubah
watch(
  () => props.selectedPurchaseOrder,
  (newVal) => {
    selected.value = [...newVal];
  },
  { immediate: true }
);

onMounted(async () => {
  pagination.value.page = 1;
  pagination.value.perPage = 100;
  selected.value = props.selectedPurchaseOrder;

  await Promise.all([excRateStore.fetchExchangeRates(), purchaseStore.clear()]);
});
</script>
