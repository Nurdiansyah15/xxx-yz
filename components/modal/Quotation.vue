<template>
  <v-row>
    <v-col cols="12" class="mt-[-10px]">
      <y-card
        title="Filter Search"
        :default-show-content="true"
        @show-content-change="showFilterCard = !showFilterCard"
      >
        <template #content>
          <y-row>
            <y-col cols="2">
              <infinite-autocomplete
                v-model="params.buyer_id"
                endpoint="/api/v1/master/customers?customer_type=Customer"
                :return-object="false"
                label="Customer"
                item-title="customer_name"
                item-value="customer_id"
                :loading="loadingCustomer"
              />
            </y-col>
            <y-col cols="2">
              <infinite-autocomplete
                v-model="params.brand_id"
                endpoint="/api/v1/master/customers?customer_type=Brand"
                label="Brand"
                item-title="customer_name"
                item-value="customer_id"
              />
            </y-col>
            <y-col cols="2">
              <dropdown-common-code
                v-model="params.currency_id"
                :return-object="false"
                category-code="CURRENCY"
                label="Currency"
              />
            </y-col>
            <y-col cols="2">
              <y-autocomplete
                v-model="params.date_type"
                label="Date Type"
                :items="[
                  { id: 'quo_date', name: 'Quotation Date' },
                  { id: 'quo_expired', name: 'Quotation Expired' },
                ]"
                item-title="name"
                item-value="id"
              />
            </y-col>
            <y-col cols="2" class="pr-2 pb-3">
              <y-date-picker
                v-model="params.quo_date_from"
                label="Start Date"
                :hide-details="true"
              />
            </y-col>
            <y-col cols="2" class="pr-2 pb-3">
              <y-date-picker
                v-model="params.quo_date_to"
                label="End Date"
                :hide-details="true"
              />
            </y-col>
            <y-col cols="2">
              <y-input
                v-model="params.quo_no"
                label="Quotation No."
                :min="3"
                minlength="3"
              />
            </y-col>
            <y-col cols="4">
              <y-input v-model="params.search" label="Search" />
            </y-col>
            <y-col cols="4">
              <div class="flex justify-start gap-2">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                  :loading="loading"
                  @click="quoStore.getAll"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                  :loading="loading"
                  @click="quoStore.clear"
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
      <y-card title="List quotation" :show-eye-icon="false">
        <template #content>
          <v-data-table-server
            density="compact"
            :loading="loading"
            :header-props="{
              class: 'bg-primary !whitespace-nowrap text-zinc-100 border',
            }"
            :row-props="{
              class: 'whitespace-nowrap',
            }"
            hover
            :height="showFilterCard ? '49vh' : '36vh'"
            :headers="headers"
            :items-per-page-options="[10, 20, 50, 100]"
            :items="quotations.data"
            :items-length="quotations.meta.total"
            class="rounded"
            @dblclick:row="dbClick"
            @update:page="
              (page) => {
                params.page = page;
                quoStore.getAll();
              }
            "
            @update:items-per-page="
              (n) => {
                params.limit = n;
                params.page = 1;
                quoStore.getAll();
              }
            "
          >
            <template #[`item.quo_status`]="{ item }">
              <!-- <div class="bg-yellow-400 px-1 rounded text-zinc-700 text-xs font-mono dark:bg-yellow-500">
                {{ item?.quo_status || 'IN PROGRESS' }}
              </div> -->
              <status-text :status="item?.quo_status || 'IN PROGRESS'" />
            </template>
            <template #[`item.quo_date`]="{ item }">
              {{ formatDate(item?.quo_date) }}
            </template>
            <template #[`item.quo_expired`]="{ item }">
              {{ formatDate(item?.quo_expired) }}
            </template>
            <template #[`item.quo_total`]="{ item }">
              {{ formatNumber(item?.quo_sub_total_price) }}
            </template>
            <template #[`item.quo_rate`]="{ item }">
              {{ formatNumber(item?.quo_exchange_rate) }}
            </template>
            <template #[`item.quo_discount`]="{ item }">
              {{ formatNumber(item?.quo_discount) }}
            </template>
            <template #[`item.quo_grand_total`]="{ item }">
              {{ formatNumber(item?.quo_total_price) }}
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
import { useCustomerStore } from "~/stores/master/customer.store";
import { useQuotationStore } from "~/stores/order/quotation.store";
import type { DbClick } from "~/types/ui/dbclick.types";

const emits = defineEmits(["selectQuotation"]);

const quoStore = useQuotationStore();
const customerStore = useCustomerStore();
const { loading, quotations, params } = storeToRefs(quoStore);
const { customers, loading: loadingCustomer } = storeToRefs(customerStore);
const showFilterCard = ref(true);
const headers = ref([
  { title: "Status", key: "quo_status", sortable: false },
  { title: "Quo. No.", key: "quo_no", sortable: false },
  { title: "Customer", key: "quo_customer_name", sortable: false },
  { title: "Brand", key: "quo_customer_brand", sortable: false },
  { title: "Quo. Date", key: "quo_date", sortable: false },
  { title: "Exp. Date", key: "quo_expired", sortable: false },
  { title: "Currency", key: "quo_currency", sortable: false },
  { title: "Exc. Rate", key: "quo_rate", sortable: false, align: "end" },
  { title: "Subtotal", key: "quo_total", sortable: false, align: "end" },
  { title: "Disc.", key: "quo_discount", sortable: false, align: "end" },
  {
    title: "Grand Total",
    key: "quo_grand_total",
    sortable: false,
    align: "end",
  },
]);

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.quo_id) {
    emits("selectQuotation", row.item.quo_id);
  }
};

onMounted(async () => {
  customerStore.filter.page = 1;
  customerStore.filter.limit = 1000;

  await Promise.all([quoStore.clear(), customerStore.getCustomers()]);
});
</script>
