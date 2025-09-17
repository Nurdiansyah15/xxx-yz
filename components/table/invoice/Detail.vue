<template>
  <y-card title="List inventory in" :show-eye-icon="true">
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
        :items="allSalesInvoiceDetail.data"
        :items-length="allSalesInvoiceDetail.meta.total"
        @dblclick:row="dbClick"
        v-model:page="salesInvoiceParams.page"
        v-model:items-per-page="salesInvoiceParams.limit"
        class="mb-2 rounded"
        @update:page="
          (page) => {
            salesInvoiceParams.page = page;
            salesInvoiceStore.getAllSalesInvoiceDetails();
          }
        "
        @update:items-per-page="
          (perPage) => {
            salesInvoiceParams.limit = perPage;
            salesInvoiceParams.page = 1;
            salesInvoiceStore.getAllSalesInvoiceDetails();
          }
        "
      >
        <template #[`item.status_name`]="{ item }">
          <div
            :class="setStatusColor(item?.status_name)"
            class="px-1 rounded text-zinc-900 text-xs font-mono font-semibold"
          >
            {{ item?.status_name || "ON PROGRESS" }}
          </div>
        </template>
        <template #[`item.so_total_qty`]="{ item }">
          {{ formatNumber(item?.so_total_qty) }}
        </template>
        <template #[`item.packing_total_qty`]="{ item }">
          {{ formatNumber(item?.packing_total_qty) }}
        </template>
      </v-data-table-server>
    </template>
  </y-card>
</template>

<script setup lang="ts">
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";
import type { DbClick } from "~/types/ui/dbclick.types";

const showFilterCard = ref(false);
const salesInvoiceStore = useSalesInvoiceStore();
const { allSalesInvoiceDetail, salesInvoiceParams, loading } =
  storeToRefs(salesInvoiceStore);

const headers = [
  { title: "Status", key: "sales_invoice_status", align: "center" },
  { title: "Invoice No.", key: "sales_invoice_number", align: "center" },
  { title: "Customer", key: "so_customer_name", align: "center" },
  { title: "Brand", key: "so_brand_name", align: "center" },
  { title: "Customer Po No.", key: "so_customer_name", align: "center" }, // kurang
  { title: "Workplace", key: "so_work_place_name", align: "center" },
  { title: "Invoice Date", key: "sales_invoice_date", align: "center" },
  { title: "Currency", key: "sales_invoice_currency", align: "center" },
  { title: "VAT Type", key: "is_sales_invoice_use_vat", align: "center" },
  {
    title: "Exchange Rate",
    key: "sales_invoice_exchange_rate",
    align: "center",
  },
  {
    title: "Product Information",
    align: "center",
    children: [
      { title: "Product Code", key: "so_detail_product_code", align: "center" },
      { title: "Product Name", key: "so_detail_product_name", align: "center" },
      { title: "Unit", key: "so_detail_product_unit", align: "center" },
    ],
  },
  { title: "Detail Price", key: "sales_invoice_detail_price", align: "center" },
  { title: "Price Sales", key: "sales_invoice_total_price", align: "center" },
  { title: "Invoice Qty", key: "sales_invoice_detail_qty", align: "center" },
  { title: "Sub Total", key: "sales_invoice_sub_total_price", align: "center" },
  { title: "VAT", key: "sales_invoice_vat_total", align: "center" },
  {
    title: "Grand Total (Currency)",
    key: "sales_invoice_total_price",
    align: "center",
  },
  {
    title: "Grand Total (IDR)",
    key: "sales_invoice_total_price",
    align: "center",
  },
];

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.sales_invoice_id) {
    navigateTo(`/invoice/sales-invoice/${row.item.sales_invoice_id}/edit`);
  }
};
</script>

<style></style>
