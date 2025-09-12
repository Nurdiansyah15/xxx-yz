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
        :items="allPackingDetail.data"
        :items-length="allPackingDetail.meta.total"
        @dblclick:row="dbClick"
        v-model:page="packingParams.page"
        v-model:items-per-page="packingParams.limit"
        class="mb-2 rounded"
        @update:page="
          (page) => {
            packingParams.page = page;
            packingStore.getAllPackingDetails();
          }
        "
        @update:items-per-page="
          (perPage) => {
            packingParams.limit = perPage;
            packingParams.page = 1;
            packingStore.getAllPackingDetails();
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
import { usePackingStore } from "~/stores/delivery/packing.store";
import type { DbClick } from "~/types/ui/dbclick.types";

const showFilterCard = ref(false);
const packingStore = usePackingStore();
const { allPackingDetail, packingParams, loading } = storeToRefs(packingStore);

const headers = [
  { title: "Status", key: "status_name", align: "center" },
  { title: "Packing No.", key: "packing_number", align: "center" },
  {
    title: "Customer PO Number",
    key: "so_customer_po_number",
    align: "center",
  },
  { title: "Customer", key: "so_customer_name", align: "center" },
  { title: "Brand Name", key: "so_brand_name", align: "center" },
  { title: "Packing Date", key: "packing_date", align: "center" },
  { title: "Workplace", key: "so_work_place_name", align: "center" },
  { title: "Warehouse", key: "warehouse_name", align: "center" },
  {
    title: "Product Information",
    key: "productInfo",
    align: "center",
    children: [
      { title: "Product Code", key: "product_code", align: "center" },
      { title: "Product Name", key: "product_name", align: "center" },
    ],
  },

  { title: "SO Qty", key: "so_detail_qty", align: "center" },
  { title: "Packing Qty", key: "packing_detail_qty", align: "center" },
  {
    title: "Invoice Qty",
    key: "packing_invoice_detail_qty",
    align: "center",
  },
  { title: "Balance Qty", key: "balance_qty", align: "center" },
  { title: "Total Qty", key: "packing_total_qty", align: "center" },
];

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.inv_in_id) {
    navigateTo(`/inventories/ins/${row.item.inv_in_id}/edit`);
  }
};
</script>

<style></style>
